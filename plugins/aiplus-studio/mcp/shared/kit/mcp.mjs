// The MCP stdio runner: newline-delimited JSON-RPC 2.0 over stdin/stdout, as the family contract
// aiplus-claude-surface v2 (rules 1, 1a, 2) fixes it. Zero dependencies, `node:` imports only, Node 16-safe syntax:
// a block with a build bundles this one file, a block that ships raw sources copies it.
//
// The kit holds no user-facing sentence. Every refusal text comes from the block's `refuse(key, detail)`; the
// JSON-RPC error messages below are the protocol's fixed strings. Nothing taken from a request (a method, a tool
// name, an argument, an exception's text) goes into a reply's error or a log event: the log gets codes and counts.

import { Buffer } from "node:buffer";
import { Console } from "node:console";
import process from "node:process";

/** The protocol versions the runner answers, newest first. Pinned to the C10 vectors by the kit's test. */
export const PROTOCOL_VERSIONS = Object.freeze(["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"]);

/** The fixed JSON-RPC errors: protocol strings, never anything from the request (principle 6). */
export const RPC = Object.freeze({
  parse: Object.freeze({ code: -32700, message: "Parse error" }),
  invalid: Object.freeze({ code: -32600, message: "Invalid Request" }),
  method: Object.freeze({ code: -32601, message: "Method not found" }),
  params: Object.freeze({ code: -32602, message: "Invalid params" }),
  internal: Object.freeze({ code: -32603, message: "Internal error" }),
});

/** A line over this many UTF-8 bytes (a trailing CR not counted) is refused with -32600, id null. */
export const MAX_LINE_BYTES = 4 * 1024 * 1024;
/** Above this many queued output bytes a slow reader is stalled even when it makes progress (0.12.1 review). */
const STALL_CAP_BYTES = 8 * 1024 * 1024;

const TOOL_NAME = /^[a-z]+_[a-z]+(_[a-z]+)*$/;
const CLASS_NAME = /^[A-Za-z0-9_]{1,40}$/;
const BRAND = Symbol.for("aiplus.kit.mcp.Refusal");
const CANCELLED = Symbol("cancelled");
// Refused as argument names at any depth, also inside an object or array argument (r1 H1).
const FORBIDDEN_ARGS = ["__proto__", "constructor", "prototype"];
// A progressToken longer than this, or a number that is not a safe integer, is ignored (r1 L4).
const MAX_PROGRESS_TOKEN = 256;
const TYPES = ["string", "integer", "number", "boolean", "array", "object", "null"];
// The schema keywords the validator enforces or that carry no constraint; any other is a checkTools problem.
const SCHEMA_TOP_KEYS = ["type", "properties", "required", "additionalProperties", "description", "title"];
const SCHEMA_PROP_KEYS = ["type", "enum", "minimum", "maximum", "description", "title", "default"];
const TOOL_KEYS = ["name", "title", "description", "annotations", "inputSchema", "serial", "handler"];
const ANNOTATION_KEYS = ["readOnlyHint", "destructiveHint", "idempotentHint", "openWorldHint"];

const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
// A safe integer only: a larger one would come back changed, which breaks the client's id match.
const isId = (v) => typeof v === "string" || (typeof v === "number" && Number.isSafeInteger(v));
const noop = () => {};

/**
 * The class name of a thrown Error, read from its prototype (never the value's own members, which the thrower may
 * have filled from a request); "Thrown" for anything that is not an Error. Never its message.
 */
function className(e) {
  let n = "";
  try {
    if (!(e instanceof Error)) return "Thrown";
    const proto = Object.getPrototypeOf(e);
    const ctor = proto && hasOwn(proto, "constructor") ? proto.constructor : null;
    n = typeof ctor === "function" && typeof ctor.name === "string" ? ctor.name : "";
  } catch (_) {
    n = "";
  }
  return CLASS_NAME.test(n) ? n : "Error";
}

/** A tool throws this (or a subclass, or another kit copy's) with the block's own catalogue sentence. */
export class Refusal extends Error {
  constructor(text) {
    super("refused");
    this.name = "Refusal";
    this.text = text;
  }
}
Object.defineProperty(Refusal.prototype, BRAND, { value: true });

