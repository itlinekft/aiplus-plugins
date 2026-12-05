// Site records of the generic plugin's local helpers (shared-studio-plugin design D5).
//
// One plugin serves every site, so a helper cannot be built with one Studio host in it. Instead each helper keeps one
// record per site the PERSON confirmed on this machine, and every fetch and upload goes only to an origin of a record.
//
//   hosted site     key h-<id>, origins https://<id>-studio.<base> for every hosted base (a tenant moved between the
//                   two bases stays reachable on both, so both are one record)
//   self-hosted     key s-<first 12 hex of sha256(origin)>, the one exact https origin the person confirmed
//
// A record is created only by the helper's confirmation window (setup.mjs), never by a tool call: a tool call can only
// propose an id or an origin, which is checked here against the closed forms before the window opens.
//
// Zero dependencies beyond the vendored family kit. Nothing here logs or returns a secret.

import { createHash } from "node:crypto";
import path from "node:path";
import { homedir } from "node:os";

import { ensurePrivateDir, readPrivateFile, writePrivateFile } from "./kit/secrets.mjs";

/** The hosted Studio bases, newest first (the Studio's domain.ts: BERLO_ALAP, KORABBI_BERLO_ALAPOK). */
export const HOSTED_BASES = Object.freeze(["itlinestudio.com", "studio.itline.hu"]);
/** A site id, as the provisioner writes it from the ledger (^[a-z0-9-]{1,40}$). */
export const SITE_ID_RE = /^[a-z0-9-]{1,40}$/;
/** A record key: the line (h hosted, s self-hosted) and the id or the origin hash. */
export const SITE_KEY_RE = /^(h-[a-z0-9-]{1,40}|s-[0-9a-f]{12})$/;
/** A normalised https origin: lower-case host, an optional explicit port, nothing else. */
const ORIGIN_RE = /^https:\/\/[a-z0-9.-]{1,253}(:\d{1,5})?$/;
const HOST_RE = /^[a-z0-9.-]{1,253}(:\d{1,5})?$/;

/** A refusal with a fixed code; the helper maps the code to its own catalogue sentence and never echoes the input. */
export class SiteRefused extends Error {
  constructor(code) {
    super(code);
    this.name = "SiteRefused";
    this.code = code;
  }
}

export const hostedKey = (id) => `h-${id}`;
export const hostedOrigins = (id) => HOSTED_BASES.map((b) => `https://${id}-studio.${b}`);
export const selfKey = (origin) => `s-${createHash("sha256").update(origin).digest("hex").slice(0, 12)}`;

/** The https origin of a URL, or null: no credentials, no other scheme, a host of the closed form. */
export function httpsOrigin(value) {
  let u;
  try {
    u = new URL(String(value));
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.username !== "" || u.password !== "") return null;
  return ORIGIN_RE.test(u.origin) ? u.origin : null;
}

/** The hosted id an origin names (`https://<id>-studio.<base>`), or null. */
function hostedIdOf(origin) {
  for (const b of HOSTED_BASES) {
    const suffix = `-studio.${b}`;
    const host = origin.slice("https://".length);
    if (host.endsWith(suffix)) {
      const id = host.slice(0, -suffix.length);
      if (SITE_ID_RE.test(id)) return id;
    }
  }
  return null;
}

/**
 * The record a tool call or the window's argv proposes: `{id}` for a hosted site, `{origin}` for a self-hosted one.
 * An origin of the hosted form is the hosted record. Throws SiteRefused("site-id") or ("site-origin").
 */
