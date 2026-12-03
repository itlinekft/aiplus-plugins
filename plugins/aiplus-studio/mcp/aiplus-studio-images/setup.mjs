#!/usr/bin/env node
// The image helper's confirmation window (shared-studio-plugin design D5). Runs in a terminal window on the person's
// machine; the helper opens it, or the person types the line it printed. Only here are a site record and the key
// written, and only after the person answers in this window (never from a pipe: an agent cannot answer it).
//
//   setup.mjs site --id <site id> | --origin <https origin>   confirm that images may be uploaded to this site
//   setup.mjs key                                            paste the person's own image API key (hidden)
//   setup.mjs migrate                                        move a per-tenant key file into the secret store
//
// Exit codes: 0 done, 1 refused or cancelled, 2 usage.

import { rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { checkIntake } from "../shared/kit/secrets.mjs";
import { SiteRefused, proposeRecord } from "../shared/sites.mjs";
import { askHidden, askVisible } from "../shared/window.mjs";
import { KEY_NAME, context, legacyKeyFiles } from "./server.mjs";

const say = (s) => process.stdout.write(`${s}\n`);

/** Store a secret and read it back; throws when the store refuses or the read-back differs. Never prints the value. */
export async function storeWithReadBack(store, name, value) {
  checkIntake(name, value, "typed");
  await store.set(name, value, { shape: "typed" });
  const back = await store.get(name);
  if (back !== value) throw Object.assign(new Error("read-back"), { code: "read-back" });
}

export async function runSite({ id, origin }, { sites, ask = askVisible, out = say }) {
  let rec;
  try {
    rec = proposeRecord({ id, origin });
  } catch (err) {
    if (err instanceof SiteRefused) {
      out("Ez nem egy oldal azonosítója vagy https-címe. Semmit nem mentettem.");
      return 1;
    }
    throw err;
  }
  out("A képes helper erre az oldalra tölthet fel képet erről a gépről:");
  for (const o of rec.origins) out(`  ${o}`);
  if ((await ask("Ha ez a te oldalad, írd be: igen  ")) !== "igen") {
    out("Nem mentettem semmit.");
    return 1;
  }
  const { key, ...rest } = rec;
  sites.put({ key, ...rest });
  out("Mentve. Az ablak bezárható.");
  return 0;
}

export async function runKey({ store, ask = askHidden, out = say }) {
  const v = await ask("Illeszd be a saját képgeneráló kulcsodat (nem jelenik meg): ");
  if (!v) {
    out("Nem kaptam kulcsot, semmit nem mentettem.");
    return 1;
  }
  try {
    await storeWithReadBack(store, KEY_NAME, v);
  } catch (err) {
    out(`A titoktár nem fogadta el a kulcsot (${err?.code ?? "hiba"}). Semmit nem mentettem.`);
    return 1;
  }
  out("A kulcs a védett tárba került. Az ablak bezárható.");
  return 0;
}

/**
 * The per-tenant key files move into the store. One distinct key: offered as is. Several: the person picks one by
 * number. The old files holding that key are removed only after the store's read-back matched; on a refusal they
 * stay, and the helper keeps reading the key from them.
 */
export async function runMigrate({ store, files, ask = askVisible, out = say, remove = (p) => rmSync(p) }) {
  const distinct = [...new Set(files.map((f) => f.value))];
  if (distinct.length === 0) {
    out("Nem találtam régi kulcsfájlt ezen a gépen. Nincs mit áttenni.");
    return 0;
  }
  let chosen = distinct[0];
  if (distinct.length === 1) {
    out("Régi kulcsfájl ezen a gépen:");
    for (const f of files) out(`  ${path.basename(f.path)}`);
    if ((await ask("Átteszem a kulcsot a védett tárba, és utána törlöm a régi fájlt. Ha mehet, írd be: igen  ")) !== "igen") {
      out("Nem tettem át semmit.");
      return 1;
    }
  } else {
    out("Több régi kulcsfájl van, különböző kulccsal. Melyiket használjam?");
    distinct.forEach((v, i) => out(`  ${i + 1}. ${files.filter((f) => f.value === v).map((f) => path.basename(f.path)).join(", ")}`));
    const n = Number(await ask("Írd be a számát, vagy hagyd üresen, ha egyiket sem: "));
    if (!Number.isInteger(n) || n < 1 || n > distinct.length) {
      out("Nem tettem át semmit.");
      return 1;
    }
    chosen = distinct[n - 1];
  }
  try {
    await storeWithReadBack(store, KEY_NAME, chosen);
  } catch (err) {
    out(`A titoktár nem fogadta el a kulcsot (${err?.code ?? "hiba"}). A régi fájl megmaradt, a helper továbbra is abból dolgozik.`);
    return 1;
  }
  let removed = 0;
  for (const f of files.filter((x) => x.value === chosen)) {
    try {
      remove(f.path);
      removed += 1;
    } catch {
      out(`Ezt a régi fájlt nem tudtam törölni, töröld kézzel: ${path.basename(f.path)}`);
    }
  }
  out(`A kulcs a védett tárba került, ${removed} régi fájl törölve. Az ablak bezárható.`);
  return 0;
}

async function main(argv) {
  const [action, flag, value] = argv;
  const ctx = context();
  if (action === "site" && (flag === "--id" || flag === "--origin") && value) {
    return runSite(flag === "--id" ? { id: value } : { origin: value }, { sites: ctx.sites });
  }
  if (action === "key" && argv.length === 1) return runKey({ store: ctx.store });
  if (action === "migrate" && argv.length === 1) return runMigrate({ store: ctx.store, files: legacyKeyFiles(ctx.env) });
  process.stderr.write("Használat: setup.mjs site --id <azonosító> | site --origin <https-cím> | key | migrate\n");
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
