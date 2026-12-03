// meta-kapu core: status, plan and send of one approved Studio post with the client's own token
// (openspec change meta-kapu, design D3–D4).
//
// Every refusal is a fixed Hungarian sentence that names the way out and never echoes the request (principle 6).

import { createHash } from 'node:crypto';

const LOG = '[meta-kapu]';

/** The permissions the client's system-user token needs (docs/plans/2026-11-10-social-client-own-meta.md §3). */
export const SZUKSEGES_ENGEDELYEK = Object.freeze([
  'pages_manage_posts',
  'pages_read_engagement',
  'pages_show_list',
  'instagram_basic',
  'instagram_content_publish',
  'business_management',
]);

export const HIBA = Object.freeze({
  nemJovahagyott: 'Ez a poszt még nincs jóváhagyva. Hagyd jóvá a Studio Közösségi lapján, és utána küldhető ki.',
  platform: 'Ezt a platformot a kapu még nem küldi ki. A YouTube és a LinkedIn posztot töltsd fel kézzel a Studio másolás és letöltés gombjaival.',
  igKep: 'Instagramra csak képes poszt mehet ki. Tegyél képet a posztra a Studióban, és utána küldhető ki.',
  nincsOldal: 'A token egyetlen Facebook-oldalt sem ér el. Rendeld hozzá az oldalt a rendszerfelhasználóhoz a Meta Business beállításaiban, és futtasd újra: meta-kapu allapot.',
  tobbOldal: 'A token több Facebook-oldalt is elér. Válaszd ki, melyikre menjen: meta-kapu beallit --oldal <oldal-azonosító>.',
  nincsIg: 'Az oldalhoz nincs Instagram-fiók kötve. Kösd össze őket a Meta Business beállításaiban, és futtasd újra: meta-kapu allapot.',
  elavultTerv: 'A terv azóta megváltozott vagy nem ehhez a poszthoz tartozik. Kérj új tervet, és arra mondj igent.',
  kepUrl: 'A poszt képének nincs nyilvános címe. Ellenőrizd, hogy a kép fel van-e töltve a Studióba, és kérj új tervet.',
  rosszPoszt: 'A poszt azonosítója vagy képe nem a Studióé. Kérd le újra a posztot a Studióból (get_social_post), és kérj új tervet.',
  tulSokKep: 'Egy posztban legfeljebb tíz kép mehet ki. Vegyél le képet a Studióban, és kérj új tervet.',
  folyamatban:
    'Ennek a posztnak a kiküldése már elindult, de nem tudni, kiment-e. Nézd meg a Facebook-oldalon vagy az Instagramon. Ha nem ment ki, a szerkesztő a gépén futtassa: meta-kapu naplo-torles <poszt-azonosító>, és utána kérj új tervet.',
  fbTulMessze: 'A poszt tervezett ideje több mint harminc nap múlva van, a Facebook ennyire előre nem időzít. Küldd ki közelebb a tervezett időhöz.',
  igIdozites: 'Az Instagram-poszt tervezett ideje még nem jött el, és az Instagram nem időzít előre. Küldd ki a tervezett időben.',
  rosszAlt: 'A képek alt szövege hibás alakú. Kérd le újra a posztot a Studióból (get_social_post), és kérj új tervet.',
  igJpeg: 'Instagramra csak JPEG kép mehet ki ezen az úton. Rajzoltasd meg a képet a Studióval, vagy tölts fel JPEG-et, és kérj új tervet.',
  igMeret: 'Az Instagram legfeljebb nyolc megabájtos képet fogad el, és ez a kép nagyobb. Tölts fel kisebb képet a Studióba, vagy rajzoltasd meg ott, és kérj új tervet.',
  igArany: 'Az Instagram csak 4:5 és 1,91:1 közötti arányú képet fogad el, és ez a kép kívül esik rajta. Vágd 4:5 vagy 1:1 arányra, töltsd fel újra a Studióba, és kérj új tervet.',
  kepOlvas: 'A poszt képét nem tudtam letölteni vagy nem JPEG. Nézd meg a Studióban, hogy a kép megjelenik-e, és kérj új tervet.',
  nincsFeladat: 'A rendszerfelhasználó nem tehet ki tartalmat erre az oldalra. A Meta Business beállításaiban add meg neki az oldalon a tartalomkészítés jogát, és futtasd újra: meta-kapu allapot.',
  hianyzoEngedely: 'A tokenből hiányzik egy kiküldéshez szükséges engedély. Készíts új tokent a Meta Business beállításaiban a hiányzó engedéllyel, és mentsd el: meta-kapu beallit.',
  ervenytelenToken: 'A token lejárt vagy visszavonták. Készíts újat a Meta Business beállításaiban, és mentsd el: meta-kapu beallit.',
});

