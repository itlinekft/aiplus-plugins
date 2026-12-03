// meta-kapu image loader for the Instagram check (meta-kapu 4.5): one Studio image, read no further than Instagram's
// size limit. Shared by the CLI and the editor's MCP server.

import { IG_KEP } from './kapu.mjs';

/** How long one image may take to arrive. */
export const KEP_IDOKORLAT_MS = 30_000;

/**
 * The image's bytes, or null when it is larger than `IG_KEP.maxBajt`. The URL is the Studio's own asset on the
 * Studio's host (`posztBemenet` allows nothing else); a redirect is refused, so the host cannot change on the way.
 */
export async function kepBetolto(url, { fetchImpl = globalThis.fetch } = {}) {
  // a stalled Studio must not hang the plan or the send (security review of 4.5, finding 2); this is before any write
  const res = await fetchImpl(url, { redirect: 'error', signal: AbortSignal.timeout(KEP_IDOKORLAT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const hossz = Number(res.headers?.get?.('content-length'));
  if (Number.isFinite(hossz) && hossz > IG_KEP.maxBajt) {
    await res.body?.cancel?.();
    return null;
  }
  const darabok = [];
  let osszes = 0;
  for await (const d of res.body) {
    osszes += d.length;
    if (osszes > IG_KEP.maxBajt) return null;
    darabok.push(d);
  }
  return Buffer.concat(darabok);
}