export function proposeRecord({ id, origin } = {}) {
  if (id !== undefined && id !== null && id !== "") {
    if (origin !== undefined && origin !== null && origin !== "") throw new SiteRefused("site-both");
    if (typeof id !== "string" || !SITE_ID_RE.test(id)) throw new SiteRefused("site-id");
    return { key: hostedKey(id), kind: "hosted", id, origins: hostedOrigins(id) };
  }
  if (origin === undefined || origin === null || origin === "") throw new SiteRefused("site-missing");
  // the origin as given must already be a bare origin: a path, a query or a trailing text is refused, not cut off
  const o = typeof origin === "string" ? httpsOrigin(origin) : null;
  if (!o || origin.replace(/\/$/, "").toLowerCase() !== o) throw new SiteRefused("site-origin");
  const hid = hostedIdOf(o);
  if (hid) return { key: hostedKey(hid), kind: "hosted", id: hid, origins: hostedOrigins(hid) };
  return { key: selfKey(o), kind: "self", origins: [o] };
}

/**
 * The record key a Studio answer's `site: {id, host}` names (the social post view, studio_allapot): `h-<id>` when the
 * host is `<id>-studio.<base>` for a hosted base, otherwise `s-<12 hex of sha256("https://"+host)>`.
 */
export function keyForSite(site) {
  if (!site || typeof site !== "object") throw new SiteRefused("post-site");
  const id = site.id;
  const host = typeof site.host === "string" ? site.host.toLowerCase() : "";
  if (typeof id !== "string" || !SITE_ID_RE.test(id) || !HOST_RE.test(host)) throw new SiteRefused("post-site");
  const origin = httpsOrigin(`https://${host}`);
  if (!origin) throw new SiteRefused("post-site");
  if (HOSTED_BASES.some((b) => host === `${id}-studio.${b}`)) return { key: hostedKey(id), origin };
  return { key: selfKey(origin), origin };
}

const given = (v) => v !== undefined && v !== null && v !== "";

/**
 * The record a helper's setup call proposes, the one decision both helpers use. `siteId` + `siteHost` (the
 * studio_allapot `site` field) decide it the way `keyForSite` does: the hosted record only when the host is the site's
 * own `<id>-studio.<base>`, otherwise the Studio's own origin. Fail closed: one of the two alone is refused, never
 * completed with a hosted guess, and an origin of the hosted form for ANOTHER id is refused. `origin` alone (no siteId,
 * no siteHost) is the older form. Throws SiteRefused: site-both, site-missing, site-id, site-host, site-mismatch, or
 * proposeRecord's site-origin.
 */
export function proposeSite({ siteId, siteHost, origin } = {}) {
  if (given(origin)) {
    if (given(siteId) || given(siteHost)) throw new SiteRefused("site-both");
    return proposeRecord({ origin });
  }
  if (!given(siteId) || !given(siteHost)) throw new SiteRefused("site-missing");
  if (typeof siteId !== "string" || !SITE_ID_RE.test(siteId)) throw new SiteRefused("site-id");
  let site;
  try {
    site = keyForSite({ id: siteId, host: siteHost });
  } catch (err) {
    if (err instanceof SiteRefused) throw new SiteRefused("site-host");
    throw err;
  }
  if (site.key.startsWith("h-")) return proposeRecord({ id: siteId });
  const rec = proposeRecord({ origin: site.origin });
  // keyForSite said "not this id's hosted host"; an origin that proposeRecord still reads as hosted names another site
  if (rec.kind !== "self") throw new SiteRefused("site-mismatch");
  return rec;
}

/** Whether a URL's origin is one of the record's accepted origins. */
export function acceptsUrl(record, url) {
  const o = httpsOrigin(url);
  return Boolean(o && record && Array.isArray(record.origins) && record.origins.includes(o));
}

/**
 * A helper's private data folder: `AIPLUS_STUDIO_<ROLE>_HOME` (absolute), else %LOCALAPPDATA%\aiplus-studio-<role> on
 * Windows (the Local profile: a roaming one would copy secrets to a file server), else ~/.config/aiplus-studio-<role>.
 */
export function helperHome(role, env = process.env, platform = process.platform) {
  const own = env[`AIPLUS_STUDIO_${role.toUpperCase()}_HOME`];
  if (own && path.isAbsolute(own)) return own;
  if (platform === "win32" && (env.LOCALAPPDATA || env.APPDATA)) return path.win32.join(env.LOCALAPPDATA || env.APPDATA, `aiplus-studio-${role}`);
  return path.join(env.XDG_CONFIG_HOME || path.join(homedir(), ".config"), `aiplus-studio-${role}`);
}

