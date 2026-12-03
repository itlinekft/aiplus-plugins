// @itline/aiplus-kit/secrets: the family secret store, contract aiplus-secret-store v2
// (the family contract C6). Zero dependencies; Node 18+ (package.json engines).
//
// Ported from the bank block's store (its src/store/, HEAD 68fce6c): the keyring port and its three OS drivers,
// the private folder, the atomic write. Generalised from one 32-byte key to named secrets, and extended with the
// v2 rules the survey found missing.
//
// C6 v2: (a) keyring first, the file store only as an explicit, warned setting; (b) on Windows a
// DPAPI CurrentUser blob inside the file store; (c) a widened secret file is re-tightened, its old mode logged and
// reported in status.
//
// Nothing here ever logs, throws or returns a secret value. A message names the secret, its source and at most its
// length.

import { spawn, spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { hostname } from "node:os";
import {
  accessSync, chmodSync, closeSync, linkSync, utimesSync, constants, fchmodSync, fstatSync, fsyncSync, lstatSync, mkdirSync, openSync,
  readdirSync, readFileSync, renameSync, statSync, unlinkSync, writeFileSync,
} from "node:fs";
import * as path from "node:path";

export const CONTRACT = "aiplus-secret-store";
export const CONTRACT_VERSION = 2;

// ---------------------------------------------------------------- errors

/** A refusal: the value was not stored or not read. `code` is from a closed list; the message never holds a value. */
export class SecretRefused extends Error {
  constructor(code, message) {
    super(message);
    this.name = "SecretRefused";
    this.code = code;
  }
}

/** The product's setting as quoted in a refusal: one line, at most 80 characters (0.11.0 review L2). */
const oneLine = (s) => String(s).replace(/[\r\n\u2028\u2029]+/g, " ").slice(0, 80);

/** Rule 2: the keyring tool is missing. Names the tool and the one setting that selects the file store. */
export class KeyringUnavailable extends Error {
  constructor(tool, setting = '"secretBackend": "file"') {
    setting = oneLine(setting);
    super(`keyring unavailable: ${tool} was not found. Install it, or keep secrets in files instead by setting ` +
      `${setting} (weaker: the file sits on disk, protected only by its folder).`);
    this.name = "KeyringUnavailable";
    this.code = "keyring-absent";
    this.tool = tool;
  }
}

/** A tool call failed. The message carries the tool, the exit code and a scrubbed first stderr line. */
export class ToolError extends Error {
  /** `known`: values (and their hex) this call handled; removed by value before anything is quoted (0.7.0 review H3). */
  constructor(tool, code, stderr = "", known = []) {
    let text = String(stderr);
    for (const k of known) if (k) text = text.split(k).join("[redacted]");
    const first = scrubSecrets(text.trim().split(/\r?\n/, 1)[0] ?? "");
    super(`${tool} exited with code ${code}${first ? `: ${first.slice(0, 200)}` : ""}`);
    this.name = "ToolError";
    this.tool = tool;
    this.code = code;
  }
}

// ---------------------------------------------------------------- logging (codes and counts, principle 8)

// Lock tokens this process holds, across every store it opened: a sibling store's live lock carries our pid with a
// token the sibling holds, and must not be judged dead (kit 0.12.2; the meeting block's security review, 2026-11-19).
const HELD_TOKENS = new Set();

const SILENT = { debug() {}, info() {}, warn() {} };
const STDERR = {
  debug() {},
  info() {},
  warn(msg) { try { process.stderr.write(`WARNING aiplus-secrets: ${msg}\n`); } catch { /* logging never breaks */ } },
};

// ---------------------------------------------------------------- intake checks (rule 6)

/** The family placeholder list (v1 rule 5, kept): docs and example values, never a request to check. */
export function isPlaceholder(value) {
  const v = String(value).trim();
  if (v.length === 0) return false; // emptiness is its own refusal
  const flat = v.toLowerCase().replace(/[-_\s]+/g, "");
  if (flat.startsWith("changeme")) return true;
  if (flat === "yourkeyhere" || flat === "yourapikeyhere") return true;
  if (/^(.)\1*$/su.test(v)) return true; // one repeated character
  if (v.length >= 2 && v.startsWith("<") && v.endsWith(">")) return true;
  if (v === "...") return true;
  if (/^sk-.*\.\.\.$/i.test(v)) return true;
  if (/^x+\.*$/i.test(v)) return true;
  return ["test", "dummy", "placeholder", "secret", "password"].includes(v.toLowerCase());
}

const PEM_BLOCK = /-----BEGIN ([A-Z0-9 ]{1,40})-----\r?\n((?:[A-Za-z0-9+/=]{1,76}\r?\n|[A-Za-z-]+: [^\r\n]*\r?\n|\r?\n)+)-----END \1-----\r?\n?/y;

/**
 * A structured secret (a PEM key or certificate) has its shape: one block (or, with `chain`, several in a row), each
 * with matching BEGIN/END labels and at least one base64 line (0.7.0 review L9).
 */
export function isPemShape(value, { chain = false } = {}) {
  const v = String(value).trim() + "\n";
  let at = 0;
  let blocks = 0;
  while (at < v.length) {
    PEM_BLOCK.lastIndex = at;
    const m = PEM_BLOCK.exec(v);
    if (!m || !/^[A-Za-z0-9+/=]{1,76}$/m.test(m[2])) return false;
    blocks++;
    at = PEM_BLOCK.lastIndex;
    while (v[at] === "\n" || v[at] === "\r") at++;
  }
  return blocks === 1 || (chain && blocks > 1);
}

/**
 * Check a value before it is stored. `shape` is "typed" (a key or token: placeholder list), "pem" (shape check)
 * or "raw" (product-made bytes, e.g. a hex KEK: emptiness only). Throws SecretRefused naming the secret.
 */
export function checkIntake(name, value, shape = "typed") {
  if (typeof value !== "string") throw new SecretRefused("type", `refusing to store secret "${name}": the value is not text`);
  if (value.trim().length === 0) throw new SecretRefused("empty", `refusing to store secret "${name}": the value is empty`);
  if (shape === "pem" || shape === "pem-chain") {
    if (!isPemShape(value, { chain: shape === "pem-chain" })) {
      throw new SecretRefused("shape", `refusing to store secret "${name}": it is not ${shape === "pem" ? "one PEM block" : "a PEM chain"}`);
    }
  } else if (shape === "typed") {
    if (isPlaceholder(value)) {
      throw new SecretRefused("placeholder",
        `refusing to store secret "${name}": the value looks like a placeholder, not a real credential`);
    }
  } else if (shape !== "raw") {
    throw new SecretRefused("shape", `unknown intake shape for secret "${name}"`);
  }
}

// ---------------------------------------------------------------- channels (rules 7, 8)

/** Rule 7: scrub what could be a secret from text before it is logged or shown (a stack, a status, a tool's stderr). */
export function scrubSecrets(text) {
  return String(text)
    .replace(/\b(Bearer|Basic|Token)\s+[A-Za-z0-9._~+/=-]{8,}/gi, "$1 [redacted]")
    .replace(/("?(?:password|passwd|pwd|secret|token|api[_-]?key|apikey|access[_-]?key|private[_-]?key|client[_-]?secret)"?\s*[:=]\s*"?)[^\s"',;}&]+/gi, "$1[redacted]")
    .replace(/\bAKIA[0-9A-Z]{16}\b/g, "[redacted]")
    .replace(/\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]*/g, "[redacted]")
    .replace(/([?&](?:api[_-]?key|key|token|access_token|refresh_token|secret|password|pwd|sig|signature)=)[^&#\s]+/gi, "$1[redacted]")
    .replace(/\b(?:sk|pk|rk|ghp|gho|ghs|github_pat|xox[abprs])[-_][A-Za-z0-9_-]{12,}/g, "[redacted]")
    .replace(/[0-9a-fA-F]{32,}/g, "[redacted]")
    .replace(/[A-Za-z0-9+/=_-]{40,}/g, "[redacted]");
}

/** What every child gets from the parent's environment: locating things, never credentials. */
export const CHILD_ENV_BASE = Object.freeze([
  "PATH", "HOME", "USER", "LOGNAME", "SHELL", "TERM", "LANG", "LC_ALL", "LC_CTYPE", "LC_MESSAGES", "TZ",
  "TMPDIR", "TEMP", "TMP", "XDG_RUNTIME_DIR", "DBUS_SESSION_BUS_ADDRESS",
  "SystemRoot", "SYSTEMROOT", "windir", "ComSpec", "PATHEXT", "USERPROFILE", "APPDATA", "LOCALAPPDATA",
  "HOMEDRIVE", "HOMEPATH", "ProgramData", "ProgramFiles", "ProgramFiles(x86)", "PSModulePath", "USERNAME",
  "USERDOMAIN", "COMPUTERNAME",
]);

/** Prefixes that are never passed as a family: another service's credentials, or the family's own stores. */
const CREDENTIAL_FAMILIES = Object.freeze([
  "AIPLUS_", "ANTHROPIC_", "OPENAI_", "AWS_", "AZURE_", "GOOGLE_", "GCP_", "GITHUB_", "GH_", "GITLAB_", "GIT_", "NPM_",
  "SSH_", "SUPABASE_", "VERCEL_", "DOCKER_", "STRIPE_", "SONIOX_", "ZAI_", "GLM_",
]);

/**
 * Rule 8: the environment for a child process, from an allow-list. `allow` names what this child needs on top of
 * the base (never a stored secret it does not use); `extra` adds values (e.g. the one secret the child needs).
 * `allowPrefix` passes a family of names the child's own tool reads and keeps adding to (Wrangler's `CLOUDFLARE_`):
 * a fixed list in the caller's code, each a name followed by `_`. On Windows names compare case-insensitively.
 */
export function childEnv({ allow = [], allowPrefix = [], extra = {}, base = process.env, platform = process.platform } = {}) {
  for (const p of allowPrefix) {
    // a family, never "everything": a letter, then letters or digits, then the separating underscore
    if (typeof p !== "string" || !/^[A-Za-z][A-Za-z0-9_]*[A-Za-z0-9]_$/.test(p)) {
      throw new TypeError(`childEnv: allowPrefix ${JSON.stringify(p)} must be a name family like "CLOUDFLARE_"`);
    }
    const up = p.toUpperCase();
    if (CREDENTIAL_FAMILIES.some((c) => up.startsWith(c) || c.startsWith(up))) {
      throw new TypeError(`childEnv: allowPrefix ${JSON.stringify(p)} is a credential family of another service; name its variables in allow`);
    }
  }
  const want = new Set([...CHILD_ENV_BASE, ...allow].map((n) => (platform === "win32" ? n.toUpperCase() : n)));
  const key = (k) => (platform === "win32" ? k.toUpperCase() : k);
  const prefixes = allowPrefix.map(key);
  const out = {};
  const extraKeys = new Set(Object.keys(extra).map(key));
  for (const [k, v] of Object.entries(base)) {
    const name = key(k);
    const wanted = want.has(name) || prefixes.some((p) => name.startsWith(p) && name.length > p.length);
    if (v !== undefined && wanted && !extraKeys.has(name)) out[k] = v; // one spelling per name (L6)
  }
  return { ...out, ...extra };
}

/**
 * Rule 7: a CLI never takes a secret as an argument. Throws SecretRefused when argv carries one of `flags`, as
 * `--flag value` or `--flag=value`; the message names the flag and the way in, never the value.
 */
export function refuseSecretArgs(argv, flags) {
  // a long flag compares case-insensitively; the caller lists every alias and short form (0.7.0 review L8)
  for (const raw of argv) {
    for (const f of flags) {
      const a = f.startsWith("--") ? String(raw).toLowerCase() : String(raw);
      const fl = f.startsWith("--") ? f.toLowerCase() : f;
      if (a === fl || a.startsWith(`${fl}=`)) {
        throw new SecretRefused("argv",
          `${f} is not taken on the command line, where the process list and the shell history would keep it. ` +
          "Give it at the hidden prompt, or as the first line on stdin.");
      }
    }
  }
}

/**
 * Rule 7: read a secret from a hidden prompt (a TTY: nothing is echoed) or the first line of stdin. Resolves to the
 * trimmed text; rejects on Ctrl-C or end of input with nothing read.
 */
export function readSecretInput({ prompt = "Secret: ", input = process.stdin, output = process.stderr } = {}) {
  return new Promise((resolve, reject) => {
    let buf = "";
    const tty = Boolean(input.isTTY && typeof input.setRawMode === "function");
    const done = (err) => {
      input.removeListener("data", onData);
      input.removeListener("end", onEnd);
      input.removeListener("error", done);
      if (tty) { try { input.setRawMode(false); } catch { /* restored best effort */ } output.write("\n"); }
      input.pause();
      if (err) reject(err); else resolve(buf.trim());
    };
    const onData = (chunk) => {
      for (const ch of String(chunk)) {
        if (ch === "\u0003") return done(new SecretRefused("cancelled", "cancelled"));
        if (ch === "\r" || ch === "\n") return done();
        if (tty && (ch === "\u007f" || ch === "\b")) { buf = buf.slice(0, -1); continue; }
        if (tty && ch === "\u0004") return done(buf ? undefined : new SecretRefused("empty", "no secret was given"));
        buf += ch;
      }
    };
    const onEnd = () => done(buf.trim() ? undefined : new SecretRefused("empty", "no secret was given"));
    if (tty) { output.write(prompt); input.setRawMode(true); }
    input.setEncoding("utf8");
    input.on("data", onData);
    input.on("end", onEnd);
    input.on("error", done); // a stream error restores the terminal too (L10)
    input.resume();
  });
}

// ---------------------------------------------------------------- tools (rule 2: stdin only, absolute path)

/** The one process runner: argv verbatim (no shell), the secret only on stdin, a minimal environment. */
export const RUN_TIMEOUT_MS = 120_000;

export function run(cmd, args, stdin) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { shell: false, windowsHide: true, env: childEnv() });
    // an unlock prompt nobody answers must not hang a server's start (0.7.0 review L1)
    const timer = setTimeout(() => {
      child.kill();
      reject(new ToolError(path.basename(cmd), -1, "timed out: an unlock prompt may be waiting for the person"));
    }, RUN_TIMEOUT_MS);
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (c) => { stdout += c; });
    child.stderr.on("data", (c) => { stderr += c; });
    child.on("error", (e) => { clearTimeout(timer); reject(e); });
    child.on("close", (code) => { clearTimeout(timer); resolve({ code: code ?? -1, stdout, stderr }); });
    child.stdin.on("error", () => {}); // an early exit shows as the exit code
    child.stdin.end(stdin ?? "");
  });
}

