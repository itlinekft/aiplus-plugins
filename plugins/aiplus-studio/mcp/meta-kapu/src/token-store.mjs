// The client's Meta token on the client's machine (openspec change meta-kapu, design D2).
//
// The family secret-store contract (C6 v2) asks for the OS keyring first. The family kit's secret store had not landed
// (checked 2026-11-11), so this is the declared fallback: an owner-only file (0600) in an owner-only folder (0700) under the user's config
// directory, replaced atomically; a widened file is re-tightened and the old mode logged (C6 v2 (c)). The token's value
// is never logged, printed or returned by any function other than `readToken`.

import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const LOG = '[meta-kapu:token]';

/**
 * Where the token lives: `META_KAPU_DIR`, else %APPDATA%\meta-kapu on Windows, else ~/.config/meta-kapu. The folder name
 * carries no tenant or vendor name: the same core ships in every tenant's editor plugin, whose build refuses one.
 */
export function storeDir(env = process.env, platform = process.platform) {
  if (env.META_KAPU_DIR) return env.META_KAPU_DIR;
  // the Local profile, not the Roaming one: a roaming profile would copy the token to a file server (review, finding 2)
  if (platform === 'win32' && (env.LOCALAPPDATA || env.APPDATA)) return join(env.LOCALAPPDATA || env.APPDATA, 'meta-kapu');
  return join(env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'meta-kapu');
}

const fileOf = (dir) => join(dir, 'token.json');

/** Store the token (and optionally the chosen Page id). Atomic: a temp file in the same folder, then a rename. */
export function writeToken(dir, token, extra = {}) {
  if (typeof token !== 'string' || token.trim().length < 20 || /\s/.test(token.trim())) {
    throw new Error('A token formátuma nem jó: egyetlen, szóköz nélküli, hosszú karaktersor kell. Másold ki újra a Meta Business beállításaiból.');
  }
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (process.platform !== 'win32') chmodSync(dir, 0o700);
  const tmp = join(dir, `.token.${process.pid}.tmp`);
  writeFileSync(tmp, JSON.stringify({ v: 1, token: token.trim(), ...extra, mentve: new Date().toISOString() }), { mode: 0o600 });
  renameSync(tmp, fileOf(dir));
  console.error(`${LOG} INFO token stored in ${fileOf(dir)} (owner-only file)`);
}

/** The stored record, or null. Re-tightens a widened file first (C6 v2 (c)). */
export function readToken(dir) {
  const f = fileOf(dir);
  if (!existsSync(f)) return null;
  if (process.platform !== 'win32') {
    const mode = statSync(f).mode & 0o777;
    if (mode & 0o077) {
      chmodSync(f, 0o600);
      console.error(`${LOG} WARNING ${f} was readable by others (mode ${mode.toString(8)}); re-tightened to 600`);
    }
  }
  let rec;
  try {
    rec = JSON.parse(readFileSync(f, 'utf8'));
  } catch {
    // the parser's own message quotes the file, the token with it (review, finding 8): a fixed sentence instead
    rec = null;
  }
  if (rec?.v !== 1 || typeof rec.token !== 'string') throw new Error('A tárolt token sérült. Futtasd újra: meta-kapu beallit');
  return rec;
}

/** Remove the token (the person's `beallit --torol`). */
export function deleteToken(dir) {
  const f = fileOf(dir);
  if (!existsSync(f)) return false;
  rmSync(f);
  console.error(`${LOG} INFO token removed from ${f}`);
  return true;
}

/** Replace every occurrence of a secret in a text (for error messages that may echo a URL or a body). */
export function redact(text, secret) {
  if (!secret) return String(text);
  return String(text).split(secret).join('[token]');
}

/**
 * The send ledger (review finding 3): `kuldesek.json` beside the token, owner-only, replaced atomically. It holds post
 * ids, plan ids, states and the post ids Meta returned; never a token or a post's text.
 */
export function sendLedger(dir) {
  const f = join(dir, 'kuldesek.json');
  const olvas = () => {
    try {
      return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
    } catch {
      console.error(`${LOG} WARNING the send ledger is unreadable; treated as empty`);
      return {};
    }
  };
  const ir = (adat) => {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const tmp = join(dir, `.kuldesek.${process.pid}.tmp`);
    writeFileSync(tmp, JSON.stringify(adat), { mode: 0o600 });
    renameSync(tmp, f);
  };
  return {
    get: (kulcs) => olvas()[kulcs] ?? null,
    set: (kulcs, ertek) => ir({ ...olvas(), [kulcs]: ertek }),
    delete: (kulcs) => {
      const a = olvas();
      delete a[kulcs];
      ir(a);
    },
    /** Every entry of one post (the person's `naplo-torles`). */
    torolPoszt: (posztId) => {
      const a = olvas();
      const kulcsok = Object.keys(a).filter((k) => k.startsWith(`${posztId}:`));
      for (const k of kulcsok) delete a[k];
      ir(a);
      return kulcsok.length;
    },
  };
}

