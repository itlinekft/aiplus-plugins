// The confirmation window of a local helper (shared-studio-plugin design D5, the meta_setup pattern of patch 0047).
//
// A tool call can only PROPOSE a site or ask for a key: the record and the secret are written by a terminal window on
// the person's own machine, where the person reads what is proposed and answers. Every argv item is of a closed form
// (checked here again), so no shell metacharacter can reach the command line. When an install path holds one, no
// window is opened and the helper returns the command line for the person to run (fail closed).

import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

import { readSecretInput } from "./kit/secrets.mjs";

/** The only characters an argv item may carry: an action word, a site id, a key, an https origin, a Page id. */
export const SAFE_ARG = /^[A-Za-z0-9:/._-]{1,300}$/;

/**
 * The command that opens a terminal window running `node <script> <args…>`; `line` is the form the person types.
 * `closes` (Windows): the window ends with the script instead of staying at a prompt, and the script gets `--window`,
 * so it holds its last lines on screen itself. macOS Terminal and Linux keep their window as before.
 */
export function windowCommand({ platform = process.platform, node = process.execPath, script, args = [], title = "aiplus-studio", closes = false }) {
  for (const a of args) if (typeof a !== "string" || !SAFE_ARG.test(a)) throw new Error("argv item of an unknown form");
  const line = [`"${node}"`, `"${script}"`, ...args].join(" ");
  if (platform === "win32") {
    // the outer cmd.exe sees the paths outside quotes, so a metacharacter in a path would start a second command
    if (/[&|<>^%!"]/.test(`${node}${script}`)) return { file: null, args: [], verbatim: true, line };
    const inner = closes ? `/c "${line} --window"` : `/k "${line}"`;
    return { file: "cmd.exe", args: ["/d", "/s", "/c", `"start "${title}" cmd.exe /d /s ${inner}"`], verbatim: true, line };
  }
  if (/['"$`\\]/.test(`${node}${script}`)) return { file: null, args: [], verbatim: false, line };
  if (platform === "darwin") {
    const s = line.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return { file: "osascript", args: ["-e", `tell application "Terminal" to do script "${s}"`, "-e", 'tell application "Terminal" to activate'], verbatim: false, line };
  }
  return { file: "x-terminal-emulator", args: ["-e", `sh -c '${line}; exec sh'`], verbatim: false, line };
}

/** Opens the window; resolves true once the terminal process started, false when it could not. Logs codes only. */
export function openWindow(cmd, { spawnFn = spawn, log = console.error, tag = "[aiplus-studio]" } = {}) {
  if (!cmd.file) {
    log(`${tag} WARNING the confirmation window was not opened: the install path holds a shell metacharacter`);
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    let child;
    try {
      child = spawnFn(cmd.file, cmd.args, { detached: true, stdio: "ignore", windowsHide: false, windowsVerbatimArguments: cmd.verbatim });
    } catch (err) {
      log(`${tag} WARNING the confirmation window did not open (${err?.code ?? err?.name ?? "error"})`);
      resolve(false);
      return;
    }
    child.once("error", (err) => {
      log(`${tag} WARNING the confirmation window did not open (${err?.code ?? err?.name ?? "error"})`);
      resolve(false);
    });
    child.once("spawn", () => {
      child.unref();
      resolve(true);
    });
  });
}

/**
 * A visible answer typed by the person in this window. Never read from a pipe: a session that runs the script with
 * its stdin piped gets "" and nothing is confirmed.
 */
export async function askVisible(question, { input = process.stdin, output = process.stdout } = {}) {
  if (!input.isTTY) return "";
  const rl = createInterface({ input, output, terminal: true });
  // a window closed or Ctrl+C at the prompt is an empty answer, never a promise that stays open
  const v = await new Promise((r) => {
    rl.once("close", () => r(""));
    rl.question(question, (a) => r(a));
  });
  rl.close();
  return String(v).trim();
}

/** A hidden answer (a key or a token) typed in this window; "" from a pipe, so a session cannot feed one in. */
export async function askHidden(prompt, { input = process.stdin, output = process.stdout } = {}) {
  if (!input.isTTY) return "";
  return readSecretInput({ prompt, input, output });
}