export function runSync(cmd, args, stdin) {
  const r = spawnSync(cmd, args, { input: stdin, encoding: "utf8", shell: false, timeout: 60_000, windowsHide: true,
    env: childEnv() });
  if (r.error !== undefined) throw r.error;
  return { code: r.status ?? -1, stdout: r.stdout, stderr: r.stderr };
}

const SYSTEM_DIRS = ["/usr/bin", "/bin", "/usr/local/bin", "/opt/homebrew/bin", "/usr/sbin", "/sbin"];

/** Find a tool in the SYSTEM directories only (never PATH, never the current directory). */
export function which(tool, platform = process.platform) {
  if (platform === "win32") return null;
  for (const dir of SYSTEM_DIRS) {
    const p = `${dir}/${tool}`;
    try { accessSync(p, constants.X_OK); return p; } catch { /* next */ }
  }
  return null;
}

/** Windows PowerShell 5.1, by its absolute path under SystemRoot. */
export function powershellPath(env = process.env) {
  const root = env.SystemRoot ?? env.SYSTEMROOT ?? "C:\\Windows";
  return `${root}\\System32\\WindowsPowerShell\\v1.0\\powershell.exe`;
}

const toHex = (s) => Buffer.from(s, "utf8").toString("hex");
function fromHex(text, source) {
  const hex = String(text).trim().toLowerCase();
  if (!/^(?:[0-9a-f]{2})+$/.test(hex)) throw new Error(`${source} does not hold hex text (${hex.length} characters)`);
  return Buffer.from(hex, "hex").toString("utf8");
}