/** Warnings: shown with the plan and the status, never blocking (meta-kapu 4.5). Fixed sentences, nothing echoed. */
export const FIGYELMEZTETES = Object.freeze({
  tokenLejar: (nap) => `A token ${nap} napon belül lejár. Készíts újat a Meta Business beállításaiban, és mentsd el: meta-kapu beallit.`,
  adatLejar: (nap) => `A token adat-hozzáférése ${nap} napon belül lejár. A Meta Business beállításaiban újítsd meg, különben a kiküldés leáll.`,
  tokenIsmeretlen: 'A token lejáratát most nem tudtam lekérdezni. A kiküldést ez nem akadályozza. Később futtasd újra: meta-kapu allapot.',
  karusszelArany: 'A karusszel képei nem egyforma arányúak. Az Instagram mindet az első kép arányára vágja, ezért nézd meg, mi esik le a szélükről.',
});

/** Warn this many days before a token or its data access runs out (long-lived tokens last about 60 days; corpus). */
export const LEJARAT_FIGYELMEZTETES_NAP = 14;
/** Instagram's image limits (corpus: raw/studio/meta-graph/…ig-user_media.md, „Image Specifications”). */
export const IG_KEP = Object.freeze({ maxBajt: 8 * 1024 * 1024, minArany: 4 / 5, maxArany: 1.91, tures: 0.005 });
/** The Page tasks that let the token post (the same page: „MANAGE or CREATE_CONTENT”). */
const POSZTOLO_FELADATOK = ['MANAGE', 'CREATE_CONTENT'];
/** The permissions without which a send is sure to fail at Meta: a missing one blocks the plan, not only warns. */
const KULDES_ENGEDELYEK = Object.freeze({
  facebook: ['pages_manage_posts', 'pages_show_list'],
  instagram: ['pages_show_list', 'instagram_basic', 'instagram_content_publish'],
});

/**
 * Facebook schedules a Page post 10 minutes to 30 days ahead (the Studio's sourced value, `social-poszt-platformok.ts`:
 * developers.facebook.com/docs/pages-api/posts, "between 10 minutes and 30 days from the time of the API request").
 */
export const FB_IDOZITES = Object.freeze({ minMs: 10 * 60_000, maxMs: 30 * 86_400_000 });

class KapuHiba extends Error {
  constructor(message) {
    super(message);
    this.name = 'KapuHiba';
  }
}

/** The Studio's own post ids and asset paths: the only shapes the gateway accepts (closed sets, foreign-text rule 7). */
export const POSZT_ID_RE = /^(facebook|instagram|linkedin|youtube)-\d{8}-[a-z0-9]{6}$/;
export const ASSET_UT_RE = /^\/api\/assets\/[a-f0-9]{64}\.(png|jpg|gif|webp|avif)$/;
export const KEP_MAX = 10;

/**
 * The post as the gateway needs it, from a `get_social_post` answer (`{ poszt, elonezet }` or the tool's `social`
 * envelope) and the Studio's origin. An image is only ever a Studio asset path, joined to that origin; anything else —
 * an absolute URL, a path that would change the host — is refused (review of meta-kapu, finding 4).
 */
