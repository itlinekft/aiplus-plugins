#!/usr/bin/env node
// The Meta door's confirmation window (shared-studio-plugin design D5). Runs in a terminal window on the person's
// machine; the door opens it, or the person types the line it printed. Only here is a site record created and a token
// stored, and only after the person answers in this window (never from a pipe: an agent cannot answer it).
//
//   setup.mjs add     --id <site id> | --origin <https origin> [--page <Page id>]   confirm the site, paste its token
//   setup.mjs migrate --id <site id> | --origin <https origin>                    bind the per-tenant door's token.json
//   setup.mjs remove  --key <site key>                                              remove a site and its token
//
// Exit codes: 0 done, 1 refused or cancelled, 2 usage.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { graphClient } from "../meta-kapu/src/graph.mjs";
import { allapot } from "../meta-kapu/src/kapu.mjs";
import { deleteToken, readToken, sendLedger } from "../meta-kapu/src/token-store.mjs";
import { checkIntake } from "../shared/kit/secrets.mjs";
import { SITE_KEY_RE, SiteRefused, proposeRecord } from "../shared/sites.mjs";
import { askHidden, askVisible } from "../shared/window.mjs";
import { context, siteLedger, tokenName } from "./server.mjs";

const say = (s) => process.stdout.write(`${s}\n`);

export async function storeWithReadBack(store, name, value) {
  checkIntake(name, value, "typed");
  await store.set(name, value, { shape: "typed" });
  const back = await store.get(name);
  if (back !== value) throw Object.assign(new Error("read-back"), { code: "read-back" });
}

function proposed(site, out) {
  try {
    return proposeRecord(site);
  } catch (err) {
    if (err instanceof SiteRefused) {
      out("Ez nem egy oldal azonosítója vagy https-címe. Semmit nem mentettem.");
      return null;
    }
    throw err;
  }
}

function showSite(rec, out) {
  out("A Meta-kapu ennek az oldalnak a jóváhagyott posztjait küldheti ki erről a gépről:");
  for (const o of rec.origins) out(`  ${o}`);
}

/** A new site and its token: the person confirms the site, pastes the token, sees which Page it reaches, says yes. */
export async function runAdd(site, page, { ctx, ask = askVisible, askSecret = askHidden, out = say, graphOf = (t) => graphClient(t) }) {
  const rec = proposed(site, out);
  if (!rec) return 1;
  if (page !== undefined && !/^\d{1,32}$/.test(page)) {
    out("A Facebook-oldal azonosítója csak számjegy lehet. Semmit nem mentettem.");
    return 1;
  }
  showSite(rec, out);
  if ((await ask("Ha ez a te oldalad, írd be: igen  ")) !== "igen") {
    out("Nem mentettem semmit.");
    return 1;
  }
  const token = await askSecret("Illeszd be a rendszerfelhasználó tokenjét (nem jelenik meg): ");
  if (!token || token.length < 20 || /\s/.test(token)) {
    out("A token formátuma nem jó: egyetlen, szóköz nélküli, hosszú karaktersor kell. Semmit nem mentettem.");
    return 1;
  }
  ctx.store.remember(token);
  let a;
  try {
    a = await allapot(graphOf(token), { oldalId: page });
  } catch (err) {
    out(err?.name === "MetaError" ? ctx.store.scrub(err.message) : "A tokent nem tudtam ellenőrizni a Metánál. Nézd meg a gép hálózatát, és próbáld újra.");
    out("Semmit nem mentettem.");
    return 1;
  }
  const cel = a.valasztottOldal;
  if (cel) out(`A posztok ide mennek: ${cel.nev}${cel.instagram?.felhasznalonev ? `, Instagram: @${cel.instagram.felhasznalonev}` : ", Instagram-fiók nélkül"}.`);
  else out(`A token ${a.oldalak.length} Facebook-oldalt ér el, de egyik sincs kiválasztva: ${a.oldalak.map((o) => `${o.nev} (${o.id})`).join(", ") || "nincs ilyen"}.`);
  if ((await ask("Mentsem így? Írd be: igen  ")) !== "igen") {
    out("Nem mentettem a tokent.");
    return 1;
  }
  try {
    await storeWithReadBack(ctx.store, tokenName(rec.key), token);
  } catch (err) {
    out(`A titoktár nem fogadta el a tokent (${err?.code ?? "hiba"}). Semmit nem mentettem.`);
    return 1;
  }
  const { key, ...rest } = rec;
  ctx.sites.put({ key, ...rest }, { tokenSource: "store", ...(page ? { page } : {}) });
  out("Mentve. Az ablak bezárható.");
  return 0;
}

/**
 * The per-tenant door's send ledger is merged into this door's, under the site the token is bound to, so a send of
 * unknown outcome is not repeated on that site.
 */
function mergeLedger(ctx, key) {
  const old = path.join(ctx.legacyDir, "kuldesek.json");
  if (!existsSync(old)) return 0;
  let entries;
  try {
    entries = JSON.parse(readFileSync(old, "utf8"));
  } catch {
    return 0;
  }
  const ledger = siteLedger(sendLedger(ctx.home), key);
  let n = 0;
  for (const [k, v] of Object.entries(entries ?? {})) {
    if (ledger.get(k) === null) {
      ledger.set(k, v);
      n += 1;
    }
  }
  return n;
}

