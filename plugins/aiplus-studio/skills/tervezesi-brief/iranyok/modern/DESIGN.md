---
version: alpha
name: Modern
description: Tiszta groteszk irány, hűvös fehér alappal, bőséges térközzel és indigó akcentussal.
colors:
  bg-primary: oklch(0.99 0.002 250)
  bg-secondary: oklch(0.965 0.006 250)
  bg-card: oklch(1 0 0)
  text-primary: oklch(0.20 0.02 265)
  text-secondary: oklch(0.40 0.02 265)
  text-muted: oklch(0.50 0.015 265)
  border: oklch(0.90 0.008 260)
  accent: oklch(0.50 0.19 265)
  accent-hover: oklch(0.42 0.18 265)
  signal: oklch(0.50 0.13 160)
  success: oklch(0.46 0.11 155)
  campaign: oklch(0.52 0.16 40)
  campaign-hover: oklch(0.44 0.16 40)
  campaign-soft: oklch(0.95 0.03 50)
  article-bg: oklch(1 0 0)
  article-bg-soft: oklch(0.965 0.006 250)
  article-fg: oklch(0.20 0.02 265)
  article-fg-soft: oklch(0.40 0.02 265)
  article-fg-muted: oklch(0.50 0.015 265)
  article-accent: oklch(0.50 0.19 265)
  article-accent-soft: oklch(0.95 0.03 265)
  article-border: oklch(0.90 0.008 260)
  article-link: oklch(0.50 0.19 265)
  article-link-visited: oklch(0.44 0.15 310)
  article-code-bg: oklch(0.965 0.006 250)
typography:
  families:
    display: Manrope
    sans: Inter
    article-serif: Manrope
    article-sans: Inter
  scale:
    xs: 14px
    sm: 16px
    base: 17px
    lg: 22px
    xl: 36px
    xxl: 56px
  lineHeight:
    body: 1.6
    heading: 1.1
rounded:
  s: 6px
  m: 10px
  l: 16px
spacing:
  base: 4px
layout:
  maxWidth: 1200px
  breakpoints:
    mobile: 0px
    tablet: 768px
    desktop: 1200px
---

## Áttekintés

B2B cégre, szolgáltatóra, egyesületre: rendezett, gyorsan átlátható oldal, ahol a szakaszok egyértelműen
elválnak, és a fő cselekvés minden képernyőn ott van.

## Színek

- `bg-primary` a lap alapja, `bg-secondary` minden második szakasz sávja, `bg-card` a kártyák háttere.
- `text-primary` a törzsszöveg, `text-secondary` a leírások, `text-muted` csak dátum és címke.
- `accent` az egyetlen kiemelő szín: az elsődleges gomb, a link és az aktív menüpont.
- `signal` a pozitív állapot (elérhető, új), soha gomb.

## Tipográfia

- A cikkek (`article-*`) ugyanezt a két betűt és ugyanezt a palettát használják, hogy a cikk az oldal része legyen.

- Címek: Manrope, félkövér, szűk sortávval, a `xxl` fok csak a nyitó szakaszban.
- Törzs és felület: Inter, `base` fokon.
- Hosszú magyar összetett szó (például „könyvelőirodai") se lógjon ki mobilon.

## Elrendezés

- Mobilon egy hasáb, asztalon kártyarács két, három vagy négy oszloppal.
- Szakaszok között 96 px asztalon, 56 px mobilon.
- A tartalom szélessége legfeljebb `maxWidth`.

## Komponensek

- Gomb: `accent` háttér, fehér szöveg, `rounded.m`; másodlagos gomb `border` kerettel.
- Kártya: `bg-card`, `border` keret, `rounded.l`, enyhe árnyék csak rámutatáskor.
- Fejléc: logó balra, három-nyolc menüpont, jobbra egy gomb; mobilon a gomb a menü mellett marad.

## Szabályok

- Csak a fenti tokenek; beégetett szín nincs.
- Fotó csak az ügyféltől kapott képből; addig csíkozott helyőrző a képarány jelölésével.
- Csúszka (slider) a nyitó szakaszban nincs.