export function posztBemenet(valasz, origin) {
  const v = valasz?.social ?? valasz;
  const p = v?.poszt;
  const e = v?.elonezet;
  if (!p || !e) throw new KapuHiba('A poszt adatai hiányosak. Kérd le újra a posztot a Studióból (get_social_post), és kérj új tervet.');
  if (!POSZT_ID_RE.test(String(p.id)) || String(p.id).split('-')[0] !== p.platform) throw new KapuHiba(HIBA.rosszPoszt);
  let alap;
  try {
    alap = new URL(String(origin));
  } catch {
    throw new KapuHiba(HIBA.kepUrl);
  }
  if (alap.protocol !== 'https:') throw new KapuHiba(HIBA.kepUrl);
  const kepek = (e.kepUrlek ?? []).map((u) => {
    if (typeof u !== 'string' || !ASSET_UT_RE.test(u)) throw new KapuHiba(HIBA.rosszPoszt);
    const url = new URL(u, alap.origin);
    if (url.host !== alap.host) throw new KapuHiba(HIBA.rosszPoszt);
    return url.href;
  });
  // `kozossegi-kezi-ut` D5: each image's alt text, parallel to the images; an older Studio sends none (read as all empty)
  const nyersAltok = e.kepAltok ?? kepek.map(() => '');
  if (!Array.isArray(nyersAltok) || nyersAltok.length !== kepek.length) throw new KapuHiba(HIBA.rosszAlt);
  const altok = nyersAltok.map((a) => {
    if (typeof a !== 'string' || Array.from(a).length > ALT_MAX) throw new KapuHiba(HIBA.rosszAlt);
    return a;
  });
  return {
    id: String(p.id),
    platform: p.platform,
    allapot: p.allapot,
    szoveg: String(e.kommentar ?? p.szoveg ?? ''),
    kepek,
    altok,
    tervezettIdo: p.tervezettIdo ?? null,
  };
}

/** Instagram's `alt_text` ceiling, in code points; the Studio refuses a longer one at write. */
const ALT_MAX = 1000;

/** Which Page and Instagram account the token reaches, its permissions, and Instagram's publishing quota. */
export async function allapot(graph, { oldalId, most = new Date() } = {}) {
  const en = await graph.get('me', { fields: 'id,name' });
  const perms = await graph.get('me/permissions');
  const megadott = (perms.data ?? []).filter((p) => p.status === 'granted').map((p) => p.permission);
  const fiokok = await graph.get('me/accounts', { fields: 'id,name,tasks,instagram_business_account{id,username}' });
  const oldalak = (fiokok.data ?? []).map((o) => ({
    id: o.id,
    nev: o.name,
    // `null` when Meta did not say: unknown is not refused (the send itself will tell)
    posztolhat: Array.isArray(o.tasks) ? o.tasks.some((t) => POSZTOLO_FELADATOK.includes(t)) : null,
    instagram: o.instagram_business_account ? { id: o.instagram_business_account.id, felhasznalonev: o.instagram_business_account.username ?? null } : null,
  }));
  const valasztott = oldalId ? oldalak.find((o) => o.id === oldalId) ?? null : oldalak.length === 1 ? oldalak[0] : null;
  let igKeret = null;
  if (valasztott?.instagram) {
    try {
      const k = await graph.get(`${valasztott.instagram.id}/content_publishing_limit`, { fields: 'quota_usage,config' });
      const d = k.data?.[0];
      igKeret = d ? { hasznalt: d.quota_usage ?? 0, keret: d.config?.quota_total ?? null } : null;
    } catch (err) {
      console.error(`${LOG} WARNING the Instagram publishing limit could not be read (${err?.name ?? 'error'})`);
    }
  }
  const { token, figyelmeztetesek } = await tokenAllapot(graph, most);
  return {
    felhasznalo: { id: en.id, nev: en.name },
    engedelyek: megadott,
    hianyzoEngedelyek: SZUKSEGES_ENGEDELYEK.filter((p) => !megadott.includes(p)),
    oldalak,
    valasztottOldal: valasztott,
    igKeret,
    token,
    figyelmeztetesek,
  };
}

/**
 * The token's validity and expiry from Meta's own record (meta-kapu 4.5). Fail open (principle 2): a failed lookup is a
 * warning, never a refusal; only a token Meta itself calls invalid blocks, in `elofeltetel`.
 */