// ---------------------------------------------------------------- private folder and files (rules 3, 4, 5)

const octal = (m) => (m & 0o7777).toString(8).padStart(4, "0");

const SYSTEM_SID = "S-1-5-18";
const ADMINISTRATORS_SID = "S-1-5-32-544";
const ACL_SCRIPT = `
$ErrorActionPreference = 'Stop'
$path = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::In.ReadLine().Trim()))
$me = [Security.Principal.WindowsIdentity]::GetCurrent().User
if (-not [IO.Directory]::Exists($path)) { [Console]::Out.WriteLine('exists=False'); exit 0 }
$acl = New-Object System.Security.AccessControl.DirectorySecurity
$acl.SetAccessRuleProtection($true, $false)
$acl.SetOwner($me)
$inherit = [System.Security.AccessControl.InheritanceFlags]'ContainerInherit, ObjectInherit'
$none = [System.Security.AccessControl.PropagationFlags]::None
$full = [System.Security.AccessControl.FileSystemRights]::FullControl
$allow = [System.Security.AccessControl.AccessControlType]::Allow
$sids = @($me, (New-Object System.Security.Principal.SecurityIdentifier '${SYSTEM_SID}'), (New-Object System.Security.Principal.SecurityIdentifier '${ADMINISTRATORS_SID}'))
foreach ($sid in $sids) { $acl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($sid, $full, $inherit, $none, $allow))) }
[IO.Directory]::SetAccessControl($path, $acl)
$read = [IO.Directory]::GetAccessControl($path)
$sidType = [System.Security.Principal.SecurityIdentifier]
[Console]::Out.WriteLine('exists=True')
[Console]::Out.WriteLine('protected=' + $read.AreAccessRulesProtected)
[Console]::Out.WriteLine('owner=' + $read.GetOwner($sidType).Value)
[Console]::Out.WriteLine('user=' + $me.Value)
foreach ($r in $read.GetAccessRules($true, $true, $sidType)) {
  [Console]::Out.WriteLine('rule=' + $r.IdentityReference.Value + '|' + $r.AccessControlType + '|' + ($r.FileSystemRights -replace ' ', '') + '|' + $r.IsInherited)
}
`;

/** Parse and judge the ACL script's read-back; the read-back decides, not the exit code. Exported for tests. */
export function aclProblems(stdout) {
  const rep = { exists: false, protected: false, owner: "", user: "", rules: [] };
  for (const raw of String(stdout).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const eq = line.indexOf("=");
    const key = eq < 0 ? line : line.slice(0, eq);
    const val = eq < 0 ? "" : line.slice(eq + 1);
    if (key === "exists") rep.exists = val === "True";
    else if (key === "protected") rep.protected = val === "True";
    else if (key === "owner") rep.owner = val;
    else if (key === "user") rep.user = val;
    else if (key === "rule") { const [sid = "", type = "", rights = ""] = val.split("|"); rep.rules.push({ sid, type, rights }); }
    else return [`unexpected line from the ACL script`];
  }
  if (!rep.exists) return ["the folder does not exist"];
  const probs = [];
  if (!rep.protected) probs.push("it inherits entries from its parent folder");
  if (!rep.user || rep.owner !== rep.user) probs.push("its owner is not the current user");
  const ok = new Set([rep.user, SYSTEM_SID, ADMINISTRATORS_SID]);
  for (const r of rep.rules) if (!ok.has(r.sid)) probs.push(`it grants ${r.sid} (${r.type} ${r.rights})`);
  if (!rep.rules.some((r) => r.sid === rep.user && r.type === "Allow" && r.rights === "FullControl")) {
    probs.push("the current user lacks full control");
  }
  return probs;
}

/** Folders this process made private on Windows and read back, by resolved path → the folder's identity. */
const PRIVATE_THIS_RUN = new Map();
/** The folder's identity, or null where the volume gives none to trust (a file id or creation time of 0). */
function dirIdentity(dir) {
  const st = lstatSync(dir, { bigint: true });
  if (st.isSymbolicLink() || !st.isDirectory() || st.ino === 0n || st.birthtimeNs === 0n) return null;
  return `${st.dev}:${st.ino}:${st.birthtimeNs}`;
}

function lstatOrNull(p) {
  try { return lstatSync(p); } catch (e) { if (e.code === "ENOENT") return null; throw e; }
}

/**
 * Rule 3: make `dir` private before anything is written into it, or refuse. POSIX: 0700, owned by this user, an
 * existing folder tightened with its old mode logged; a symlink refused. Windows: the ACL by SID (this user, SYSTEM,
 * Administrators; inheritance removed), read back. Returns { tightenedFrom } (an octal string) or {}.
 * `oncePerRun` (Windows): skip the ACL script for a folder this process already made private and read back, while it
 * is still the same folder (same volume, file id and creation time); a folder removed and made again is set again.
 * The ACL is not re-read, so a change made since by this user or an administrator goes unseen: both are outside the
 * threat model (rule 13). POSIX ignores it: its check is a stat and a chmod.
 */
