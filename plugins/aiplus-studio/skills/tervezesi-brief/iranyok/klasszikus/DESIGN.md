---
version: alpha
name: Klasszikus
description: Nyugodt, szerkesztőségi irány serif címekkel, meleg papírszínnel és egy mély akcentussal.
colors:
  bg-primary: oklch(0.985 0.006 85)
  bg-secondary: oklch(0.955 0.010 85)
  bg-card: oklch(1 0 0)
  text-primary: oklch(0.22 0.015 260)
  text-secondary: oklch(0.42 0.015 260)
  text-muted: oklch(0.50 0.012 260)
  border: oklch(0.88 0.010 85)
  accent: oklch(0.42 0.09 200)
  accent-hover: oklch(0.35 0.08 200)
  signal: oklch(0.50 0.12 55)
  success: oklch(0.45 0.10 150)
  campaign: oklch(0.50 0.14 45)
  campaign-hover: oklch(0.42 0.14 45)
  campaign-soft: oklch(0.94 0.03 60)
  article-bg: oklch(1 0 0)
  article-bg-soft: oklch(0.955 0.010 85)
  article-fg: oklch(0.22 0.015 260)
  article-fg-soft: oklch(0.42 0.015 260)
  article-fg-muted: oklch(0.50 0.012 260)
  article-accent: oklch(0.42 0.09 200)
  article-accent-soft: oklch(0.95 0.03 200)
  article-border: oklch(0.88 0.010 85)
  article-link: oklch(0.42 0.09 200)
  article-link-visited: oklch(0.42 0.12 300)
  article-code-bg: oklch(0.955 0.010 85)
typography:
  families:
    display: Source Serif 4
    sans: Source Sans 3
    article-serif: Source Serif 4
    article-sans: Source Sans 3
  scale:
    xs: 14px
    sm: 16px
    base: 18px
    lg: 24px
    xl: 34px
    xxl: 48px
  lineHeight:
    body: 1.6
    heading: 1.2
rounded:
  s: 2px
  m: 4px
  l: 8px
spacing:
  base: 4px
layout:
  maxWidth: 1120px
  breakpoints:
    mobile: 0px
    tablet: 768px
    desktop: 1200px
---

## Áttekintés

Bizalmi szakmákra: ügyvédi iroda, könyvelőiroda, tanácsadó cég. A lap úgy olvasódik, mint egy jól szedett
folyóirat. Sok levegő, rövid bekezdések, nagy és nyugodt címek.

## Színek

- `bg-primary` a lap alapja, `bg-secondary` a váltakozó szakaszsáv, `bg-card` a kártyák háttere.
- `text-primary` a törzsszöveg, `text-secondary` a bevezető és a kártyaleírás, `text-muted` csak dátum és
  címke.
- `accent` az egyetlen kiemelő szín: az elsődleges gomb és a szövegközi link. Egy szakaszban legfeljebb egy
  gomb kapja.
- `signal` csak állapotjelzés (határidő, új), soha gomb.

## Tipográfia

- A cikkek (`article-*`) ugyanezt a két betűt és ugyanezt a palettát használják, hogy a cikk az oldal része legyen.

- Címek: Source Serif 4, normál vastagság, a `xl` és `xxl` fokon.
- Törzs és felület: Source Sans 3, `base` fokon, 1,6 sortávval.
- A cím legyen olvasható akkor is, ha a magyar szöveg harmadával hosszabb a mintánál.

## Elrendezés

- Egy hasáb mobilon, legfeljebb három kártya egy sorban asztalon.
- Szakaszok között `spacing.base` többszöröse: 64 és 96 px asztalon, 48 px mobilon.
- A tartalom szélessége legfeljebb `maxWidth`.

## Komponensek

- Gomb: `accent` háttér, fehér szöveg, `rounded.m`.
- Kártya: `bg-card`, `border` keret, `rounded.l`, árnyék nélkül.
- Fejléc: logó balra, három-nyolc menüpont, jobbra a telefonszám és egy gomb.

## Szabályok

- Csak a fenti tokenek; beégetett szín nincs.
- Fotó csak az ügyféltől kapott képből; addig csíkozott helyőrző a képarány jelölésével.
- Csúszka (slider) a nyitó szakaszban nincs.