async function tokenAllapot(graph, most) {
  const figyelmeztetesek = [];
  if (typeof graph.tokenInfo !== 'function') return { token: null, figyelmeztetesek };
  let d;
  try {
    d = (await graph.tokenInfo())?.data ?? null;
  } catch (err) {
    console.error(`${LOG} WARNING the token's expiry could not be read (${err?.name ?? 'error'})`);
    return { token: null, figyelmeztetesek: [{ kod: 'token-ismeretlen', mondat: FIGYELMEZTETES.tokenIsmeretlen }] };
  }
  if (!d) return { token: null, figyelmeztetesek: [{ kod: 'token-ismeretlen', mondat: FIGYELMEZTETES.tokenIsmeretlen }] };
  // Meta gives unix seconds; 0 means it does not expire (a system user's token may not)
  const ido = (s) => (Number.isFinite(s) && s > 0 ? new Date(s * 1000) : null);
  const lejar = ido(d.expires_at);
  const adatLejar = ido(d.data_access_expires_at);
  const napMulva = (t) => (t ? Math.floor((t.getTime() - most.getTime()) / 86_400_000) : null);
  const token = {
    ervenyes: d.is_valid !== false,
    lejar: lejar?.toISOString() ?? null,
    lejarNapMulva: napMulva(lejar),
    adatLejar: adatLejar?.toISOString() ?? null,
    adatLejarNapMulva: napMulva(adatLejar),
  };
  if (token.ervenyes && token.lejarNapMulva !== null && token.lejarNapMulva <= LEJARAT_FIGYELMEZTETES_NAP) {
    figyelmeztetesek.push({ kod: 'token-lejar', mondat: FIGYELMEZTETES.tokenLejar(Math.max(token.lejarNapMulva, 0)) });
  }
  if (token.ervenyes && token.adatLejarNapMulva !== null && token.adatLejarNapMulva <= LEJARAT_FIGYELMEZTETES_NAP) {
    figyelmeztetesek.push({ kod: 'adat-lejar', mondat: FIGYELMEZTETES.adatLejar(Math.max(token.adatLejarNapMulva, 0)) });
  }
  console.error(`${LOG} INFO token valid=${token.ervenyes} expires_in_days=${token.lejarNapMulva ?? 'never'} data_access_days=${token.adatLejarNapMulva ?? 'n/a'}`);
  return { token, figyelmeztetesek };
}

/**
 * The channel preflight before a plan (meta-kapu 4.5): what `allapot` found, read for one platform. Throws the first
 * blocker with its way out; returns the warnings to show with the plan.
 */
export function elofeltetel(a, platform) {
  if (a.token && a.token.ervenyes === false) throw new KapuHiba(HIBA.ervenytelenToken);
  const o = a.valasztottOldal;
  if (!o) throw new KapuHiba(a.oldalak.length === 0 ? HIBA.nincsOldal : HIBA.tobbOldal);
  if (o.posztolhat === false) throw new KapuHiba(HIBA.nincsFeladat);
  if (platform === 'instagram' && !o.instagram) throw new KapuHiba(HIBA.nincsIg);
  if ((KULDES_ENGEDELYEK[platform] ?? []).some((p) => !a.engedelyek.includes(p))) throw new KapuHiba(HIBA.hianyzoEngedely);
  return a.figyelmeztetesek ?? [];
}

/** Width and height of a baseline or progressive JPEG from its SOF segment; null when the bytes are not a JPEG. */
export function jpegMeret(b) {
  if (!b || b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 3 < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    if (m === 0xff) {
      i += 1; // fill byte
      continue;
    }
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) {
      i += 2; // markers without a length
      continue;
    }
    if (m === 0xd9 || m === 0xda) return null; // end of image, or scan data before any frame header
    const hossz = (b[i + 2] << 8) | b[i + 3];
    if (hossz < 2) return null;
    const sof = m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc;
    if (sof) {
      if (i + 8 >= b.length) return null;
      const magassag = (b[i + 5] << 8) | b[i + 6];
      const szelesseg = (b[i + 7] << 8) | b[i + 8];
      return szelesseg > 0 && magassag > 0 ? { szelesseg, magassag } : null;
    }
    i += 2 + hossz;
  }
  return null;
}

/**
 * Instagram's media check before any container is made (meta-kapu 4.5): each image is fetched once, its size and
 * ratio checked against Meta's limits; a carousel of mixed ratios is a warning (Instagram crops to the first).
 * `kepBetolto(url)` returns the bytes, or null when the image is larger than `IG_KEP.maxBajt`. Facebook: no check.
 */