function isRefusal(e) {
  try {
    return e !== null && (typeof e === "object" || typeof e === "function") && e[BRAND] === true && typeof e.text === "string";
  } catch (_) {
    return false;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// The frame layer: pure functions, also for a block with its own loop.

/**
 * One line to a frame, or null for a blank line (ignored). Validation comes first, so an invalid frame without an
 * id still gets -32600. The envelope is closed at the top level only; unknown members of `params` are accepted.
 */
export function parseFrame(line) {
  if (typeof line !== "string") return { kind: "invalid", id: null, error: RPC.invalid };
  if (!line.trim()) return null;
  if (Buffer.byteLength(line, "utf8") > MAX_LINE_BYTES) return { kind: "invalid", id: null, error: RPC.invalid };
  let msg;
  try {
    msg = JSON.parse(line);
  } catch (_) {
    return { kind: "invalid", id: null, error: RPC.parse };
  }
  if (!isObject(msg)) return { kind: "invalid", id: null, error: RPC.invalid };
  const hasId = hasOwn(msg, "id");
  const id = hasId && isId(msg.id) ? msg.id : null;
  if (hasId && id === null) return { kind: "invalid", id: null, error: RPC.invalid };
  if (msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return { kind: "invalid", id, error: RPC.invalid };
  if (msg.params !== undefined && !isObject(msg.params)) return { kind: "invalid", id, error: RPC.invalid };
  const params = msg.params === undefined ? {} : msg.params;
  return id === null
    ? { kind: "notification", method: msg.method, params }
    : { kind: "request", id, method: msg.method, params };
}

/** The initialize answer's protocol: the client's when supported, else the newest supported (never a blind echo). */
export function negotiate(asked) {
  return typeof asked === "string" && PROTOCOL_VERSIONS.indexOf(asked) !== -1 ? asked : PROTOCOL_VERSIONS[0];
}

function typeOk(type, v) {
  if (Array.isArray(type)) return type.some((t) => typeOk(t, v));
  switch (type) {
    case "string": return typeof v === "string";
    case "integer": return typeof v === "number" && Number.isSafeInteger(v);
    case "number": return typeof v === "number" && Number.isFinite(v);
    case "boolean": return typeof v === "boolean";
    case "array": return Array.isArray(v);
    case "object": return isObject(v);
    case "null": return v === null;
    default: return false;
  }
}

/** True when an object or array value holds a forbidden key at any depth. Iterative: a deep nesting cannot overflow. */
function hasForbiddenKey(value) {
  const stack = [value];
  while (stack.length) {
    const v = stack.pop();
    if (Array.isArray(v)) {
      for (const x of v) if (typeof x === "object" && x !== null) stack.push(x);
    } else if (typeof v === "object" && v !== null) {
      for (const k of Object.keys(v)) {
        if (FORBIDDEN_ARGS.indexOf(k) !== -1) return true;
        const x = v[k];
        if (typeof x === "object" && x !== null) stack.push(x);
      }
    }
  }
  return false;
}

/**
 * Why a tool's arguments are refused, as a refusal key and the schema's own field names; null when they pass. The
 * detail never holds a name or a value taken from the request. The caller has already refused a non-object. A
 * forbidden key (`__proto__`, `constructor`, `prototype`) is an unknown field at any depth; a property without a
 * `type` accepts no value (fail closed).
 */
export function validateArgs(schema, args) {
  const s = isObject(schema) ? schema : {};
  const props = isObject(s.properties) ? s.properties : {};
  const known = Object.keys(props).filter((k) => FORBIDDEN_ARGS.indexOf(k) === -1);
  const a = isObject(args) ? args : {};
  for (const k of Object.keys(a)) {
    if (FORBIDDEN_ARGS.indexOf(k) !== -1 || !hasOwn(props, k) || hasForbiddenKey(a[k])) {
      return { key: known.length ? "unknown-field" : "no-fields", fields: known };
    }
  }
  const required = Array.isArray(s.required) ? s.required : [];
  for (const r of required) {
    if (typeof r === "string" && !hasOwn(a, r)) return { key: "missing-field", fields: hasOwn(props, r) ? [r] : [] };
  }
  for (const k of known) {
    if (!hasOwn(a, k)) continue;
    const p = isObject(props[k]) ? props[k] : {};
    const v = a[k];
    if (!typeOk(p.type, v)) {
      const want = Array.isArray(p.type) ? p.type.join("|") : p.type;
      return typeof want === "string" ? { key: "wrong-type", fields: [k], want } : { key: "wrong-type", fields: [k] };
    }
    if (Array.isArray(p.enum) && !p.enum.some((e) => e === v)) return { key: "enum", fields: [k] };
    if (typeof v === "number") {
      if (typeof p.minimum === "number" && v < p.minimum) return { key: "range", fields: [k] };
      if (typeof p.maximum === "number" && v > p.maximum) return { key: "range", fields: [k] };
    }
  }
  return null;
}

/**
 * The problems of a tool list against C10 1a (names, closed input schemas the validator fully enforces) and C19 R12
 * (a title and the read-only/destructive hints on every tool). Empty when the list is fine. For the block's tests.
 * `opts.router`: calls go to `createServer`'s `callTool`, so a tool needs no handler.
 */
export function checkTools(tools, opts) {
  const router = !!(opts && opts.router);
  if (!Array.isArray(tools)) return ["tools is not an array"];
  const out = [];
  const seen = {};
  tools.forEach((t, i) => {
    const at = `tool ${i}${t && typeof t.name === "string" ? ` (${t.name})` : ""}`;
    const bad = (why) => out.push(`${at}: ${why}`);
    if (!isObject(t)) return bad("is not an object");
    for (const k of Object.keys(t)) if (TOOL_KEYS.indexOf(k) === -1) bad(`unknown member ${k}`);
    if (typeof t.name !== "string" || !TOOL_NAME.test(t.name)) bad("name is not <domain>_<verb_noun>");
    else if (hasOwn(seen, t.name)) bad("name is not unique");
    else seen[t.name] = true;
    if (typeof t.title !== "string" || !t.title.trim()) bad("has no title");
    if (typeof t.description !== "string" || !t.description.trim()) bad("has no description");
    if (!isObject(t.annotations)) bad("has no annotations");
    else {
      for (const k of Object.keys(t.annotations)) if (ANNOTATION_KEYS.indexOf(k) === -1) bad(`unknown annotation ${k}`);
      if (typeof t.annotations.readOnlyHint !== "boolean") bad("annotations.readOnlyHint is not a boolean");
      if (typeof t.annotations.destructiveHint !== "boolean") bad("annotations.destructiveHint is not a boolean");
      for (const k of ["idempotentHint", "openWorldHint"]) {
        if (hasOwn(t.annotations, k) && typeof t.annotations[k] !== "boolean") bad(`annotations.${k} is not a boolean`);
      }
      if (t.annotations.readOnlyHint === true && t.annotations.destructiveHint === true) bad("is both read-only and destructive");
    }
    if (hasOwn(t, "serial") && typeof t.serial !== "boolean") bad("serial is not a boolean");
    if (!router && typeof t.handler !== "function") bad("has no handler");
    if (router && t.handler !== undefined && typeof t.handler !== "function") bad("handler is not a function");
    const s = t.inputSchema;
    if (!isObject(s)) return bad("has no inputSchema");
    for (const k of Object.keys(s)) if (SCHEMA_TOP_KEYS.indexOf(k) === -1) bad(`inputSchema keyword ${k} is not enforced`);
    if (s.type !== "object") bad("inputSchema.type is not object");
    if (s.additionalProperties !== false) bad("inputSchema.additionalProperties is not false");
    const props = hasOwn(s, "properties") ? s.properties : {};
    if (!isObject(props)) return bad("inputSchema.properties is not an object");
    for (const name of Object.keys(props)) {
      const p = props[name];
      const pat = `inputSchema.properties.${name}`;
      if (FORBIDDEN_ARGS.indexOf(name) !== -1) bad(`${pat} is a reserved name`);
      if (!isObject(p)) { bad(`${pat} is not an object`); continue; }
      for (const k of Object.keys(p)) if (SCHEMA_PROP_KEYS.indexOf(k) === -1) bad(`${pat} keyword ${k} is not enforced`);
      const types = Array.isArray(p.type) ? p.type : [p.type];
      if (!types.length || types.some((x) => TYPES.indexOf(x) === -1)) bad(`${pat}.type is missing or unknown`);
      if (hasOwn(p, "enum") && (!Array.isArray(p.enum) || !p.enum.length)) bad(`${pat}.enum is not a non-empty array`);
      for (const k of ["minimum", "maximum"]) {
        if (!hasOwn(p, k)) continue;
        if (typeof p[k] !== "number" || !Number.isFinite(p[k])) bad(`${pat}.${k} is not a number`);
        if (!types.some((x) => x === "number" || x === "integer")) bad(`${pat}.${k} on a non-numeric type`);
      }
    }
    if (hasOwn(s, "required")) {
      if (!Array.isArray(s.required)) bad("inputSchema.required is not an array");
      else for (const r of s.required) if (typeof r !== "string" || !hasOwn(props, r)) bad("inputSchema.required names a field it does not define");
    }
  });
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The line splitter: raw bytes in, one decoded line per LF out.

/**
 * Newline-delimited framing over raw bytes. A chunk is a Buffer, a Uint8Array or a string; `null` is the end of the
 * input. Bytes are buffered and decoded once per complete line, so a multi-byte character split across chunks
 * survives. LF ends a line; a trailing CR is removed and not counted (also when CR and LF come in different chunks);
 * a lone CR or U+2028 inside a line does not split it. A line over `max` bytes is reported once through
 * `onOversize`, as soon as it is known, and its bytes are discarded as they arrive. A partial line at the end is
 * served; an oversized one is dropped with no second report. `held()` says how many bytes are buffered (tests).
 */
export function lineSplitter(onLine, onOversize, max) {
  const cap = typeof max === "number" && max > 0 ? max : MAX_LINE_BYTES;
  let parts = [];
  let size = 0;
  let skipping = false;
  const emit = (buf) => {
    let end = buf.length;
    if (end && buf[end - 1] === 0x0d) end--;
    if (end) onLine(buf.toString("utf8", 0, end));
  };
  const push = (chunk) => {
    if (chunk === null || chunk === undefined) {
      if (!skipping && parts.length) emit(parts.length === 1 ? parts[0] : Buffer.concat(parts));
      parts = []; size = 0; skipping = false;
      return;
    }
    const buf = typeof chunk === "string" ? Buffer.from(chunk, "utf8") : Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    let start = 0;
    let nl = buf.indexOf(0x0a, start);
    while (nl !== -1) {
      const piece = buf.subarray(start, nl);
      if (skipping) skipping = false;
      else {
        const line = parts.length ? Buffer.concat(parts.concat([piece])) : piece;
        const len = line.length && line[line.length - 1] === 0x0d ? line.length - 1 : line.length;
        if (len > cap) onOversize();
        else emit(line);
      }
      parts = []; size = 0;
      start = nl + 1;
      nl = buf.indexOf(0x0a, start);
    }
    const rest = buf.subarray(start);
    if (!rest.length || skipping) return;
    // A trailing CR may be the first half of a CRLF: held, but not counted until the LF decides.
    if (size + rest.length - (rest[rest.length - 1] === 0x0d ? 1 : 0) > cap) {
      parts = []; size = 0; skipping = true;
      onOversize();
      return;
    }
    parts.push(Buffer.from(rest)); // a copy: the caller may reuse its chunk
    size += rest.length;
  };
  push.held = () => size;
  return push;
}

// ---------------------------------------------------------------------------------------------------------------
// stdout guard

let guarded = false;
let stdoutWrite = null; // the real process.stdout.write, bound, once serve() has claimed stdout

/** Sends console.log/info/debug/dir/table to stderr, so nothing but protocol lines reaches stdout (C10 1a). */
export function guardStdout() {
  if (guarded) return;
  guarded = true;
  const err = new Console({ stdout: process.stderr, stderr: process.stderr });
  for (const m of ["log", "info", "debug", "dir", "table", "dirxml"]) {
    if (typeof err[m] === "function") console[m] = err[m].bind(err);
  }
}

/**
 * Takes stdout for the protocol (r1 M3): keeps the real `process.stdout.write`, bound, for the kit's writer, and
 * points `process.stdout.write` at stderr for everyone else, so a dependency writing to stdout directly cannot inject
 * a frame. Lasts for the life of the process. Returns the private writer.
 */
function claimStdout() {
  guardStdout();
  if (stdoutWrite) return stdoutWrite;
  const out = process.stdout;
  const err = process.stderr;
  stdoutWrite = out.write.bind(out);
  out.write = function write(chunk, encoding, cb) {
    return err.write(chunk, encoding, cb);
  };
  return stdoutWrite;
}

// ---------------------------------------------------------------------------------------------------------------
// The server

const LS = String.fromCharCode(0x2028);
const LINE_SEPARATORS = new RegExp(`[${LS}${String.fromCharCode(0x2029)}]`, "g");

function line(obj) {
  // U+2028/U+2029 are valid raw inside a JSON string but split a line for a reader that uses readline: escape them.
  return JSON.stringify(obj).replace(LINE_SEPARATORS, (c) => (c === LS ? "\\u2028" : "\\u2029"));
}
const errorLine = (id, err) => line({ jsonrpc: "2.0", id, error: { code: err.code, message: err.message } });
const resultLine = (id, result) => line({ jsonrpc: "2.0", id, result });

/** A handler's answer as the closed result shape, or null when it has another shape. */
function shapeResult(out) {
  if (typeof out === "string") return { content: [{ type: "text", text: out }] };
  if (!isObject(out) || !Array.isArray(out.content)) return null;
  const content = [];
  for (const c of out.content) {
    if (!isObject(c) || c.type !== "text" || typeof c.text !== "string") return null;
    content.push({ type: "text", text: c.text });
  }
  const r = { content };
  if (out.structuredContent !== undefined) {
    if (!isObject(out.structuredContent)) return null;
    r.structuredContent = out.structuredContent;
  }
  if (out.isError !== undefined && typeof out.isError !== "boolean") return null;
  if (out.isError === true) r.isError = true;
  return r;
}

function annotationsOf(a) {
  const out = {};
  if (isObject(a)) for (const k of ANNOTATION_KEYS) if (typeof a[k] === "boolean") out[k] = a[k];
  return out;
}

/** The MCP server. See index.d.ts for the options; the kit never exits the process. */
export function createServer(opts) {
  if (!isObject(opts)) throw new TypeError("createServer: options object required");
  if (typeof opts.name !== "string" || !opts.name) throw new TypeError("createServer: name required");
  if (typeof opts.version !== "string" || !opts.version) throw new TypeError("createServer: version required");
  if (!Number.isSafeInteger(opts.contractVersion)) throw new TypeError("createServer: contractVersion must be an integer");
  for (const f of ["instructions", "tools", "refuse"]) {
    if (typeof opts[f] !== "function") throw new TypeError(`createServer: ${f} must be a function`);
  }
  if (opts.callTool !== undefined && typeof opts.callTool !== "function") throw new TypeError("createServer: callTool must be a function");
  const maxInflight = Number.isSafeInteger(opts.maxInflight) && opts.maxInflight > 0 ? opts.maxInflight : 16;
  const drainMs = typeof opts.drainMs === "number" && opts.drainMs >= 0 ? opts.drainMs : 30000;
  const capabilities = isObject(opts.capabilities) ? opts.capabilities : { tools: { listChanged: false } };

  const log = (ev) => {
    if (typeof opts.log !== "function") return;
    try {
      opts.log(ev);
    } catch (_) {
      // the log never breaks the product (principle 8)
    }
  };
  const ev = (code, tool, ms, n) => {
    const e = { code };
    if (tool !== undefined) e.tool = tool;
    if (ms !== undefined) e.ms = ms;
    if (n !== undefined) e.n = n;
    return e;
  };

  /** The block's sentence for a refusal key; the internal sentence when that fails; the RPC message last. */
  const refuseText = (key, detail) => {
    try {
      const t = opts.refuse(key, detail);
      if (typeof t === "string") return t;
    } catch (_) {
      // falls through to the fixed fallback below
    }
    log(ev("refuse-failed"));
    if (key !== "internal") return refuseText("internal", { fields: [] });
    return RPC.internal.message;
  };
  const toolError = (id, text) => resultLine(id, { content: [{ type: "text", text }], isError: true });

  let serverWrite = null; // the serving output's writer, set by serve()

  let backedUp = false; // the served output is full: advisory progress is dropped (0.12.1 review)
  const running = new Map(); // JSON id -> Set of jobs
  const serialTails = new Map(); // tool name -> the tail of its queue
  let inflight = 0;
  let unsettled = 0; // cancelled calls whose slot was freed while their handler still runs (r1 L1)

  const listTools = () => {
    const tools = opts.tools();
    if (!Array.isArray(tools)) throw new TypeError("tools() did not return an array");
    return tools;
  };

  function cancel(params) {
    const target = isObject(params) ? params.requestId : undefined;
    if (!isId(target)) return;
    const jobs = running.get(JSON.stringify(target));
    if (!jobs) return;
    let n = 0;
    for (const job of jobs) {
      if (job.cancelled) continue;
      job.cancelled = true;
      n++;
      try {
        job.controller.abort();
      } catch (_) {
        // an abort listener of the block threw; the call is cancelled all the same
      }
      job.onCancel(CANCELLED);
      // A non-serial call frees its slot at once, so hung cancelled calls cannot starve the server; a serial one
      // keeps it until its handler settles (one writer).
      if (!job.serial && job.release()) unsettled++;
    }
    jobs.clear();
    running.delete(JSON.stringify(target));
    if (n) {
      log(ev("cancelled", undefined, undefined, n));
      // Only calls still running a second after the cancel are stuck (r2 N3).
      if (unsettled) {
        const t = setTimeout(() => { if (unsettled) log(ev("cancelled-unsettled", undefined, undefined, unsettled)); }, 1000);
        if (t && typeof t.unref === "function") t.unref();
      }
    }
  }

  async function invoke(tool, args, ctx, id, t0) {
    let out;
    try {
      out = await (opts.callTool ? opts.callTool(tool.name, args, ctx) : tool.handler(args, ctx));
    } catch (e) {
      if (isRefusal(e)) {
        log(ev("tool-refusal", tool.name, Date.now() - t0));
        return toolError(id, e.text);
      }
      log(ev(`tool-failed:${className(e)}`, tool.name, Date.now() - t0));
      return toolError(id, refuseText("internal", { fields: [] }));
    }
    const result = shapeResult(out);
    if (!result) {
      log(ev("tool-bad-result", tool.name, Date.now() - t0));
      return toolError(id, refuseText("internal", { fields: [] }));
    }
    const text = resultLine(id, result); // a result that cannot be serialised is a frame fault (-32603)
    log(ev("tool-ok", tool.name, Date.now() - t0));
    return text;
  }

  async function callTool(id, params, write) {
    const tools = listTools();
    const name = params.name;
    const tool = typeof name === "string" ? tools.find((t) => isObject(t) && t.name === name) : undefined;
    if (!tool) {
      log(ev("tool-unknown"));
      return errorLine(id, RPC.params);
    }
    // tools() is re-read per call: a definition the validator cannot fully enforce is refused, never run (r1 M1).
    const problems = checkTools([tool], { router: !!opts.callTool });
    if (problems.length) {
      log(ev("tool-invalid", tool.name, undefined, problems.length));
      return toolError(id, refuseText("internal", { fields: [] }));
    }
    // Absent means no arguments; present, it must be an object (null and arrays are -32602 too).
    const args = hasOwn(params, "arguments") ? params.arguments : {};
    if (!isObject(args)) {
      log(ev("tool-args-not-object", tool.name));
      return errorLine(id, RPC.params);
    }
    const bad = validateArgs(tool.inputSchema, args);
    if (bad) {
      log(ev(`tool-args:${bad.key}`, tool.name));
      const detail = bad.want === undefined ? { fields: bad.fields } : { fields: bad.fields, want: bad.want };
      return toolError(id, refuseText(bad.key, detail));
    }
    // Cancelled handlers still running count too (r2 N1): freeing the slot on cancel must not let hung handlers pile up.
    if (inflight >= maxInflight || unsettled >= maxInflight) {
      log(ev("tool-busy", tool.name, undefined, inflight + unsettled));
      return toolError(id, refuseText("busy", { fields: [] }));
    }

    const key = JSON.stringify(id);
    const controller = new AbortController();
    const job = { cancelled: false, settled: false, serial: tool.serial === true, released: false, controller, onCancel: noop };
    // Frees the inflight slot once; true when this call freed it.
    job.release = () => {
      if (job.released) return false;
      job.released = true;
      inflight--;
      return true;
    };
    const cancelled = new Promise((res) => { job.onCancel = res; });
    let jobs = running.get(key);
    if (!jobs) { jobs = new Set(); running.set(key, jobs); }
    jobs.add(job);
    inflight++;

    const meta = isObject(params._meta) ? params._meta : {};
    const token = meta.progressToken;
    const hasToken = (typeof token === "string" && token.length <= MAX_PROGRESS_TOKEN) || (typeof token === "number" && Number.isSafeInteger(token));
    const ctx = {
      id,
      signal: controller.signal,
      progress(n, total) {
        if (!hasToken || job.settled || job.cancelled || typeof n !== "number" || !Number.isFinite(n)) return;
        const p = { progressToken: token, progress: n };
        if (typeof total === "number" && Number.isFinite(total)) p.total = total;
        if (backedUp && (!write || write === serverWrite)) return; // advisory: never queued onto a full output (0.12.1 review)
        const out = write || serverWrite;
        if (out) out(line({ jsonrpc: "2.0", method: "notifications/progress", params: p }));
      },
    };

    const t0 = Date.now();
    const run = () => (job.cancelled ? Promise.resolve(CANCELLED) : invoke(tool, args, ctx, id, t0));
    let exec;
    if (tool.serial === true) {
      // One at a time per tool: the slot is held until the handler settles, even after a cancel (one writer).
      const prev = serialTails.get(tool.name) || Promise.resolve();
      exec = prev.then(run);
      const tail = exec.then(noop, noop);
      serialTails.set(tool.name, tail);
      tail.then(() => { if (serialTails.get(tool.name) === tail) serialTails.delete(tool.name); });
    } else {
      exec = run();
    }
    exec.then(noop, noop).then(() => {
      job.settled = true;
      if (!job.release()) {
        if (job.cancelled && !job.serial) unsettled--;
      }
      const set = running.get(key);
      if (set) {
        set.delete(job);
        if (!set.size && running.get(key) === set) running.delete(key);
      }
    });
    const outcome = await Promise.race([exec, cancelled]);
    if (outcome === CANCELLED || job.cancelled) {
      log(ev("tool-cancelled", tool.name, Date.now() - t0));
      return null;
    }
    return outcome;
  }

  async function request(f, write) {
    switch (f.method) {
      case "initialize": {
        const instructions = opts.instructions();
        if (typeof instructions !== "string") throw new TypeError("instructions() did not return a string");
        log(ev("initialize"));
        return resultLine(f.id, {
          protocolVersion: negotiate(f.params.protocolVersion),
          capabilities,
          serverInfo: { name: opts.name, version: opts.version, contractVersion: opts.contractVersion },
          instructions,
        });
      }
      case "ping":
        return resultLine(f.id, {});
      case "tools/list": {
        // The wire body is a closed list of fields (C10 v2); title and annotations ride on every tool (C19 R12).
        const tools = listTools().map((t) => ({
          name: t.name,
          title: t.title,
          description: t.description,
          annotations: annotationsOf(t.annotations),
          inputSchema: t.inputSchema,
        }));
        log(ev("tools-list", undefined, undefined, tools.length));
        return resultLine(f.id, { tools });
      }
      case "tools/call":
        return callTool(f.id, f.params, write);
      default:
        log(ev("method-unknown"));
        return errorLine(f.id, RPC.method);
    }
  }

  /** One line in, the reply line out; null when there is none (a notification, a blank line, a cancelled call). */
  async function handleLine(text, hctx) {
    const write = hctx && typeof hctx.write === "function" ? hctx.write : null;
    let f;
    try {
      f = parseFrame(text);
    } catch (e) {
      log(ev(`frame-fault:${className(e)}`));
      return errorLine(null, RPC.invalid);
    }
    if (f === null) return null;
    if (f.kind === "invalid") {
      log(ev("frame-invalid", undefined, undefined, f.error.code));
      return errorLine(f.id, f.error);
    }
    if (f.kind === "notification") {
      // A valid frame without an id gets no reply, whatever the method.
      if (f.method === "notifications/cancelled") cancel(f.params);
      return null;
    }
    try {
      return await request(f, write);
    } catch (e) {
      // A fault, instructions() or tools() throwing included: -32603, and the server lives on.
      log(ev(`frame-fault:${className(e)}`));
      return errorLine(f.id, RPC.internal);
    }
  }

  function notify(method, params) {
    if (typeof method !== "string" || !serverWrite) return;
    const msg = { jsonrpc: "2.0", method };
    if (params !== undefined) msg.params = params;
    let text;
    try {
      text = line(msg);
    } catch (e) {
      log(ev(`notify-fault:${className(e)}`));
      return;
    }
    serverWrite(text);
  }

  function serve(io) {
    const input = (io && io.input) || process.stdin;
    const output = (io && io.output) || process.stdout;
    // The kit's own writes to process.stdout go through the private writer; every other write there goes to stderr.
    const rawWrite = output === process.stdout ? claimStdout() : (chunk, encoding, cb) => output.write(chunk, encoding, cb);
    let writable = true;
    let waitingDrain = false;
    let finished = false;
    let ending = false;
    let resolveClosed = noop;
    const closed = new Promise((res) => { resolveClosed = res; });
    const pending = new Set();

    try {
      const problems = checkTools(listTools(), { router: !!opts.callTool });
      if (problems.length) log(ev("tools-invalid", undefined, undefined, problems.length));
    } catch (e) {
      log(ev(`tools-fault:${className(e)}`));
    }

    // Backpressure (r1 L3): while the output's buffer is full, the input is paused; the drain resumes it.
    let drainTimer = null;
    let completedWrites = 0; // progress for the stall rule: writes the reader has taken
    const onDrain = () => {
      if (drainTimer) { clearTimeout(drainTimer); drainTimer = null; }
      output.removeListener("drain", onDrain);
      waitingDrain = false;
      backedUp = false;
      if (!finished && !ending && typeof input.resume === "function") input.resume();
    };
    // A stalled client gets nothing more: no write is queued after the stall, so nothing grows until finish (0.12.1
    // review r2: a block's notify() flood otherwise grew the buffer for about 2·drainMs).
    let stalled = false;
    const stall = () => {
      if (stalled) return;
      stalled = true;
      if (drainTimer) { clearTimeout(drainTimer); drainTimer = null; }
      output.removeListener("drain", onDrain);
      waitingDrain = false;
      writable = false;
      log(ev("output-stalled", undefined, undefined, typeof output.writableLength === "number" ? output.writableLength : 0));
      onEnd();
    };
    const write = (text) => {
      if (!writable || finished) return;
      if (typeof output.writableLength === "number" && output.writableLength >= STALL_CAP_BYTES) return stall();
      let ok = true;
      try {
        ok = rawWrite(`${text}\n`, undefined, () => { completedWrites++; });
      } catch (e) {
        writable = false;
        log(ev(`output-error:${className(e)}`));
        return;
      }
      if (ok === false && !waitingDrain && typeof input.pause === "function") {
        waitingDrain = true;
        input.pause();
        backedUp = true;
        output.once("drain", onDrain);
        // A client that does not read for drainMs is stalled: stop serving instead of reading more (r2 N2; r3: resuming
        // here would let the output buffer grow without bound). A real drain before then resumes as usual.
        // A stall is no progress for drainMs (kit 0.12.1): a slow reader that keeps draining is given more time.
        const arm = (seen) => {
          drainTimer = setTimeout(() => {
            drainTimer = null;
            const now = typeof output.writableLength === "number" ? output.writableLength : 0;
            const full = output.writableNeedDrain === true || now >= (output.writableHighWaterMark || 1);
            if (!full) return onDrain();
            if (completedWrites > seen && now < STALL_CAP_BYTES) return arm(completedWrites);
            stall();
          }, drainMs);
          if (typeof drainTimer.unref === "function") drainTimer.unref();
        };
        arm(completedWrites);
      }
    };
    serverWrite = write;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (serverWrite === write) serverWrite = null;
      input.removeListener("data", onData);
      output.removeListener("drain", onDrain);
      if (drainTimer) { clearTimeout(drainTimer); drainTimer = null; }
      backedUp = false;
      log(ev("closed", undefined, undefined, pending.size));
      resolveClosed();
    };

    const split = lineSplitter((text) => {
      const p = handleLine(text, { write }).then((r) => { if (r !== null) write(r); }, noop);
      pending.add(p);
      p.then(() => pending.delete(p));
    }, () => {
      log(ev("line-oversize"));
      write(errorLine(null, RPC.invalid));
    });

    function onData(chunk) {
      if (!ending) split(chunk);
    }

    function onEnd() {
      if (ending) return;
      ending = true;
      const deadline = Date.now() + drainMs;
      split(null);
      let timer = null;
      const wait = Promise.all(Array.from(pending)).then(noop, noop);
      const capped = new Promise((res) => {
        timer = setTimeout(() => {
          log(ev("drain-timeout", undefined, undefined, pending.size));
          res();
        }, drainMs);
      });
      Promise.race([wait, capped]).then(() => {
        if (timer) clearTimeout(timer);
        if (!writable || output.destroyed || output.writableEnded) return finish();
        // The final flush shares the drainMs budget (r1 L2): a client that never reads cannot hold closed.
        const flushTimer = setTimeout(() => {
          log(ev("flush-timeout"));
          finish();
        }, Math.max(0, deadline - Date.now()));
        const flushed = () => {
          clearTimeout(flushTimer);
          finish();
        };
        try {
          rawWrite("", undefined, flushed); // the callback runs once everything before it is flushed
        } catch (_) {
          flushed();
        }
      });
    }

    output.on("error", (e) => {
      // The client went away (EPIPE): the end of the session, not a crash.
      if (writable) log(ev(`output-error:${typeof e === "object" && e && typeof e.code === "string" && /^[A-Z0-9_]{1,32}$/.test(e.code) ? e.code : className(e)}`));
      writable = false;
      finish();
    });
    input.on("data", onData);
    input.on("end", onEnd);
    input.on("close", onEnd);
    input.on("error", (e) => {
      log(ev(`input-error:${className(e)}`));
      onEnd();
    });
    return { closed };
  }

  return { handleLine, serve, notify };
}
