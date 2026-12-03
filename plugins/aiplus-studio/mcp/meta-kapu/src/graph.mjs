// A minimal Meta Graph API client (Graph API v21.0). `fetch` is injected so the tests run
// offline. Every error message is redacted: a token never reaches a log, a tool answer or the chat.

import { redact } from './token-store.mjs';

export const GRAPH = 'https://graph.facebook.com/v21.0/';
const LOG = '[meta-kapu:graph]';

export class MetaError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'MetaError';
    this.code = code;
  }
}

/** A client bound to one token. `get` / `post` take a path under the Graph root and plain params. */
export function graphClient(token, { fetchImpl = globalThis.fetch, base = GRAPH } = {}) {
  const call = async (method, path, params = {}, tok = token) => {
    const body = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) body.set(k, typeof v === 'string' ? v : JSON.stringify(v));
    body.set('access_token', tok);
    const url = method === 'GET' ? `${base}${path}?${body}` : `${base}${path}`;
    let res;
    try {
      res = await fetchImpl(url, method === 'GET' ? { method } : { method, body, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    } catch (err) {
      console.error(`${LOG} WARNING ${method} ${path}: network error (${err?.name ?? 'error'})`);
      throw new MetaError('A Meta nem érhető el (hálózati hiba). Ellenőrizd az internetkapcsolatot, és próbáld újra.', 'network');
    }
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = {};
    }
    if (!res.ok || json.error) {
      const e = json.error ?? {};
      console.error(`${LOG} WARNING ${method} ${path}: HTTP ${res.status}, Meta code ${e.code ?? '-'}`);
      throw new MetaError(redact(`Meta hiba: ${e.message ?? `HTTP ${res.status}`} (kód ${e.code ?? res.status})`, tok), e.code ?? res.status);
    }
    return json;
  };
  return {
    get: (path, params, tok) => call('GET', path, params, tok),
    post: (path, params, tok) => call('POST', path, params, tok),
    /** The token's own record (`debug_token`, a token may inspect itself): validity and expiry; never returns the token. */
    tokenInfo: () => call('GET', 'debug_token', { input_token: token }),
  };
}