/**
 * The machine's single token.json of the per-tenant door, bound to the site the person confirms. The record is
 * written first with the token left in the old file; the token then goes into the store, and only after the read-back
 * matched is the old file removed. If the store refuses, the old file stays and the door keeps reading it.
 */
export async function runMigrate(site, { ctx, ask = askVisible, out = say, removeOld = (dir) => deleteToken(dir), graphOf = (t) => graphClient(t) }) {
  let legacy;
  try {
    legacy = readToken(ctx.legacyDir);
  } catch {
    out("A régi Meta-token fájlja sérült. Állítsd be újra az add művelettel. Semmit nem változtattam.");
    return 1;
  }
  if (!legacy) {
    out("Nem találtam régi Meta-tokent ezen a gépen. Nincs mit áttenni.");
    return 0;
  }
  ctx.store.remember(legacy.token);
  const rec = proposed(site, out);
  if (!rec) return 1;
  // the store already holds a token for this site: the old one is not written over it (security review of group 8)
  let existing;
  try {
    existing = await ctx.store.get(tokenName(rec.key));
  } catch (err) {
    out(`A titoktárat nem tudtam olvasni (${err?.code ?? "hiba"}). Semmit nem változtattam.`);
    return 1;
  }
  if (existing !== null) {
    out("Ehhez az oldalhoz már van token ezen a gépen, a régit nem írom rá. Ha mégis a régit kéred, előbb töröld az oldalt a remove művelettel, aztán futtasd újra. Semmit nem változtattam.");
    return 1;
  }
  const page = typeof legacy.oldal === "string" && /^\d{1,32}$/.test(legacy.oldal) ? { page: legacy.oldal } : {};
  // as in add: the person sees which Page the old token reaches before the yes, never only a number
  let a;
  try {
    a = await allapot(graphOf(legacy.token), { oldalId: page.page });
  } catch (err) {
    out(err?.name === "MetaError" ? ctx.store.scrub(err.message) : "A régi tokent nem tudtam ellenőrizni a Metánál. Nézd meg a gép hálózatát, és próbáld újra.");
    out("Semmit nem változtattam.");
    return 1;
  }
  showSite(rec, out);
  const cel = a.valasztottOldal;
  if (cel) out(`A régi token ehhez az oldalhoz kerül, és a posztokat ide küldi: ${cel.nev}${cel.instagram?.felhasznalonev ? `, Instagram: @${cel.instagram.felhasznalonev}` : ", Instagram-fiók nélkül"}.`);
  else out(`A régi token ehhez az oldalhoz kerül. ${a.oldalak.length} Facebook-oldalt ér el, de egyik sincs kiválasztva: ${a.oldalak.map((o) => `${o.nev} (${o.id})`).join(", ") || "nincs ilyen"}.`);
  if ((await ask("Ha ez a te oldalad és a te Facebook-oldalad, írd be: igen  ")) !== "igen") {
    out("Nem tettem át semmit.");
    return 1;
  }
  const { key, ...rest } = rec;
  ctx.sites.put({ key, ...rest }, { tokenSource: "legacy-file", ...page });
  const merged = mergeLedger(ctx, key);
  try {
    await storeWithReadBack(ctx.store, tokenName(key), legacy.token);
  } catch (err) {
    out(`A titoktár nem fogadta el a tokent (${err?.code ?? "hiba"}). A régi fájl megmaradt, a kapu továbbra is abból dolgozik ennél az oldalnál.`);
    return 1;
  }
  ctx.sites.put({ key, ...rest }, { tokenSource: "store", ...page });
  removeOld(ctx.legacyDir);
  out(`A token a védett tárba került, a régi fájl törölve${merged ? `, ${merged} korábbi kiküldés átvéve` : ""}. Az ablak bezárható.`);
  return 0;
}

export async function runRemove(key, { ctx, ask = askVisible, out = say }) {
  if (!SITE_KEY_RE.test(String(key)) || !ctx.sites.get(key)) {
    out("Ilyen bekötött oldal nincs ezen a gépen. Semmit nem töröltem.");
    return 1;
  }
  showSite({ origins: ctx.sites.get(key).origins }, out);
  if ((await ask("Ennek az oldalnak a bekötése és tokenje törlődik ezen a gépen. Ha biztos vagy benne, írd be: töröl  ")) !== "töröl") {
    out("Nem töröltem semmit.");
    return 1;
  }
  await ctx.store.delete(tokenName(key));
  ctx.sites.remove(key);
  out("Törölve. Az ablak bezárható.");
  return 0;
}

async function main(argv) {
  const [action, flag, value, pageFlag, page] = argv;
  const ctx = context();
  const site = flag === "--id" ? { id: value } : flag === "--origin" ? { origin: value } : null;
  if (action === "add" && site && value && (argv.length === 3 || (argv.length === 5 && pageFlag === "--page"))) return runAdd(site, page, { ctx });
  if (action === "migrate" && site && value && argv.length === 3) return runMigrate(site, { ctx });
  if (action === "remove" && flag === "--key" && value && argv.length === 3) return runRemove(value, { ctx });
  process.stderr.write("Használat: setup.mjs add --id <azonosító> [--page <oldal>] | add --origin <https-cím> | migrate --id <azonosító> | remove --key <kulcs>\n");
  return 2;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (err) => {
      say(`Hiba történt (${err?.code ?? err?.name ?? "hiba"}). Semmit nem mentettem.`);
      process.exit(1);
    },
  );
}
