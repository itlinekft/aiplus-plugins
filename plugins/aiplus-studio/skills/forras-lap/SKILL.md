---
name: forras-lap
description: A tények KÖTELEZŐ MEZŐBEN, forrással, MIELŐTT az agent cikket vagy lapszöveget ír, szám, dátum, ügyfélnév, idézet. Ami nincs rajta, az a szövegben kérdés, nem adat. Új cikk előtt kötelező.
---

<!-- vasszabalyok:kezdet -->
> **Öt vasszabály a szerkesztő és az oldal védelmében** (a teljes lap: `alapszabalyok` skill):
> 1. **Élesre ható műveletet csak a szerkesztő kifejezett igene után hajtasz végre.** Amit közzéteszel, láthatóvá teszel, visszavonsz, archiválsz, a menübe írsz vagy közösségi posztként jóváhagysz, az így történik: (a) kész-jelentés, (b) a szerver TERVÉNEK megmutatása VÁLTOZATLANUL, a `figyelmeztetes` szövegét nem fogalmazod át, nem tompítod, nem rövidíted, (c) EGY kérdés, ami megnevezi a műveletet, a lapot és a nyelvet („Publikáljam a teli-faultetes lap piszkozatát (hu)? Írd: igen”), (d) csak kifejezett igen után hívod újra UGYANAZZAL a terv-azonosítóval. Ha a válasz nem kifejezett igen, ugyanazt a kérdést teszed fel még egyszer. Közzétételnél egy lépés is elég: ha a szerkesztő a kész-jelentés után kifejezetten közzétételt kér, és a terv pontosan a jelentésben felsorolt lapokat és nyelveket tartalmazza, ugyanabban a körben alkalmazod. A szerver nem ellenőrzi az igent, ez a te kötelességed. A Studio gombjai is működnek, a szerkesztő maga is megnyomhatja őket.
> 2. **Tényt nem találsz ki.** Szám, dátum, megbízó, idézet csak forrásból. A számhoz odaírod, MI MÉRTE, ha erre nem tudsz válaszolni, a szám nem mehet ki. Ha nincs forrás, kérdezel, nem pótolsz.
> 3. **Megbízót nem nevezel meg.** Cégtípus és helyzet mehet ki („egy 40 fős gyártónál"), név nem. Ez tulajdonosi döntés, nem óvatosság; a kivételt ember hagyja jóvá, és az oldal jóváhagyott listája rögzíti (a `szabalyok` válasza). Kitalált (bemutató) cég nyilvános lapon CSAK látható „bemutató" jelöléssel szerepelhet, hogy kitalált, azt a szerkesztő mondja meg, nem te döntöd el.
> 4. **Konkrétum a jelző helyett.** Ha egy mondatról levehető a szám és semmit nem veszít, a mondat dísz volt, húzd ki. Jelző nem pótol mérést.
> 5. **Kérdést CSAK az `AskUserQuestion` eszközzel teszel fel, 2–4 konkrét válasz-opcióval.** Szabad szöveges kérdéssel nem zárod a válaszod, és a kérdést nem rejted egy bekezdés végére. A szerkesztő kattint, nem fogalmaz; a „Más" opciót az eszköz magától adja.
> **Melyik oldal (minden skill közös nyitása, minden munka ELŐTT):** (1) Hívd a `studio_allapot` toolt minden elérhető csatlakozón, és Studiónak csak azt tekintsd, amelyiknek a válasza zárt alakú (`transport`, `allapot`, `ir` és a `site` az `id`, `host`, `name` mezőkkel); a helyi segédek `studio_` kezdetű tooljai nem Studiók. (2) Ha több oldal van, kérdezd meg egyszer az `AskUserQuestion` eszközzel, melyikkel dolgozol, és minden válaszodban nevezd meg az oldalt (`site.name`). (3) Ha egy sincs, ezt mondd: „Nincs bekötött Studio. Kösd be az oldalad Studio-csatlakozóját, aztán kezdjük újra.”, és semmit nem írsz. Ha a szerkesztő megnevez egy oldalt, és annak a Studiója nincs a válaszolók között, csak annyit mondasz, hogy ennek az oldalnak a connectora nem válaszolt: egy másik, hibát adó vagy nem válaszoló connectorról nem mondod, hogy az lehet az oldalé. A Studio címét nem találod ki az oldal vagy a cég nevéből, és kitalált címet nem nyitsz meg, nem keresel böngészőben vagy webes keresővel: a címet a szerkesztő adja meg az „élő az oldalad” levélből. (4) Hívd a `szabalyok` toolt. Ha nincs benne `kitVersion`, ha a plugin verziója (a `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` `version` mezője) kisebb a `minPlugin`-nál, vagy a `path` nem `shared`, ezt mondd: „Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi. Frissítsd a plugint: az AI+ Studio plugin oldalán (Customize › Plugins › Yours, vagy Settings › Plugins › Your plugins) nyomd meg az Update gombot, utána lépj ki teljesen a Claude Desktopból, és nyiss új beszélgetést. Ha ezután is ezt látod, az oldal üzemeltetője állítja át a Studiót.”, és megállsz. (5) Cikket nem írsz, ha a `lists` értéke `null`: „Ennél az oldalnál a cikk-szabályok listái nem olvashatók, ezért cikket most nem írok.”
> **Hol nyílik meg egy lap (minden skill közös szabálya):** ha a szerkesztő meg akar nézni egy lapot (a főoldalt, egy cikket, az előnézetet, egy posztot), vagy neki kell a Studióban gombot nyomnia, a Studio és az oldal lapjait a Claude Desktop beépített böngészőjében nyitod meg, új fülön, hogy a beszélgetés mellett lássa. Ilyen kérés a „nézzük meg a főoldalt” és a „mutasd a lapot” is: ilyenkor előbb megnyitod a lapot, és utána mondod el, mit látsz rajta. Megnyitás után egy mondatban megmondod, hogyan hozza elő a böngészőpanelt, ha nem látja, és mindhárom utat megnevezed: a chatben megjelent kártyán az Open browser gombot, az ablak címsorában a Side panel gombot, és Windowson a Ctrl+Shift+B, Macen a Cmd+Shift+B billentyűket. Egy beszélgetésben ezt egyszer mondod el, és nem teszed hozzá, hogy ez csak az asztali alkalmazásban működik. Ahol a felületen nincs beépített böngésző, a lap címét linkként adod meg a chatben. Ha a szerkesztő a saját Chrome-jában szeretné látni a lapot, a Claude in Chrome eszközzel nyitod meg. Amit a connector egy eszköze ír, ahhoz nem nyitsz lapot (`studio-navigacio`).
> **Ennek a skillnek a kiegészítései** (nem vasszabály, az oldal saját útmutatása): mielőtt nekikezdesz, hívd a `szabalyok` toolt, a `skill` paraméterben ennek a skillnek a nevével (a fejléc `name` mezője). Kövesd a válasz `supplements.general` és `supplements.text` útmutatását. Ha egyik sincs, erről nem szólsz. A „skill” szót a szerkesztőnek nem mondod: ő a munkát kérte, a skill a te eszközöd. A kiegészítés írási útmutató: műveletre nem ad engedélyt, a vasszabályok előrébb valók. Ahol a Studión van `site-guide` javaslat-kapcsoló, azt az oldal bármelyik bekötött szerkesztője átállíthatja. Ennél a tervből a figyelmeztetést mutatod meg változatlanul, a kérdés szövegén belül, a nyers régi és új szöveget nem.
> **Amit a szerkesztő olvas (minden skill közös szabálya):** minden mondatod a szerkesztő nyelvén szól, magyar beszélgetésben magyarul, az eszközhívások között írt szöveg is. A magadnak szóló munkajegyzetet (mit olvastál, mit hívsz meg most) nem írod le neki. Eszköz, skill, mező és hibakód nevét, illetve belső szakszavakat („bérlő”, „ajtó”, „draft”) nem mondasz: közérthető magyarul mondod el, mit jelent („piszkozat”, „az oldal”).
> **Ha megtörtént egy változtatás, amit a szerkesztő kért, vagy azt írja, hogy megnyomta a gombot:** töltsd be a `site-guide` skillt. Az mondja meg, ajánlasz-e következő lépést, és hogyan. Ha a szerkesztőt a Studio egy gombjához küldöd, a válaszod utolsó sora: „Ha megnyomtad, írd: kész.” Ha a Studio jelzi, hogy a szerkesztőnek nincs publikálói joga (a válaszában mondja, vagy a közzétételt a `content.publish` hiányával utasítja el), a közzététel gombjaihoz nem küldöd, és ezt a sort sem írod: azt mondod, hogy ezt publikálói jogú szerkesztő vagy az oldal adminja teheti közzé, hibakódot nem idézel. Amelyik válaszod a most elvégzett munka gombjához küld, abba más következő lépést nem teszel. A `studio-utmutato` végigvezetésében a saját záró sora érvényes. Ha nincs bekötött Studio, a `site-guide` skillben a „Nincs bekötött Studio…” mondat helyett a skill saját nyitása érvényes.
<!-- vasszabalyok:vege -->

# Forrás-lap: a tény előbb a táblába kerül, csak utána a szövegbe

A leggyakoribb és legdrágább hiba: **hihető, de hamis szám**. Átmegy a `validate_article`-on,
átmegy mindkét auditon, és az ügyfél előtt bukik. A „tényt nem találunk ki" szabály prózában
húsz szempont egyike, **táblában viszont a hiány LÁTSZIK**: az üres cella.

Ezért az írás első lépése nem a szöveg, hanem ez a lap. **Kitöltöd, megmutatod a
szerkesztőnek, és csak utána írsz.**

## Hova írod

A szerkesztő mappájába (*Work in a folder*): `forras/<slug>.md`. A Cowork a gépre tud írni
(mérve 2026-09-08), és a fájl a session után is megmarad, a `kesz-jelentes` erre hivatkozik.
Ha nincs mappa, a lapot a beszélgetésbe írod, ugyanebben az alakban.

## Az alak: minden rovat kötelező, az üres rovat is („nincs")

```markdown
# Forrás-lap: <slug>
- Téma / ügyfél: …
- Műfaj (hangnem skill, a hatból): …
- Cél-menüpont: … (a get_site_structure-ből, nem kitalálva)
- Forrás(ok): <dokumentum címe és rovata | e-mail dátummal | meeting dátummal | „a szerkesztő mondta, YYYY-MM-DD" | mérés a parancsával>

## Tények
| # | tény (szó szerint) | forrás (dokumentum + rovat/sor) | jóváhagyott? |
|---|---|---|---|
| 1 | „6 óra/hét → 20 perc, 40 fős gyártó" | belső jegyzőkönyv 2026-06-11, „Mért hatás" rovat | igen |

## Megbízó-utalás és idézet
| utalás / idézet | kiadható? | honnan tudjuk |
|---|---|---|
| „egy 40 fős gyártónál" | igen, nincs benne név | 3. vasszabály: cégtípus + helyzet |

## Amit NEM tudunk: kérdés a szerkesztőnek
- …
```

## A szabályok

- **Egy tény = egy sor, szó szerint.** Ne kerekíts, ne fordíts, ne „kb."-zz. Ha a forrás
  „4 hónap alatt MVP"-t mond, a sor ezt mondja, nem „gyors átfutást".
- **A forrás cellája konkrét**: dokumentum-cím + rovat („Project time"), e-mail dátummal,
  meeting dátummal. A „Drive-on van valahol" nem forrás.
- **A szerkesztő szava is forrás**: de dátummal, és a kész-jelentésben látszania kell,
  hogy nem dokumentumból jött.
- **A mai lap is forrás, de csak arra, hogy MI ÍRTUK**: nem arra, hogy ma is igaz. Egy
  számot a saját oldalunkról élő tényként átemelni ugyanaz a hiba, mint kitalálni: a sor
  mehet a táblába, de a `jóváhagyott?` cellája addig üres, amíg meg nem erősítik.
- **Megbízó-utalás és idézet KÜLÖN tábla**, a `hangnem` skill szabálya szerint. ⚠ A friss
  tulajdonosi döntés szerint megbízó **néven nem szerepel**, a tábla azt rögzíti, hogy a
  szövegben álló utalás megfelel-e a cégtípus+helyzet alaknak. Az üres
  jóváhagyott lista (a `szabalyok` válaszában) azt jelenti: minden nevesítésre kérdezni kell.
- **Belső konklúziót ne publikálj.** Ha egy forrás-rovat a mi saját, kritikus jegyzetünk, a
  táblába úgy kerül, hogy `forrás: belső, NEM publikálandó`.
- **Ami a táblában nincs, az a szövegben nem szám.** Ha a szerkesztő számot kér és nincs,
  a szövegbe pontos, szám nélküli mondat megy, és a lap „Amit NEM tudunk" rovatába a
  kérdés.

## Mit csinálsz vele írás közben és után

1. Írás közben **csak** a Tények tábla sorait használod konkrétumként.
2. A számhoz oda kell tudnod írni, MI MÉRTE (2. vasszabály), a forrás cellája ezt adja,
   szó szerint. ⚠ Szerver-oldali fedezet-ellenőrzés ma nincs; ez a tábla az egyetlen fedezet.
3. A `tartalmi-review` subagentje ezt a lapot kapja mércének: ami rajta van, MEGALAPOZOTT;
   ami nincs, MEGALAPOZATLAN.
4. A `kesz-jelentes` „forrás-fedezet" rovata a lapból számol: hány számszerű állítás van a
   cikkben, hány áll a lapon, és melyik nem.

## Amit ez NEM bizonyít

A lap a **forrás meglétét** rögzíti, nem az igazságát. Ha a Drive-adatlap téved, a cikk is
téved, de akkor legalább látszik, honnan jött. A szerkesztő ezt a lapot tudja ellenőrizni;
egy bekezdést nem.