/**
 * The helper's own config file: which secret backend it uses. Written by the helper's code, never from a tool
 * argument. "file" is the default (design D5: nothing measured that a keyring is reachable where Cowork runs the
 * helpers); the person may set "keyring" by hand. An unreadable or unknown value reads as the default, with a warning.
 */
export function readConfig(home, { log = console.error } = {}) {
  ensurePrivateDir(home);
  const file = path.join(home, "config.json");
  const r = readPrivateFile(file);
  if (r === null) {
    const cfg = { v: 1, secretBackend: "file" };
    writePrivateFile(file, JSON.stringify(cfg, null, 2) + "\n");
    return { ...cfg, warnings: [] };
  }
  try {
    const c = JSON.parse(r.data.toString("utf8"));
    if (c && (c.secretBackend === "file" || c.secretBackend === "keyring")) return { v: 1, secretBackend: c.secretBackend, warnings: [] };
  } catch {
    /* fall through to the default */
  }
  log("[aiplus-studio] WARNING config.json is unreadable or names an unknown backend; the file backend is used");
  return { v: 1, secretBackend: "file", warnings: [{ code: "config-unreadable" }] };
}

/** A stored record is used only when it still has its closed form: a hand-edited foreign origin drops the record. */
function validRecord(key, r) {
  if (!r || typeof r !== "object" || !SITE_KEY_RE.test(key)) return false;
  if (r.kind === "hosted") {
    if (typeof r.id !== "string" || !SITE_ID_RE.test(r.id) || key !== hostedKey(r.id)) return false;
    return JSON.stringify(r.origins) === JSON.stringify(hostedOrigins(r.id));
  }
  if (r.kind === "self") {
    return Array.isArray(r.origins) && r.origins.length === 1 && httpsOrigin(r.origins[0]) === r.origins[0] && key === selfKey(r.origins[0]);
  }
  return false;
}

/** The record file of one helper: `<home>/sites.json`, owner-only, replaced atomically (the kit's private file). */
export function siteStore(home, { log = console.error } = {}) {
  const file = path.join(home, "sites.json");
  const read = () => {
    const r = readPrivateFile(file);
    if (r === null) return { records: {}, dropped: 0 };
    let doc;
    try {
      doc = JSON.parse(r.data.toString("utf8"));
    } catch {
      log("[aiplus-studio] WARNING sites.json is unreadable; no site is confirmed until the window writes it again");
      return { records: {}, dropped: 0, unreadable: true };
    }
    const records = {};
    let dropped = 0;
    for (const [k, v] of Object.entries(doc?.sites ?? {})) {
      if (validRecord(k, v)) records[k] = v;
      else dropped += 1;
    }
    if (dropped) log(`[aiplus-studio] WARNING ${dropped} site record(s) are not of the closed form and are ignored`);
    return { records, dropped };
  };
  const write = (records) => {
    ensurePrivateDir(home);
    writePrivateFile(file, JSON.stringify({ v: 1, sites: records }, null, 2) + "\n");
  };
  return {
    file,
    list: () => read().records,
    get: (key) => read().records[key] ?? null,
    /** Only the confirmation window calls these two. */
    put(record, extra = {}) {
      const { records } = read();
      const { key, ...rest } = record;
      records[key] = { ...(records[key] ?? {}), ...rest, ...extra, confirmed: new Date().toISOString() };
      write(records);
      return records[key];
    },
    remove(key) {
      const { records } = read();
      if (!records[key]) return false;
      delete records[key];
      write(records);
      return true;
    },
    status: () => {
      const r = read();
      return { count: Object.keys(r.records).length, dropped: r.dropped, unreadable: Boolean(r.unreadable) };
    },
  };
}
