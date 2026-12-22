---
name: tartalmi-review
description: Adverzáriális tartalmi review draft szövegen, kitalált konkrétum, nevesített megbízó, üres állítás, AI-slop. ⚠ Ma nem érhető el; a szerkezeti mérés fut (`cikk_audit`).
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

# Tartalmi review: a szerver módszere, a te modelledben

A review **adverzáriális**: az alapállás a szkepszis, és nem az írója futtatja a saját
kontextusában. A módszer szövege viszont **nem ezé a lapé**, a szerveré, és ide **generálva**
kerül, hogy ne öregedjen külön.

## A SZERKEZETI audit FUT: az ADVERZÁRIÁLIS review nem

⚠⚠ **Ez a lap 2026-09-24-én azt mondta, hogy a szervernek „nincs pontozója", és hogy a
`studio-native-articles` change „nem indult el". MINDKETTŐ ELAVULT**, a change megépült.
Ez a szakasz a JAVÍTOTT mérés, és a tanulság is idetartozik: egy MÁSIK repó állapotát kézzel
hordozó mondat napok alatt hazugsággá válik.

**Ami MA MEGVAN a szerveren**:

- **determinisztikus SZERKEZETI audit**, nevesített megállapítás-kódokkal és egy tájékoztató
  pontszámmal. Modellt nem hív, tehát ugyanarra a szövegre ugyanazt mondja.
- **hangnem-kapu** szólistákkal: önhivatkozás, szuperlatívusz, AI-slop fordulat, ígéret,
  helykitöltő.
- **szerkezeti szerződés**, amit a szerver a tool-leírásába interpolál.

⚠ **A pontszám NEM blokkol**, és a publikálás továbbra is a szerkesztő igenjén múlik.

**Ami MA SEM létezik:** adverzáriális, modell-alapú tartalmi review-prompt. Az audit a
SZERKEZETET méri, nem a gondolatot, a „válasz-első nyitás" és a „téma-sodródás" nála PROXY,
jelzés és nem ítélet.

Következmény, és nincs kerülőút:

- A generált szakasz lent **ÜRES**, mert a GENERÁTORA nem létezik. Nem hiba, hanem a mai
  állapot hű képe, és a `generalt-szakasz` kapu meg is védi az ürességét.
- **Ne írj ide módszert kézzel.** Egy pluginba írt review-prompt minden klónban külön
  avulna el, és kimondott nem-cél, hogy a pontozás a pluginba kerüljön.
- Ha a szerkesztő ADVERZÁRIÁLIS review-t kér, a válasz: **„az adverzáriális review nem
  futott, a szerver szerkezeti auditja igen, és ez nem ugyanaz."** Ez a mondat a
  `kesz-jelentes` 4. rovatába is így kerül.
- ⚠ **Nincs sikerjelentés proxy-jelből.** Az, hogy a szöveg „nem hibázott", nem mérés, és
  az sem, hogy a szerkezeti audit zöld.

## Amit MA IS megtehetsz: de nem nevezed review-nak

A 2. és 3. vasszabály gépi fele ma is fut, és a `forras-lap` ma is mérce:

1. **Forrás-fedezet.** Számold meg, hány számszerű állítás van a szövegben, és hány áll a
   forrás-lapon forrással. A különbség a lista. Ez nem review, ez számolás, és pont ezért
   megbízható.
2. **A kapu.** A szerver cikk-kapuja megállítja a nevesített, jóvá nem hagyott megbízót, a rejtett
   karaktert, a kitalált kép-URL-t. Olvasd ki a válaszából, mit utasított el. ⚠ Ha a `szabalyok`
   figyelt listája üres, a megbízó-figyelés tétlen, mondd ki.
3. **A 4. vasszabály tesztje.** Mondatonként: ha levehető róla a szám és semmit nem veszít,
   dísz. Ezt te magad is végig tudod vinni, és a `kesz-jelentes` 8. rovatában odaírod, hogy
   ez nem adverzáriális review volt, hanem a saját olvasatod.

## Ha majd lesz módszer: így futtasd

1. **Akkor, amikor a szerkezet már rendben van.** A review a TARTALMAT nézi, nem a vázat.
2. **Külön kontextusban.** Indíts subagentet, és add át neki a módszert + a szöveget + a
   **forrás-lapot**. Az adverzáriális jelleg feltétele, hogy a review-oló ne az legyen, aki
   írta, a saját szövegedet a saját kontextusodban nem tudod szkeptikusan olvasni.
3. **A forrás-lap a mérce.** Ami rajta forrással áll: MEGALAPOZOTT. Ami nincs rajta:
   MEGALAPOZATLAN, akkor is, ha hihetően hangzik.
4. **Az eredmény a `kesz-jelentes` rovatába megy**, állításonként.

<!-- generalt:kezdet: forrás: az oldal weboldal-tára: src/lib/studio/cikk-audit.ts + cikk-szerzodes.ts; NE SZERKESZD KÉZZEL -->

*(Üres. A GENERÁTOR még nem létezik, lásd fent. Ezt a szakaszt a generátor tölti fel;
kézzel beleírt szöveget a következő generálás elmos.)*

<!-- generalt:vege -->

## Amit ez NEM ad

- **Nem ír vissza semmit.** Az eredmény a kész-jelentésben él, és a szerkesztő olvassa.
- **Nem helyettesíti a forrás-lapot.** A review azt mondja meg, mi NEM áll meg; a forrás-lap
  azt, mi ÁLL. A kettő együtt zár, és ma csak az egyik létezik.
