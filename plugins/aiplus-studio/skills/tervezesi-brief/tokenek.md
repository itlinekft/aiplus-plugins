# Tokenek: az AI+ Studio token-szerződése (v2)

A terv **csak ezeket a CSS-változókat** használja, ezekkel a nevekkel. A nevek az oldal témájának változói, és a Studio a terv
értékeit egy-az-egyben oda írja. Ez a fájl a tokenek jelentését írja le. Hogy itt és az irányokban ugyanazok a nevek
állnak-e, azt a Studio ellenőrzi.

**Az arculat artifactban** (Design System) a `tokens.json` színtokenjének neve a változó neve a két kötőjel nélkül:
a `--color-accent` változóhoz a `color-accent` token tartozik. A betűcsalád kulcsa a `--font-` utáni rész
(`display`, `sans`, `mono`, `article-serif`, `article-sans`). Az arculat `tokens.css`-e így pontosan ezeket a
változókat adja, és a vászon artboardja `var(--color-accent)` alakban használja őket. A kitölthető váz a
`minta/tokens.json`. A cikk-paletta tokenjei hivatkozhatnak a fő színekre (`"{color-accent}"`). A térköz
(`space-*`), a lekerekítés (`radius-*`) és a `max-width` a vászonnak szól; a Studio a színeket és a betűket veszi át.

A gomb felirata a kiemelő színen a `--color-bg-card` színe: ennek is legalább 4,5:1 a kontrasztja a
`--color-accent` háttéren.

**Arculat nélkül** az értékeket a választott stílusirány adja (`iranyok/<irány>/DESIGN.md`, `oklch()`-ban): azt
egészítsd ki a végleges értékekkel.

## Felületek és szöveg

| Változó | Mire | Érték |
|---|---|---|
| `--color-bg-primary` | a lap háttere | |
| `--color-bg-secondary` | váltakozó szakasz-háttér | |
| `--color-bg-card` | kártyák, dobozok háttere | |
| `--color-text-primary` | fő szövegszín (kontraszt a háttéren ≥ 4,5:1) | |
| `--color-text-secondary` | másodlagos szöveg | |
| `--color-text-muted` | halvány szöveg (dátum, felirat; nagy szövegnél ≥ 3:1) | |
| `--color-border` | szegély, elválasztó | |

## Akcentus és állapot

| Változó | Mire | Érték |
|---|---|---|
| `--color-accent` | **az egy akcentus**: a fő gomb, az aktív menüpont | |
| `--color-accent-hover` | a fő gomb rámutatáskor | |
| `--color-signal` | figyelemfelhívó jel (ritkán) | |
| `--color-success` | siker-visszajelzés (űrlap elküldve) | |
| `--color-campaign` | kampány-lapok kiemelése | |
| `--color-campaign-hover` | ugyanez rámutatáskor | |
| `--color-campaign-soft` | kampány-sáv halvány háttere | |

## Cikk-olvasó paletta (hírek, cikkek, események)

| Változó | Mire | Érték |
|---|---|---|
| `--color-article-bg` / `--color-article-bg-soft` | olvasó háttér / halvány doboz | |
| `--color-article-fg` / `--color-article-fg-soft` / `--color-article-fg-muted` | cikk-szöveg három foka | |
| `--color-article-accent` / `--color-article-accent-soft` | kiemelés a cikkben | |
| `--color-article-border` | cikk-elválasztó | |
| `--color-article-link` / `--color-article-link-visited` | link / látogatott link | |
| `--color-article-code-bg` | kód-háttér (ritka) | |

## Betűk

| Változó | Mire | Érték |
|---|---|---|
| `--font-display` | címsor-betű, ha más, mint a törzsé | |
| `--font-sans` | törzs és felület (ha nincs külön címsor-betű, a címsor is) | |
| `--font-mono` | számok, kód (opcionális) | |
| `--font-article-serif` / `--font-article-sans` | cikk-címsor / cikk-törzs | |

Legfeljebb két betűcsalád. **Mindkettőnek teljes magyar ékezetkészlet kell** (ő, ű, Ő, Ű; Google Fonts
`latin-ext`). Mérve 2026-10-17-én, mindegyik `latin-ext`-tel érhető el: Source Serif 4, Fraunces,
Playfair Display, Inter, Manrope, DM Sans, Libre Franklin, Space Grotesk, IBM Plex Mono.

## Ritmus

- betűméret-skála: 6 fok;
- térköz-skála: 4 px-es lépés;
- lekerekítés: 3 fok (kicsi, közepes, nagy);
- egy maximális tartalomszélesség;
- töréspontok: mobil, tablet, asztali.

## Három stílusirány: válassz egyet

Mindhárom kitöltött `DESIGN.md`, mért kontraszttal (AA) és magyar ékezetes betűkkel. A márkaszín az
`accent` helyére kerülhet, ha a kontrasztja eléri a 4,5:1-et (brief, 6. pont).

| Irány | Fájl | Betűk | Hangulat |
|---|---|---|---|
| **Klasszikus** | `iranyok/klasszikus/DESIGN.md` | Source Serif 4 + Source Sans 3 | nyugodt, szerkesztőségi: ügyvédi iroda, könyvelő, szövetség |
| **Modern** | `iranyok/modern/DESIGN.md` | Manrope + Inter | groteszk, levegős: szolgáltató cég, B2B marketing |
| **Merész** | `iranyok/meresz/DESIGN.md` | Bricolage Grotesque + Public Sans | erős akcentus, nagy címek: rendezvény, kampány |
