---
name: hirdetes-elemzes
description: „Hogy mentek a hirdetéseink?”, „hova tegyük a keretet?” A Meta Hirdetéskezelőből letöltött jelentésből elemzés és javaslat. A keretet a szerkesztő állítja át, a saját felületén.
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

# Hirdetés-elemzés: a Meta-jelentésből javaslat, a döntés a szerkesztőé

A szerkesztő letölti a hirdetései jelentését a Meta Hirdetéskezelőből, és beteszi a mappájába. Te elolvasod,
megmondod, mi ment jól és mi nem, és javaslatot írsz arra, mit érdemes leállítani, átírni vagy több pénzzel
futtatni. A hirdetési fiókhoz nem nyúlsz. A keretet, a célzást és a leállítást a szerkesztő végzi el a
Hirdetéskezelőben, ha egyetért.

## 0. Mi igaz most

- A Studio nem látja a hirdetési fiókot, és ebben a skillben nincs kapcsolat a Metához. Csak abból dolgozol, ami
  a mappában van.
- A szerkesztő a Hirdetéskezelő Jelentések lapján választja ki az időszakot és az oszlopokat, és az Exportálás
  gombbal tölti le a fájlt. Az Excel-fájl is jó, de a CSV formátumot biztosan el tudod olvasni.
- Először a `kozossegi/beallitasok.md` fájlt olvasod el, ha megvan. A Tiltott állítások és a Hang szakasz az
  átírt hirdetésszövegekre is vonatkozik.
- Chatben is működik, ha a szerkesztő csatolja a fájlt. A jelentést és az elemzést Coworkben a mappába mented.

## 1. Mit nézel meg a jelentésben

Az oszlopokat a fejlécük alapján ismered fel, magyar vagy angol nyelvű Hirdetéskezelőből is. Ezeket keresed:

| mit | a fejléc szokásos neve |
|---|---|
| kampány, hirdetéssorozat, hirdetés | Kampány neve, Hirdetéssorozat neve, Hirdetés neve |
| időszak | A jelentés kezdete, A jelentés vége |
| költés | Elköltött összeg |
| megjelenés, elérés, gyakoriság | Megjelenések, Elérés, Gyakoriság |
| kattintás | Linkkattintások, CTR, CPC |
| eredmény | Eredmények, Eredményenkénti költség |

Ha egy oszlop hiányzik, megmondod, melyik, és hogy mit nem tudsz emiatt megítélni. Hiányzó számot nem
becsülsz meg.

## 2. Az elemzés

Az elemzést a `kozossegi/hirdetes-elemzes-<dátum>.md` fájlba írod, ebben a sorrendben:

1. **Az időszak és a költés összesen**, a jelentés pénznemében, a fájlból szó szerint.
2. **Hirdetésenként egy sor**: költés, eredmény, eredményenkénti költség, átkattintási arány és gyakoriság. A sorrendet az
   eredményenkénti költség adja, a legolcsóbbal kezdve.
3. **Ami jól ment, és ami nem.** Minden állítás mellé odaírod, melyik szám mondja.
4. **Javaslatok**, legfeljebb öt. Mindegyikben benne van, mit tegyen a szerkesztő, melyik hirdetéssel, és
   melyik szám miatt. Például: a 2. hirdetés eredményenkénti költsége háromszorosa az 1.-nek, ezért érdemes
   leállítani, és a keretét az 1.-re tenni.

Hüvelykujjszabályt használhatsz, de akkor annak nevezed. Ilyen például, hogy a 3 fölötti gyakoriság mellett a
közönség gyakran megunja a hirdetést. Ha kevés az adat, például egy hirdetésnek tíz alatt van az eredménye, azt
mondod, hogy ebből még nem lehet dönteni.

Ha a szerkesztő kéri, a gyengén teljesítő hirdetésekhez új szöveget írsz az `esemeny-kampany` skill hirdetési
szabályai szerint, és odaírod, melyik régi szöveget váltaná.

## 3. Tények

- Minden szám a jelentésből jön. Nem számolsz ki olyat, amihez hiányzik az adat, és nem vetíted előre, mennyi
  eredmény jönne több pénzért.
- Nem ígérsz eredményt, és nem írod, hogy egy változtatás biztosan olcsóbb lesz.
- Konkrét új keretösszeget csak akkor írsz, ha a szerkesztő megadta, mennyit szán rá. Akkor is a meglévő
  hirdetések arányában javasolsz, nem új összeget találsz ki.
- A jelentésben lévő személyes adatot, ha van benne, nem másolod át az elemzésbe.

## 4. Jóváhagyás

1. Mutasd meg az elemzést, és az `AskUserQuestion` eszközzel kérdezd meg, melyik javaslattal ért egyet.
2. Amivel egyetért, azt a szerkesztő maga állítja be a Hirdetéskezelőben. Írd le neki lépésenként, hol találja.
3. Az elemzés fájljában a javaslat mellé csak az ő szavára írod oda, hogy „elfogadva” vagy „elvetve”.

## 5. Amit nem csinálsz

- Nem lépsz be a Hirdetéskezelőbe, és nem kérsz hozzá belépési adatot vagy kulcsot.
- A keret, a célzás és az ütemezés a szerkesztő kezében marad. Hirdetést sem indítasz el, sem állítasz le.
- Nem ígérsz automatikus hirdetéskezelést. Ha a szerkesztő rákérdez, ennyit mondasz: ez a menet most a
  letöltött jelentésből dolgozik.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