export async function mediaEllenor(poszt, kepBetolto) {
  if (poszt.platform !== 'instagram' || poszt.kepek.length === 0) return [];
  const aranyok = [];
  for (const url of poszt.kepek) {
    let b;
    try {
      b = await kepBetolto(url);
    } catch (err) {
      console.error(`${LOG} WARNING an image of ${poszt.id} could not be fetched (${err?.name ?? 'error'})`);
      throw new KapuHiba(HIBA.kepOlvas);
    }
    if (b === null || b.length > IG_KEP.maxBajt) throw new KapuHiba(HIBA.igMeret);
    const m = jpegMeret(b);
    if (!m) throw new KapuHiba(HIBA.kepOlvas);
    const arany = m.szelesseg / m.magassag;
    if (arany < IG_KEP.minArany - IG_KEP.tures || arany > IG_KEP.maxArany + IG_KEP.tures) throw new KapuHiba(HIBA.igArany);
    aranyok.push(arany);
  }
  return aranyok.some((a) => Math.abs(a - aranyok[0]) > IG_KEP.tures) ? [{ kod: 'karusszel-arany', mondat: FIGYELMEZTETES.karusszelArany }] : [];
}

/** The canonical plan of one send; the plan id is a hash over it, so any change to the post makes an old id stale. */
export function terv(poszt, { most = new Date() } = {}) {
  if (poszt.allapot !== 'jovahagyva') throw new KapuHiba(HIBA.nemJovahagyott);
  if (poszt.platform !== 'facebook' && poszt.platform !== 'instagram') throw new KapuHiba(HIBA.platform);
  if (poszt.platform === 'instagram' && poszt.kepek.length === 0) throw new KapuHiba(HIBA.igKep);
  // Instagram's content-publishing API takes JPEG only (corpus: wiki/studio/meta-graph-publishing.md, media spec);
  // a PNG or WebP would fail at Meta after the containers are made, with a vaguer sentence (meta-kapu 4.5).
  if (poszt.platform === 'instagram' && poszt.kepek.some((u) => !/\.jpg$/i.test(new URL(u).pathname))) throw new KapuHiba(HIBA.igJpeg);
  if (poszt.kepek.some((u) => !/^https:\/\//.test(u))) throw new KapuHiba(HIBA.kepUrl);
  if (poszt.kepek.length > KEP_MAX) throw new KapuHiba(HIBA.tulSokKep);
  const ido = poszt.tervezettIdo ? new Date(poszt.tervezettIdo) : null;
  const elore = ido !== null && Number.isFinite(ido.getTime()) ? ido.getTime() - most.getTime() : null;
  // A planned time still ahead is the person's plan: never sent early. Facebook schedules it inside its window;
  // beyond the window, and on Instagram (no API scheduling), the send is refused with the way out. A time within ten
  // minutes or already past sends now.
  if (elore !== null && elore > FB_IDOZITES.maxMs && poszt.platform === 'facebook') throw new KapuHiba(HIBA.fbTulMessze);
  if (elore !== null && elore > FB_IDOZITES.minMs && poszt.platform === 'instagram') throw new KapuHiba(HIBA.igIdozites);
  const idozitve = poszt.platform === 'facebook' && elore !== null && elore > FB_IDOZITES.minMs ? ido.toISOString() : null;
  const t = {
    posztId: poszt.id,
    platform: poszt.platform,
    szovegHossz: poszt.szoveg.length,
    szovegHash: createHash('sha256').update(poszt.szoveg).digest('hex').slice(0, 16),
    kepek: poszt.kepek,
    forma: poszt.kepek.length === 0 ? 'szoveg' : poszt.kepek.length === 1 ? 'kep' : 'karusszel',
    idozitve,
    // `kozossegi-kezi-ut` D5: the alt texts go out with the images, so they are in the hashed plan and shown in it. Left
    // out when none is set, so a post without alts keeps its plan id.
    ...((poszt.altok ?? []).some((a) => a !== '') ? { altok: poszt.altok } : {}),
  };
  const tervId = createHash('sha256').update(JSON.stringify(t)).digest('hex').slice(0, 16);
  // the full text goes out with the plan, so the person sees what is sent, not a hash (review, finding 1)
  return { ...t, szoveg: poszt.szoveg, tervId };
}

/** The Page to post to and its Page token (kept in memory only, never returned). */
async function oldalToken(graph, oldalId) {
  const fiokok = await graph.get('me/accounts', { fields: 'id,name,access_token,instagram_business_account{id}' });
  const lista = fiokok.data ?? [];
  const o = oldalId ? lista.find((x) => x.id === oldalId) : lista.length === 1 ? lista[0] : null;
  if (!o) throw new KapuHiba(lista.length === 0 ? HIBA.nincsOldal : HIBA.tobbOldal);
  return { oldal: o.id, token: o.access_token, ig: o.instagram_business_account?.id ?? null };
}

const varj = (ms) => new Promise((r) => setTimeout(r, ms));

/** The Page the token posts to, by name, for the plan the person says yes to (no Page token kept). */
export async function celOldal(graph, oldalId) {
  const fiokok = await graph.get('me/accounts', { fields: 'id,name,instagram_business_account{id,username}' });
  const lista = fiokok.data ?? [];
  const o = oldalId ? lista.find((x) => x.id === oldalId) : lista.length === 1 ? lista[0] : null;
  if (!o) throw new KapuHiba(lista.length === 0 ? HIBA.nincsOldal : HIBA.tobbOldal);
  return { oldal: o.name ?? o.id, instagram: o.instagram_business_account?.username ?? null };
}

/**
 * Send the post the plan describes, after the editor's yes. Returns what the Studio records.
 *
 * `naplo` (the send ledger, review finding 3) keys each send by post id + plan id: a repeat of a finished send answers
 * the stored result without sending; a send already started but of unknown outcome is refused with the way out. The
 * in-flight mark is cleared only when Meta refused the very first write, so nothing can have gone out.
 */
export async function kikuld(graph, poszt, tervId, { oldalId, most = new Date(), varakozas = varj, naplo = null, kepBetolto = null } = {}) {
  const t = terv(poszt, { most });
  if (t.tervId !== tervId) throw new KapuHiba(HIBA.elavultTerv);
  const kulcs = `${poszt.id}:${tervId}`;
  const korabbi = naplo?.get(kulcs) ?? null;
  if (korabbi?.allapot === 'kesz') {
    console.error(`${LOG} INFO post ${poszt.id} already sent with plan ${tervId}; answering the stored result`);
    return { ...korabbi.eredmeny, ismetelt: true };
  }
  if (korabbi?.allapot === 'folyamatban') throw new KapuHiba(HIBA.folyamatban);
  // meta-kapu 4.5: the image check runs again at send, before any write; after the ledger, so a repeat of a finished
  // send still answers its stored result (security review of 4.5, finding 4)
  if (kepBetolto) await mediaEllenor(poszt, kepBetolto);
  const o = await oldalToken(graph, oldalId);
  if (t.platform === 'instagram' && !o.ig) throw new KapuHiba(HIBA.nincsIg);
  let irasok = 0;
  const azonositok = [];
  const szamlalo = {
    get: graph.get,
    post: async (...a) => {
      const r = await graph.post(...a);
      irasok += 1;
      if (r?.id) azonositok.push(String(r.id));
      return r;
    },
  };
  naplo?.set(kulcs, { allapot: 'folyamatban', ido: new Date().toISOString() });
  console.error(`${LOG} INFO sending post ${poszt.id} to ${t.platform} (${t.forma}${t.idozitve ? `, scheduled ${t.idozitve}` : ''}), plan ${tervId}`);
  try {
    const eredmeny = t.platform === 'facebook' ? await facebookKuld(szamlalo, o, poszt, t) : await instagramKuld(szamlalo, o, poszt, t, varakozas);
    naplo?.set(kulcs, { allapot: 'kesz', ido: new Date().toISOString(), eredmeny });
    return eredmeny;
  } catch (err) {
    if (irasok === 0 && err?.name === 'MetaError' && err.code !== 'network') {
      naplo?.delete(kulcs);
      console.error(`${LOG} WARNING Meta refused the first write of ${poszt.id}; nothing went out, the ledger mark is cleared`);
    } else {
      // a partial success is recorded: how far it got and the ids Meta returned, so the check on the platform has
      // something to look for (meta-kapu 4.5); never a token or the post's text
      naplo?.set(kulcs, { allapot: 'folyamatban', ido: new Date().toISOString(), irasok, metaAzonositok: azonositok.slice(-12) });
      console.error(`${LOG} WARNING the send of ${poszt.id} stopped after ${irasok} write(s); its outcome is unknown, the ledger keeps it in flight`);
    }
    throw err;
  }
}

/** The image's alt text under Meta's field name (`alt_text` on Instagram, `alt_text_custom` on a Facebook photo), or nothing. */
const altMezo = (mezo, t, i) => (t.altok?.[i] ? { [mezo]: t.altok[i] } : {});

async function facebookKuld(graph, o, poszt, t) {
  const idozites = t.idozitve ? { published: 'false', scheduled_publish_time: String(Math.floor(new Date(t.idozitve).getTime() / 1000)) } : {};
  let postId;
  if (t.forma === 'kep') {
    const r = await graph.post(`${o.oldal}/photos`, { url: t.kepek[0], message: poszt.szoveg, ...altMezo('alt_text_custom', t, 0), ...idozites }, o.token);
    postId = r.post_id ?? r.id;
  } else {
    const media = [];
    for (const [i, url] of t.kepek.entries()) {
      const r = await graph.post(`${o.oldal}/photos`, { url, published: 'false', ...altMezo('alt_text_custom', t, i) }, o.token);
      media.push({ media_fbid: r.id });
    }
    const r = await graph.post(`${o.oldal}/feed`, { message: poszt.szoveg, ...(media.length ? { attached_media: media } : {}), ...idozites }, o.token);
    postId = r.id;
  }
  let permalink = null;
  try {
    permalink = (await graph.get(postId, { fields: 'permalink_url' }, o.token)).permalink_url ?? null;
  } catch (err) {
    console.error(`${LOG} WARNING permalink of ${postId} not read (${err?.name ?? 'error'}); the post went out`);
  }
  console.error(`${LOG} INFO facebook post ${postId} ${t.idozitve ? 'scheduled' : 'published'}`);
  return { platform: 'facebook', postId, permalink, ido: t.idozitve ?? new Date().toISOString(), idozitve: t.idozitve !== null };
}

/**
 * The waits between two status reads of one container (meta-kapu 4.5). Meta asks for at most one read a minute, for no
 * more than five minutes (corpus: wiki/studio/meta-graph-publishing.md, „Container status”); an image is usually ready
 * at once, so the first reads come sooner and the rest settle at one a minute. Sum: 300 s.
 */
export const KONTENER_VARAKOZAS_MS = Object.freeze([5_000, 10_000, 15_000, 30_000, 60_000, 60_000, 60_000, 60_000]);

async function kontenerKesz(graph, id, token, varakozas) {
  for (let i = 0; ; i++) {
    const s = await graph.get(id, { fields: 'status_code' }, token);
    // a missing status is not a finished one: keep waiting, and give up after the limit (fail closed)
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new KapuHiba('Az Instagram nem fogadta el a képet. Ellenőrizd, hogy JPEG-e és a méretei megfelelnek-e, és kérj új tervet.');
    if (i >= KONTENER_VARAKOZAS_MS.length) break;
    await varakozas(KONTENER_VARAKOZAS_MS[i]);
  }
  throw new KapuHiba('Az Instagram öt perc alatt sem dolgozta fel a képet. Próbáld újra később.');
}

async function instagramKuld(graph, o, poszt, t, varakozas) {
  let kontener;
  if (t.forma === 'kep') {
    kontener = (await graph.post(`${o.ig}/media`, { image_url: t.kepek[0], caption: poszt.szoveg, ...altMezo('alt_text', t, 0) }, o.token)).id;
  } else {
    const gyerekek = [];
    for (const [i, url] of t.kepek.entries()) {
      const c = (await graph.post(`${o.ig}/media`, { image_url: url, is_carousel_item: 'true', ...altMezo('alt_text', t, i) }, o.token)).id;
      await kontenerKesz(graph, c, o.token, varakozas);
      gyerekek.push(c);
    }
    kontener = (await graph.post(`${o.ig}/media`, { media_type: 'CAROUSEL', children: gyerekek.join(','), caption: poszt.szoveg }, o.token)).id;
  }
  await kontenerKesz(graph, kontener, o.token, varakozas);
  const postId = (await graph.post(`${o.ig}/media_publish`, { creation_id: kontener }, o.token)).id;
  let permalink = null;
  try {
    permalink = (await graph.get(postId, { fields: 'permalink' }, o.token)).permalink ?? null;
  } catch (err) {
    console.error(`${LOG} WARNING permalink of ${postId} not read (${err?.name ?? 'error'}); the post went out`);
  }
  console.error(`${LOG} INFO instagram media ${postId} published`);
  return { platform: 'instagram', postId, permalink, ido: new Date().toISOString(), idozitve: false };
}

export { KapuHiba };
