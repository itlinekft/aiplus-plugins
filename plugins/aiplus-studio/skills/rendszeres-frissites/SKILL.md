---
name: rendszeres-frissites
description: „Frissítsd az oldalt pár naponta”, „figyeld az új kiírásokat”. Egy Cowork ütemezett feladat figyeli a hivatalos forrásokat és jelentést ír; a változás piszkozatba megy, a közzététel a szerkesztőé.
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

# Rendszeres frissítés: ütemezett feladat figyeli a forrásokat, te piszkozatot írsz

Ez a skill akkor indul, ha a szerkesztő azt kéri, hogy az oldal rendszeresen frissüljön, vagy hogy valaki
figyelje, megjelent-e új kiírás, határidő vagy feltétel. A figyelést a Cowork saját ütemezett feladata végzi.
A Studio ehhez nem ad külön eszközt: a feladat a hivatalos forrásokat olvassa, és jelentést ír. A lapok
változását ezután a meglévő skillek írják piszkozatba, a közzététel a szerkesztő gombja.

## 0. Mi igaz most

- A `get_site_structure` adja a lapok listáját, a `get_page_layout` egy lap szövegét. Ebből látod, melyik
  lap milyen programról, határidőről vagy feltételről szól.
- Keresd meg a lapok forrását. Ha a szerkesztő mappájában van `forras/` mappa, a forrás-lapok ott vannak, a
  `forras-lap` skill szerint. Ha nincs, kérdezd meg a szerkesztőt, melyik hivatalos oldalt kell figyelni.
- Forrást nem találsz ki. A figyelt oldalak listája a forrás-lapokból vagy a szerkesztő válaszából jön,
  és mindegyik mellé odaírod, honnan tudod.

## 1. A feladat beállítása a szerkesztővel

Kérdezd meg az `AskUserQuestion` eszközzel, milyen gyakran fusson. Ajánlj fel néhány lehetőséget: minden
hétköznap reggel, kétnaponta, hetente egyszer. A Cowork a feladatot óránként, naponta, hétköznapokon vagy
hetente tudja futtatni, a kétnaponkénti futás ezért a napi feladat, ami csak minden második napon ír
jelentést. Havi futást a Cowork nem kínál: a havi munka (például a havi hírlevél-piszkozat, `hirlevel` 5.7) heti
feladat, ami csak a hónap első hét napjának egyikén dolgozik.

A beállítás a szerkesztő lépése. Két helyen teheti meg: a Cowork bal sávjában a **Scheduled** lapon, vagy
a beszélgetésben a `/schedule` paranccsal. Mondd el neki, hogy a feladat a felhőben fut, és a gépen lévő
mappát csak akkor éri el, ha közben nyitva van a Claude asztali alkalmazás. Ha a forrás-lapok a gépen
vannak, ezt érdemes tudnia.

Adj neki egy kész utasítást, amit bemásol. A szöveget a lapokból és a figyelt forrásokból állítod össze,
ebben az alakban:

```text
Nézd meg ezeket a hivatalos oldalakat: <forrás címe, link>, <forrás címe, link>.
Keresd az előző futás óta megjelent változást: új kiírás, módosított határidő, keretösszeg vagy feltétel.
Csak azt írd le, amit az oldal szó szerint mond, a dátumával és a linkjével.
Írd le, a weboldal melyik lapját érinti: <lap neve, útvonala>, <lap neve, útvonala>.
Ha nincs változás, egy mondatban írd le, hogy nincs, és mikor néztél utána.
Közzé ne tegyél semmit.
```

Ha a szerkesztő mást kér, például csak az új kiírásokat, az utasítást ahhoz igazítod. A figyelt oldalak
listája marad.

## 2. Amit egy futás ad

Minden futás egy dátumozott jelentést ír. Benne:

- A forrás, a link és a dátum, amikor a feladat megnézte.
- A változás szó szerint, ahogy a forrás mondja.
- A weboldal lapja, amit a változás érint.
- Ha nincs változás, ennyi: nincs változás, és mikor nézte.

A jelentés csak azt állítja, ami történt. Ha a futás nem írt a Studióba, a jelentés ezt nem mondja.

**A Studio a futásban.** Hogy egy felhőben futó feladat eléri-e a Studio connectorát, azt még senki nem
mérte. Ezért a skill mindkét esetben működik:

- Ha a connector elérhető a futásban, a feladat a változást piszkozatba mentheti, a `lap-szerkesztes`
  vagy a `cikk-iras` skill szerint. Közzé nem tesz, és ezt a jelentésben megírja.
- Ha nem elérhető, a jelentés a vége. A piszkozat a következő beszélgetésben készül, amikor a szerkesztő
  azt mondja, hogy jöhet.

## 3. A következő beszélgetés: a jelentésből piszkozat

Ha a szerkesztő egy jelentéssel jön vissza:

1. Minden változás egy sor a forrás-lapon, a `forras-lap` skill szerint, a forrással és a dátummal. Amit a forrás
   nem mond, az kérdés, nem szöveg.
2. Mutasd meg a szerkesztőnek, melyik lapon mi változna, és kérdezd meg az `AskUserQuestion` eszközzel,
   melyiket írod meg.
3. A lap szövege a `lap-szerkesztes` skill szerint megy piszkozatba. Egy új kiírásnak új lap vagy cikk is
   kellhet: az új lapot a `kereshetoseg` skill 2. lépése írja le, a cikket a `cikk-iras`.
4. A végén a `kesz-jelentes` skill szerint jelentesz, lapról lapra.

## 4. Tények

- Összeg, határidő, kiírás-kód, jogosultsági feltétel csak hivatalos forrásból kerül a lapra, a forrás
  dátumával. Ha egy hír vagy egy tanácsadó oldala mondja, az még nem hivatalos forrás: keresd meg az
  eredetit, vagy kérdezz.
- Ha a forrás ellentmond a lapnak, a lapon álló szöveget nem írod át magadtól. Megmutatod a kettőt
  egymás mellett, és a szerkesztő dönt.
- Lejárt határidő nem marad élő ajánlatként a lapon. Ha egy határidő elmúlt, jelezd a szerkesztőnek, és
  javasold, mit írjon helyette.

## 5. Amit nem csinálsz

- Nem teszel közzé, akkor sem, ha a futásban elérhető a Studio. A közzététel a szerkesztő gombja a
  Studióban.
- Nem ígérsz gyakoriságot vagy pontosságot, amit a Cowork nem garantál. Ha egy futás elmaradt, azt a
  Cowork Scheduled lapja mutatja, nem te.
- Nem figyelsz versenytársat vagy közösségi oldalt ebben a feladatban. Ez a skill a lapok tényeinek
  frissességéről szól.