export function ensurePrivateDir(dir, { platform = process.platform, runSyncFn = runSync, log = STDERR, oncePerRun = false } = {}) {
  const before = lstatOrNull(dir);
  if (before && before.isSymbolicLink()) {
    throw new SecretRefused("symlink", `refusing the secrets folder ${dir}: it is a symbolic link`);
  }
  if (before && !before.isDirectory()) throw new SecretRefused("not-regular", `refusing the secrets folder ${dir}: it is not a folder`);
  if (platform === "win32" && oncePerRun && before) {
    const known = PRIVATE_THIS_RUN.get(path.resolve(dir));
    if (known && known === dirIdentity(dir)) return {};
  }
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (platform === "win32") {
    let acted = null;
    try { acted = dirIdentity(dir); } catch { /* a folder that vanished is refused below by the script or the read-back */ }
    let res;
    try {
      res = runSyncFn(powershellPath(), ["-NoProfile", "-NonInteractive", "-Command", ACL_SCRIPT],
        `${Buffer.from(dir, "utf8").toString("base64")}\n`);
    } catch (e) {
      throw new SecretRefused("not-private", `cannot make the folder private: ${dir}: ${e.code ?? e.name}`);
    }
    if (res.code !== 0) throw new SecretRefused("not-private", `cannot make the folder private: ${dir}: powershell exited ${res.code}`);
    const probs = aclProblems(res.stdout);
    if (probs.length) throw new SecretRefused("not-private", `cannot make the folder private: ${dir}: ${probs.join("; ")}`);
    let made = null;
    try { made = dirIdentity(dir); } catch (e) {
      throw new SecretRefused("not-private", `cannot make the folder private: ${dir}: it went away (${e.code ?? e.name})`);
    }
    if (acted !== made) {
      // another folder now sits at the path (or one with no identity to trust): nothing is remembered, and a swap refuses
      PRIVATE_THIS_RUN.delete(path.resolve(dir));
      if (acted && made) throw new SecretRefused("not-private", `refusing the secrets folder ${dir}: it was replaced while being made private`);
      return {};
    }
    if (made) PRIVATE_THIS_RUN.set(path.resolve(dir), made);
    return {};
  }
  const st = lstatSync(dir);
  if (st.isSymbolicLink()) throw new SecretRefused("symlink", `refusing the secrets folder ${dir}: it is a symbolic link`);
  if (typeof process.getuid === "function" && st.uid !== process.getuid()) {
    throw new SecretRefused("not-owner", `refusing the secrets folder ${dir}: it belongs to another user`);
  }
  try { chmodSync(dir, 0o700); } catch (e) {
    throw new SecretRefused("not-private", `cannot make the folder private: ${dir}: chmod failed (${e.code})`);
  }
  const after = statSync(dir).mode;
  if ((after & 0o077) !== 0) throw new SecretRefused("not-private", `cannot make the folder private: ${dir} keeps mode ${octal(after)}`);
  if (before && (before.mode & 0o7777) !== (after & 0o7777)) {
    log.warn(`tightened ${dir} ${octal(before.mode)} -> ${octal(after)}`);
    return { tightenedFrom: octal(before.mode) };
  }
  return {};
}

function fsyncDir(dir, platform) {
  if (platform === "win32") return; // Node cannot open a folder there; NTFS journals the rename
  let fd = -1;
  try { fd = openSync(dir, "r"); fsyncSync(fd); } catch (e) {
    if (!["EISDIR", "EPERM", "EINVAL"].includes(e.code)) throw e;
  } finally { if (fd !== -1) closeSync(fd); }
}

const sleepMs = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/**
 * Rule 4: write `target` atomically as 0600 inside its private folder: a unique `wx` temp in the same folder, fsync
 * of file and folder, rename; on Windows a busy rename is retried; no temp is left on failure, and cleanup never
 * masks the original error. `opts.rename` is injectable for the temp-on-failure vector.
 */
export function writePrivateFile(target, data, opts = {}) {
  const { platform = process.platform, rename = renameSync } = opts;
  const dir = path.dirname(target);
  ensurePrivateDir(dir, opts);
  const temp = path.join(dir, `.${path.basename(target)}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`);
  let fd = -1;
  try {
    fd = openSync(temp, "wx", 0o600);
    if (platform !== "win32") fchmodSync(fd, 0o600); // a umask cannot widen it; set before the rename (L4)
    writeFileSync(fd, data);
    fsyncSync(fd);
    closeSync(fd);
    fd = -1;
    for (let i = 0; ; i++) {
      try { rename(temp, target); break; } catch (e) {
        if (platform !== "win32" || !["EPERM", "EBUSY", "EACCES"].includes(e.code) || i >= 9) throw e;
        sleepMs(25 * (i + 1)); // a virus scanner or an indexer holds the target for a moment
      }
    }
  } catch (err) {
    if (fd !== -1) { try { closeSync(fd); } catch { /* already closed */ } }
    try { unlinkSync(temp); } catch (e) {
      if (e.code !== "ENOENT") (opts.log ?? STDERR).warn(`could not remove a temp file in ${dir} (${e.code})`);
    }
    throw err;
  }
  // the value is in place: a failed folder sync is reported, never turned into "not written" (L4)
  try { fsyncDir(dir, platform); } catch (e) { (opts.log ?? STDERR).warn(`written, but the folder ${dir} was not synced (${e.code})`); }
}

/** Remove temp files a crash left in a secrets folder (older than a minute). Returns how many (L5). */
export function sweepTemps(dir, { now = Date.now(), log = STDERR } = {}) {
  let n = 0;
  let names = [];
  try { names = readdirSync(dir); } catch { return 0; }
  for (const f of names) {
    if (!/^\..+\.\d+\.[0-9a-f]{12}\.tmp$/.test(f) && !/^\..+\.lock\.\d+\.[0-9a-f]{16}(\.[0-9a-f]{8})?\.stale$/.test(f)) continue;
    const p = path.join(dir, f);
    try {
      const st = lstatSync(p);
      if (st.isFile() && now - st.mtimeMs > 60_000) { unlinkSync(p); n++; }
    } catch { /* gone meanwhile */ }
  }
  if (n) log.warn(`removed ${n} stale temp file(s) from ${dir}`);
  return n;
}

/**
 * Rule 5: the checked read. Opens without following a link and checks on the descriptor: a regular file of this user.
 * A file with group/other bits is re-tightened to 0600 and its old mode logged and returned (C6 rule 5). Returns null
 * when the file is absent; any other error is thrown, never read as "no secret".
 * Result: { data: Buffer, widenedFrom?: "0644" }.
 */
