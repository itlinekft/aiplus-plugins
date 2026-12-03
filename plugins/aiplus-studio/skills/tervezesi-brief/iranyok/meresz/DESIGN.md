---
version: alpha
name: Merész
description: Erős akcentus, nagy betű, meleg alap; kampányra, rendezvényre, fiatalabb közönségre.
colors:
  bg-primary: oklch(0.98 0.012 70)
  bg-secondary: oklch(0.94 0.03 70)
  bg-card: oklch(1 0 0)
  text-primary: oklch(0.18 0.02 30)
  text-secondary: oklch(0.38 0.03 30)
  text-muted: oklch(0.48 0.02 30)
  border: oklch(0.86 0.03 60)
  accent: oklch(0.52 0.20 30)
  accent-hover: oklch(0.44 0.18 30)
  signal: oklch(0.45 0.12 250)
  success: oklch(0.45 0.11 150)
  campaign: oklch(0.48 0.15 350)
  campaign-hover: oklch(0.40 0.15 350)
  campaign-soft: oklch(0.94 0.03 350)
  article-bg: oklch(1 0 0)
  article-bg-soft: oklch(0.94 0.03 70)
  article-fg: oklch(0.18 0.02 30)
  article-fg-soft: oklch(0.38 0.03 30)
  article-fg-muted: oklch(0.48 0.02 30)
  article-accent: oklch(0.52 0.20 30)
  article-accent-soft: oklch(0.95 0.03 30)
  article-border: oklch(0.86 0.03 60)
  article-link: oklch(0.52 0.20 30)
  article-link-visited: oklch(0.42 0.14 300)
  article-code-bg: oklch(0.94 0.03 70)
typography:
  families:
    display: Bricolage Grotesque
    sans: Public Sans
    article-serif: Bricolage Grotesque
    article-sans: Public Sans
  scale:
    xs: 14px
    sm: 16px
    base: 18px
    lg: 26px
    xl: 44px
    xxl: 72px
  lineHeight:
    body: 1.55
    heading: 1.0
rounded:
  s: 4px
  m: 12px
  l: 24px
spacing:
  base: 4px
layout:
  maxWidth: 1240px
  breakpoints:
    mobile: 0px
    tablet: 768px
    desktop: 1200px
---

## Áttekintés

Kampány-landingre, rendezvényre, egyesületi eseményre: egy erős szín, nagy címek, rövid mondatok. A lap
egyetlen dolgot kér a látogatótól, és azt nagyon világosan.

## Színek

- `bg-primary` a lap alapja, `bg-secondary` a kiemelt sáv, `bg-card` a kártyák háttere.
- `text-primary` a törzsszöveg, `text-secondary` a leírások, `text-muted` csak dátum és címke.
- `accent` az egyetlen kiemelő szín: az elsődleges gomb és legfeljebb egy kiemelt szó a nyitó címben.
- `signal` a másodlagos jelölés (dátum, helyszín), soha gomb.

## Tipográfia

- A cikkek (`article-*`) ugyanezt a két betűt és ugyanezt a palettát használják, hogy a cikk az oldal része legyen.

- Címek: Bricolage Grotesque, a `xxl` fok csak a nyitó szakaszban, mobilon `xl`.
- Törzs és felület: Public Sans, `base` fokon.
- A nagy cím is bírja a harmadával hosszabb magyar szöveget: inkább két sor, mint kisebb betű.

## Elrendezés

- Mobilon egy hasáb; asztalon a nyitó szakasz két hasábos lehet (szöveg és kép).
- Szakaszok között 112 px asztalon, 64 px mobilon.
- A tartalom szélessége legfeljebb `maxWidth`.

## Komponensek

- Gomb: `accent` háttér, fehér szöveg, `rounded.l`, nagy kattintási felület.
- Kártya: `bg-card`, keret nélkül, `rounded.l`.
- Fejléc: logó balra, legfeljebb öt menüpont, jobbra egy gomb.

## Szabályok

- Csak a fenti tokenek; beégetett szín nincs.
- Fotó csak az ügyféltől kapott képből; addig csíkozott helyőrző a képarány jelölésével.
- Csúszka (slider) a nyitó szakaszban nincs; animáció csak finom megjelenés.