export function readPrivateFile(target, { platform = process.platform, log = STDERR } = {}) {
  if (platform === "win32") {
    const st = lstatOrNull(target);
    if (!st) return null;
    if (st.isSymbolicLink()) throw new SecretRefused("symlink", `refusing secret file ${target}: it is a symbolic link`);
    if (!st.isFile()) throw new SecretRefused("not-regular", `refusing secret file ${target}: it is not a regular file`);
    return { data: readFileSync(target) }; // the folder's ACL keeps it private there
  }
  let fd;
  try {
    fd = openSync(target, constants.O_RDONLY | constants.O_NOFOLLOW | (constants.O_NONBLOCK ?? 0)); // a FIFO never blocks (L2)
  } catch (e) {
    if (e.code === "ENOENT") return null;
    if (e.code === "ELOOP" || e.code === "EMLINK") {
      throw new SecretRefused("symlink", `refusing secret file ${target}: it is a symbolic link`);
    }
    throw e;
  }
  try {
    const st = fstatSync(fd);
    if (!st.isFile()) throw new SecretRefused("not-regular", `refusing secret file ${target}: it is not a regular file`);
    if (typeof process.getuid === "function" && st.uid !== process.getuid()) {
      throw new SecretRefused("not-owner", `refusing secret file ${target}: it belongs to another user`);
    }
    let widenedFrom;
    if ((st.mode & 0o077) !== 0) {
      widenedFrom = octal(st.mode);
      fchmodSync(fd, 0o600);
      if ((fstatSync(fd).mode & 0o077) !== 0) { // a filesystem that ignores chmod (drvfs, vfat): refuse (L3)
        throw new SecretRefused("not-private", `secret file ${target} stays readable by others after chmod 0600`);
      }
      log.warn(`secret file ${target} was readable by others (mode ${widenedFrom}); tightened to 0600`);
    }
    return { data: readFileSync(fd), ...(widenedFrom ? { widenedFrom } : {}) };
  } finally {
    closeSync(fd);
  }
}

// ---------------------------------------------------------------- the store (rules 2, 5, 6, 10, 11)

// a name never leaves the folder, never ends in "." (Windows drops it: "k." would be "k"), never a device name (L11)
const NAME = /^[a-z0-9][a-z0-9._-]{0,80}$/;
const WIN_RESERVED = /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\..*)?$/;
const APP = /^[a-z0-9][a-z0-9.-]{0,63}$/;

function checkName(name) {
  const n = String(name);
  if (!NAME.test(n) || n.endsWith(".") || WIN_RESERVED.test(n) || /\.(created|lock|dpapi)$/.test(n)) {
    throw new SecretRefused("name", `invalid secret name: it must match ${NAME.source}, not end in ".", not be a device name`);
  }
}

const DPAPI_PROTECT = `
$ErrorActionPreference = 'Stop'
$hex = [Console]::In.ReadToEnd().Trim()
if ($hex -notmatch '^([0-9a-f]{2})+$') { throw 'the input is not hex' }
Add-Type -AssemblyName System.Security | Out-Null
$n = [int]($hex.Length / 2)
$bytes = New-Object -TypeName 'byte[]' -ArgumentList $n
for ($i = 0; $i -lt $n; $i++) { $bytes[$i] = [Convert]::ToByte($hex.Substring($i * 2, 2), 16) }
$blob = [System.Security.Cryptography.ProtectedData]::Protect($bytes, $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser)
[Console]::Out.Write([Convert]::ToBase64String($blob))
`;
const DPAPI_UNPROTECT = `
$ErrorActionPreference = 'Stop'
$b64 = [Console]::In.ReadToEnd().Trim()
Add-Type -AssemblyName System.Security | Out-Null
$bytes = [System.Security.Cryptography.ProtectedData]::Unprotect([Convert]::FromBase64String($b64), $null, [System.Security.Cryptography.DataProtectionScope]::CurrentUser)
$hex = ''
for ($i = 0; $i -lt $bytes.Length; $i++) { $hex += $bytes[$i].ToString('x2') }
[Console]::Out.Write($hex)
`;
const psArgs = (script) => ["-NoProfile", "-NonInteractive", "-Command", script];

/** The keychain is there but cannot answer: locked, or a session with no desktop to ask in (SSH, a background service).
 *  macOS `security` exits 36, the low byte of errSecInteractionNotAllowed (-25308); measured on a Mac over SSH,
 *  2026-11-19. A ToolError, so a catch that handles tool failures still sees it; the message names the way out. */
export class KeyringLocked extends ToolError {
  constructor(tool, code, stderr = "", known = [], setting = '"secretBackend": "file"') {
    super(tool, code, stderr, known);
    setting = oneLine(setting);
    this.name = "KeyringLocked";
    this.reason = "keyring-locked";
    this.message = `keyring locked: ${tool} could not use the keychain from a session without a desktop (exit ${code}). ` +
      `Run it in the signed-in desktop session, or keep secrets in files instead by setting ${setting} ` +
      "(weaker: the file sits on disk, protected only by its folder).";
  }
}

const MAC_INTERACTION_NOT_ALLOWED = 36;

/** The keyring drivers. Each gets/sets hex text on stdin/stdout only; `null` from get means absent, never locked. */
function keyringDriver(app, platform, deps, files, setting) {
  const runFn = deps.run ?? run;
  if (platform === "darwin") {
    const tool = "/usr/bin/security";
    const fail = (r, known = []) => (r.code === MAC_INTERACTION_NOT_ALLOWED
      ? new KeyringLocked("security", r.code, r.stderr, known, setting || undefined)
      : new ToolError("security", r.code, r.stderr, known));
    if ((deps.which ?? which)("security", platform) === null) throw new KeyringUnavailable("security");
    return {
      name: "macos-keychain",
      async get(n) {
        const r = await runFn(tool, ["find-generic-password", "-a", n, "-s", app, "-w"]);
        if (r.code === 44) return null; // errSecItemNotFound
        if (r.code !== 0) throw fail(r);
        return fromHex(r.stdout, "the keychain item");
      },
      async set(n, v) {
        const r = await runFn(tool, ["-i"], `add-generic-password -U -a ${n} -s ${app} -w ${toHex(v)}\n`);
        // `security -i` echoes the failing command, which holds the value: remove it by value (0.7.0 review H3)
        if (r.code !== 0) throw fail(r, [toHex(v), v]);
      },
      async delete(n) {
        const r = await runFn(tool, ["delete-generic-password", "-a", n, "-s", app]);
        if (r.code !== 0 && r.code !== 44) throw fail(r);
      },
    };
  }
  if (platform === "linux" || platform === "freebsd" || platform === "openbsd") {
    const tool = (deps.which ?? which)("secret-tool", platform);
    if (tool === null) throw new KeyringUnavailable("secret-tool (libsecret-tools, with a running Secret Service)");
    return {
      name: "secret-service",
      async get(n) {
        const r = await runFn(tool, ["lookup", "service", app, "key", n]);
        // absent is exit 1 with nothing on either stream; anything on stderr (locked, D-Bus) is an error
        if (r.code === 1 && r.stdout.trim() === "" && r.stderr.trim() === "") return null;
        if (r.code !== 0 || r.stderr.trim() !== "") throw new ToolError("secret-tool", r.code, r.stderr);
        return fromHex(r.stdout, "the Secret Service item");
      },
      async set(n, v) {
        const r = await runFn(tool, ["store", `--label=AI+ ${app} ${n}`, "service", app, "key", n], toHex(v));
        if (r.code !== 0) throw new ToolError("secret-tool", r.code, r.stderr, [toHex(v), v]);
      },
      async delete(n) {
        const r = await runFn(tool, ["clear", "service", app, "key", n]);
        if (r.code !== 0) throw new ToolError("secret-tool", r.code, r.stderr);
        const back = await runFn(tool, ["lookup", "service", app, "key", n]); // clear exits 0 either way (L11)
        if (back.code === 0 && back.stdout.trim() !== "") throw new ToolError("secret-tool", back.code, "the entry is still there after clear");
      },
    };
  }
  if (platform === "win32") {
    // C6 rule 2: a DPAPI CurrentUser blob inside the file store
    const ps = powershellPath();
    if (!deps.run) { try { accessSync(ps); } catch { throw new KeyringUnavailable(`Windows PowerShell (${ps})`); } } // L11
    return {
      name: "windows-dpapi",
      async get(n) {
        const blob = files.read(`${n}.dpapi`);
        if (blob === null) return null;
        const r = await runFn(ps, psArgs(DPAPI_UNPROTECT), blob);
        if (r.code !== 0) throw new ToolError("powershell", r.code, r.stderr);
        return fromHex(r.stdout, "the DPAPI blob");
      },
      async set(n, v) {
        const r = await runFn(ps, psArgs(DPAPI_PROTECT), toHex(v));
        if (r.code !== 0) throw new ToolError("powershell", r.code, r.stderr, [toHex(v), v]);
        files.write(`${n}.dpapi`, r.stdout.trim());
      },
      async delete(n) { files.remove(`${n}.dpapi`); },
    };
  }
  throw new KeyringUnavailable(`a keyring for ${platform}`);
}

/** The home's store id: 16 hex, created once and create-only (a link fails on EEXIST), so two processes agree. */
function readOrMakeStoreId(dir, fsOpts) {
  ensurePrivateDir(dir, fsOpts);
  const target = path.join(dir, ".store-id");
  for (let i = 0; i < 3; i++) {
    const have = readPrivateFile(target, fsOpts);
    if (have) {
      const id = have.data.toString("utf8").trim();
      if (/^[0-9a-f]{16}$/.test(id)) return id;
      if (id === "" && i < 2) { const end = Date.now() + 50; while (Date.now() < end) { /* another process is filling it (P5) */ } continue; }
      throw new SecretRefused("not-regular", `the store id in ${dir} is damaged; remove .store-id only if no keyring entry is in use`);
    }
    const temp = path.join(dir, `.store-id.${process.pid}.${randomBytes(6).toString("hex")}.tmp`);
    writePrivateFile(temp, randomBytes(8).toString("hex"), fsOpts);
    try { linkSync(temp, target); } catch (e) {
      if (e.code === "EEXIST") { /* another process made it: read theirs */ } else if (["EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EXDEV"].includes(e.code)) {
        // no hard links here (exFAT, some SMB): create the final name exclusively instead (0.7.0 review N8 a)
        let fd = -1;
        try { fd = openSync(target, "wx", 0o600); writeFileSync(fd, randomBytes(8).toString("hex")); fsyncSync(fd); }
        catch (e2) { if (e2.code !== "EEXIST") throw e2; } finally { if (fd !== -1) closeSync(fd); }
      } else throw e;
    } finally { try { unlinkSync(temp); } catch { /* gone */ } }
  }
  throw new SecretRefused("not-private", `could not create the store id in ${dir}`);
}

/**
 * Rule 8: a secret from an environment variable, checked like any intake: trimmed, blank = null, a placeholder
 * refused naming the variable, never its value (0.7.0 review M6).
 */
export function fromEnv(variable, { shape = "typed", env = process.env } = {}) {
  const v = (env[variable] ?? "").trim();
  if (!v) return null;
  checkIntake(`env ${variable}`, v, shape);
  return v;
}

/**
 * Create the store for one product. `home` is the product's private folder (secrets go to `<home>/secrets/`).
 * `backend`: "keyring" (default, C6 rule 2) or "file" (the explicit, warned opt-in). `setting` is the product's own
 * name for that opt-in, quoted in the refusal. `deps` injects run / runSync / which for tests.
 */
export function createStore({ app, home, backend = "keyring", setting, scope = "home", platform = process.platform, deps = {}, log = STDERR } = {}) {
  if (!APP.test(String(app))) throw new SecretRefused("name", `invalid app name: it must match ${APP.source}`);
  if (!home || !path.isAbsolute(home)) throw new SecretRefused("name", "the store's home must be an absolute path");
  if (backend !== "keyring" && backend !== "file") throw new SecretRefused("name", 'backend must be "keyring" or "file"');
  if (scope !== "home" && scope !== "app") throw new SecretRefused("name", 'scope must be "home" or "app"');
  const dir = path.join(home, "secrets");
  const fsOpts = { platform, runSyncFn: deps.runSync ?? runSync, log };
  const widened = new Map();
  const files = {
    path: (n) => path.join(dir, n),
    read(n) {
      const r = readPrivateFile(path.join(dir, n), fsOpts);
      if (r === null) return null;
      if (r.widenedFrom) widened.set(n, r.widenedFrom);
      const v = r.data.toString("utf8").trim();
      return v.length === 0 ? null : v;
    },
    write(n, v) { writePrivateFile(path.join(dir, n), v, { ...fsOpts, rename: deps.rename }); },
    remove(n) { try { unlinkSync(path.join(dir, n)); } catch (e) { if (e.code !== "ENOENT") throw e; } },
  };
  { const st = lstatOrNull(dir); if (st && st.isDirectory() && !st.isSymbolicLink()) sweepTemps(dir, { log }); } // never through a link (N6)
  let driver = null;
  if (backend === "keyring") {
    try {
      driver = keyringDriver(app, platform, deps, files, setting);
    } catch (e) {
      if (e instanceof KeyringUnavailable && setting) throw new KeyringUnavailable(e.tool, setting);
      throw e;
    }
  } else {
    log.warn(`file secret store in use for ${app}: secrets sit in files, protected only by their folder`);
  }
  // Keyring entries are named per home by default (0.7.0 review H1/H2 across homes): a random id made once in the home's
  // private folder, so a fresh or second home never reads or overwrites another home's key. `scope: "app"` keeps one
  // entry per app (a product that has exactly one home and adopts an existing entry).
  let storeId = null;
  const entry = (n) => {
    if (!driver || driver.name === "windows-dpapi" || scope === "app") return n;
    if (storeId === null) storeId = readOrMakeStoreId(dir, fsOpts);
    return `${n}.${storeId}`;
  };
  let plainDriver = null; // the unwrapped driver: an entry under the plain name is an app-scope entry (N8 b)
  if (driver) {
    const d = driver;
    plainDriver = d;
    driver = { name: d.name, get: (n) => d.get(entry(n)), set: (n, v) => d.set(entry(n), v), delete: (n) => d.delete(entry(n)) };
  }
  const location = (n) => (driver && driver.name !== "windows-dpapi" ? `${driver.name}:${app}/${entry(n)}` : files.path(driver ? `${n}.dpapi` : n));

  const marker = (n) => path.join(dir, `${n}.created`);
  const widenedLog = path.join(dir, ".widened.jsonl");
  const handed = new Set(); // values this store handed out, stored or was offered in this process: scrub removes them
  const remember = (v) => { if (typeof v === "string" && v.length >= 4) handed.add(v); return v; };
  const noteWidened = () => { // persisted, so a doctor or status in another process sees it (0.7.0 review M3, N7)
    for (const [n, mode] of widened) {
      let fd = -1;
      try {
        ensurePrivateDir(dir, fsOpts);
        fd = openSync(widenedLog, constants.O_WRONLY | constants.O_APPEND | constants.O_CREAT | (constants.O_NOFOLLOW ?? 0), 0o600);
        writeFileSync(fd, `${JSON.stringify({ name: n, oldMode: mode, at: new Date().toISOString() })}\n`);
      } catch (e) { log.warn(`could not record a widened secret file (${e.code ?? e.name})`); }
      finally { if (fd !== -1) closeSync(fd); }
    }
    widened.clear();
  };

  /**
   * Rule 4, one writer: an exclusive lock file in the private folder holding a random token (`<pid>.<hex>`). The holder
   * refreshes it every 5 s, and only a holder whose token is still in the file removes it (0.7.0 review N1, N5).
   * Takeover: a lock unrefreshed for 30 s whose holder process is gone, or one unrefreshed for 240 s whatever its
   * holder. The heartbeat cannot fire while a synchronous tool call blocks (the Windows ACL call: up to 60 s each,
   * up to three in one getOrCreate), so a live holder is never taken over at 30 s (kit 0.11.1; the meeting block's
   * security review, 2026-11-19). The token is `<pid>.<hex>.<host>`: a lock from another machine (a network home) or
   * one carrying our own pid with a token this process does not hold (a restarted container reusing the pid) is
   * judged by the 240 s mark and by "dead" respectively. A waiter gives up 30 s after the 240 s mark.
   */
  const LOCK_DEFAULTS = { stale: 30_000, hung: 240_000, wait: 270_000 };
  const lockMs = Object.fromEntries(Object.entries(LOCK_DEFAULTS).map(([k, d]) => {
    const v = deps.lockMs?.[k];
    return [k, typeof v === "number" && Number.isFinite(v) && v > 0 ? v : d];
  }));
  const host = createHash("sha256").update(hostname()).digest("hex").slice(0, 8);
  const holderAlive = (token) => {
    const [pidPart, , hostPart] = String(token).split(".");
    if (hostPart !== undefined && hostPart !== host) return true; // another machine's: only the hung mark applies
    const pid = Number(pidPart);
    if (!Number.isSafeInteger(pid) || pid <= 0) return false;
    if (pid === process.pid) return HELD_TOKENS.has(String(token));
    try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; }
  };
  async function withLock(name, fn) {
    ensurePrivateDir(dir, fsOpts);
    const lock = path.join(dir, `.${name}.lock`);
    const token = `${process.pid}.${randomBytes(8).toString("hex")}.${host}`;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const start = Date.now();
    for (;;) {
      if (Date.now() - start > lockMs.wait) throw new SecretRefused("locked", `secret "${name}" is held by another process; try again`);
      let fd = -1;
      try {
        fd = openSync(lock, "wx", 0o600);
        writeFileSync(fd, token);
        break;
      } catch (e) {
        if (e.code !== "EEXIST") throw e;
      } finally { if (fd !== -1) closeSync(fd); }
      const st = lstatOrNull(lock);
      if (st && !st.isFile()) throw new SecretRefused("not-regular", `refusing the lock of secret "${name}": it is not a regular file`);
      const age = st ? Date.now() - st.mtimeMs : 0;
      let seen = "";
      if (st && age > lockMs.stale) { try { seen = readFileSync(lock, "utf8"); } catch { /* gone meanwhile */ } }
      if (st && age > lockMs.stale && (age > lockMs.hung || !holderAlive(seen))) {
        const aside = `${lock}.${token}.stale`;
        try {
          renameSync(lock, aside);
          const moved = readFileSync(aside, "utf8");
          if (moved !== seen) { try { linkSync(aside, lock); } catch { /* the holder re-created it */ } } // not the stale one: put it back
          unlinkSync(aside);
          if (moved === seen) log.warn(`took over a stale lock of secret "${name}"`);
        } catch { /* another waiter moved it first */ }
        continue;
      }
      await sleep(50);
    }
    HELD_TOKENS.add(token);
    const beat = setInterval(() => { try { const t = new Date(); utimesSync(lock, t, t); } catch { /* checked at release */ } }, 5_000);
    beat.unref?.();
    try { return await fn(); } finally {
      clearInterval(beat);
      HELD_TOKENS.delete(token);
      try { if (readFileSync(lock, "utf8") === token) unlinkSync(lock); } catch { /* already gone */ }
    }
  }

  async function rawGet(name) {
    if (driver) {
      const v = await driver.get(name);
      return v === null || v.trim() === "" ? null : v.trim();
    }
    const v = files.read(name);
    noteWidened();
    return v;
  }

  /**
   * Write and read back. With `createOnly`, an existing value wins and is returned (two creators never overwrite each
   * other, N1). A read-back that is absent or a cut-off of what was written restores the old value, and the restore is
   * read back too; a read-back holding another complete value is another writer's, and is left alone (N3).
   */
  async function rawSet(name, v, { createOnly = false } = {}) {
    if (!driver) {
      if (!createOnly) { files.write(name, v); return v; }
      const target = files.path(name);
      const temp = path.join(dir, `.${name}.${process.pid}.${randomBytes(6).toString("hex")}.tmp`);
      writePrivateFile(temp, v, fsOpts);
      try { linkSync(temp, target); return v; } catch (e) {
        if (e.code === "EEXIST") { // another process created it first: use theirs; a blank file is no secret (P1)
          const have = files.read(name);
          if (have !== null) return have;
          files.write(name, v);
          return v;
        }
        if (!["EPERM", "ENOTSUP", "EOPNOTSUPP", "ENOSYS", "EXDEV"].includes(e.code)) throw e;
        const have = files.read(name); // no hard links here: the lock is the guard
        if (have !== null) return have;
        files.write(name, v);
        return v;
      } finally { try { unlinkSync(temp); } catch { /* gone */ } }
    }
    const old = await driver.get(name);
    if (createOnly && old !== null && old.trim() !== "") return old.trim();
    await driver.set(name, v);
    const back = await driver.get(name);
    if (back !== null && back.trim() === v) return v;
    const cut = back === null || back.trim() === "" || v.startsWith(back.trim());
    if (!cut) throw new SecretRefused("read-back", `secret "${name}" was changed by another writer meanwhile; nothing restored`);
    let restored;
    try {
      if (old !== null) { await driver.set(name, old); restored = (await driver.get(name)) === old ? "the old value was restored" : "restoring the old value did not read back"; }
      else { await driver.delete(name); restored = (await driver.get(name)) === null ? "the entry was removed" : "removing the entry did not read back"; }
    } catch { restored = "restoring the old value failed too"; }
    throw new SecretRefused("read-back", `secret "${name}" did not read back from ${driver.name} as written (${restored})`);
  }

  const store = {
    app,
    backend: driver ? driver.name : "file",

    /**
     * The value, or null when absent. A locked keyring or an unreadable file throws. With `shape`, a value placed by
     * hand is checked like an intake (rule 6): a placeholder is refused, naming the secret (0.7.0 review M6).
     */
    async get(name, { shape } = {}) {
      checkName(name);
      const v = await rawGet(name);
      if (v !== null && shape) checkIntake(name, v, shape);
      return remember(v);
    },

    /** Check, store, read back (rule 2); a keyring value that does not read back restores the old one. */
    async set(name, value, { shape = "typed" } = {}) {
      checkName(name);
      checkIntake(name, value, shape);
      const v = remember(value.trim());
      await withLock(name, () => rawSet(name, v)); // one writer, so a restore never undoes another's value (N3)
      log.info(`stored secret "${name}" in ${store.backend} (${v.length} characters)`);
    },

    /**
     * Rule 4: a product-made secret (KEK, HMAC key) created once. Exclusive across processes (a lock file), and never
     * minted again over one that was created before: a keyring that answers "absent" for a secret this store made is
     * refused as locked or lost, never replaced (0.7.0 review H1, H2).
     */
    async getOrCreate(name, generate, { shape = "raw" } = {}) {
      checkName(name);
      return withLock(name, async () => {
        const have = await rawGet(name);
        if (have !== null) {
          // a value this home has, minted here or adopted: mark it, so a later "absent" is refused, never re-minted (N2)
          if (!lstatOrNull(marker(name))) writePrivateFile(marker(name), new Date().toISOString(), fsOpts);
          return remember(have);
        }
        if (lstatOrNull(marker(name))) {
          throw new SecretRefused("locked", `secret "${name}" was created before, but ${store.backend} returned none: ` +
            `unlock the keyring and try again. If it is really lost, delete "${name}" first, knowing what it protected is lost too.`);
        }
        if (plainDriver && scope === "home" && driver.name !== "windows-dpapi") {
          let plain = null;
          plain = await plainDriver.get(name); // an error here fails closed, never reads as "absent" (P6)
          if (plain !== null && plain.trim() !== "") {
            throw new SecretRefused("locked", `secret "${name}" exists in ${store.backend} under the app-wide name; ` +
              'open the store with scope: "app" to use it, instead of minting a new one (N8 b)');
          }
        }
        const made = String(generate()).trim();
        checkIntake(name, made, shape);
        const v = await rawSet(name, made, { createOnly: true }); // another creator's value wins, never overwritten (N1)
        if (typeof v !== "string" || v === "") throw new SecretRefused("read-back", `secret "${name}" could not be created; nothing was marked`);
        writePrivateFile(marker(name), new Date().toISOString(), fsOpts);
        log.warn(`created secret "${name}" in ${store.backend} (first use; ${v.length} characters)`); // visible by default (N8 b)
        return remember(v);
      });
    },

    /** Rule 11: remove; idempotent. Its created-marker goes too. */
    async delete(name) {
      checkName(name);
      if (driver) await driver.delete(name); else files.remove(name);
      try { unlinkSync(marker(name)); } catch (e) { if (e.code !== "ENOENT") throw e; }
      log.info(`deleted secret "${name}" from ${store.backend}`);
    },

    /**
     * Rule 6: the value is checked by the service BEFORE it replaces the working secret. `check(value)` resolves to
     * "accepted", "rejected" or "unreachable"; anything else, or a throw, counts as unreachable. Only "accepted"
     * writes, and a write whose read-back fails restores the old value. Returns the result; never the value.
     */
    async stageSwap(name, value, check, { shape = "typed" } = {}) {
      checkName(name);
      checkIntake(name, value, shape);
      remember(value.trim()); // an "unreachable" candidate is likely real: its echo in an error is scrubbed too (N4)
      let result;
      try { result = await check(value.trim()); } catch { result = "unreachable"; }
      if (result !== "accepted" && result !== "rejected") result = "unreachable";
      if (result === "accepted") await store.set(name, value, { shape });
      else log.info(`secret "${name}" not replaced: the service check was ${result}`);
      return result;
    },

    /** Rule 7: what a status, a doctor or a console shows. Never the value. */
    async describe(name) {
      checkName(name);
      const v = await rawGet(name);
      return { name, backend: store.backend, location: location(name), present: v !== null,
        ...(v !== null ? { length: v.length } : {}) };
    },

    /** Rule 7: remove every value this store handed out or stored in this process, then the family patterns. */
    scrub(text) {
      let t = String(text);
      const forms = [];
      for (const v of handed) forms.push(v, toHex(v), JSON.stringify(v).slice(1, -1), encodeURIComponent(v));
      for (const f of [...new Set(forms)].filter((x) => x.length >= 4).sort((a, b) => b.length - a.length)) {
        t = t.split(f).join("[redacted]"); // longest first, so a value's prefix never leaves its tail (N4)
      }
      return scrubSecrets(t);
    },

    /** Rule 7: let scrub cover a value that reached the product another way (a header, a token from a service). */
    remember(value) { remember(String(value ?? "").trim()); },

    /** Rule 8: an env variable checked like an intake, and remembered for scrub (N4 c). */
    fromEnv(variable, opts = {}) { return remember(fromEnv(variable, opts)); },

    /**
     * Principles 2 and 16: the warnings a status view shows. The file backend, and every widened file that was
     * re-tightened (C6 rule 5), read from the folder's record so another process sees it too.
     */
    status() {
      const warnings = [];
      if (!driver) warnings.push({ code: "file-backend", message: "secrets are kept in files, not the keyring (an explicit setting)" });
      let lines = [];
      try {
        const got = readPrivateFile(widenedLog, { ...fsOpts, log: SILENT }); // no link followed, owner checked (N7)
        lines = got ? got.data.toString("utf8").split("\n").filter(Boolean) : [];
      } catch (e) { warnings.push({ code: "widened", message: `the widened-file record is unreadable (${e.code ?? e.name})` }); }
      const seen = new Map();
      for (const l of lines) {
        try {
          const r = JSON.parse(l);
          if (typeof r.name === "string" && NAME.test(r.name) && /^[0-7]{4}$/.test(r.oldMode) && Number.isFinite(Date.parse(r.at))) seen.set(r.name, r);
        } catch { /* skip a torn line */ }
      }
      for (const r of seen.values()) {
        if (Date.now() - Date.parse(r.at) > 30 * 86_400_000) continue; // shown for 30 days after the re-tighten
        warnings.push({ code: "widened", message: `secret file "${r.name}" was mode ${r.oldMode}; tightened to 0600`, name: r.name, oldMode: r.oldMode, at: r.at });
      }
      return { contract: `${CONTRACT} v${CONTRACT_VERSION}`, backend: store.backend, folder: dir, warnings };
    },
  };
  return store;
}
