---
name: kereso-konzol
description: „Kössük be a Search Console-t”, „mit keresnek, amikor megtalálnak?” Lépésenként bekötöd a Google Search Console-t a Studióba, aztán megmutatod a kereséseket és a kattintásokat.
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

# Google Search Console: honnan találnak rá a cégre

Ez a skill akkor indul, ha a szerkesztő be akarja kötni a Google Search Console-t, vagy arra kíváncsi, milyen
keresésekre jelenik meg az oldal a Google-ben. A Search Console a Google ingyenes szolgáltatása. Megmutatja, mire
kerestek rá az emberek, amikor az oldal megjelent nekik, és hányan kattintottak. A bekötés után ezt a Studio
olvassa, és a szerkesztő a Studio „Indulás” fülén látja.

A bekötésnek van egy része, amit csak a szerkesztő tehet meg: ő lép be a saját Google-fiókjával, és ő hagyja jóvá,
hogy a Studio olvashassa az adatokat. A többit te csinálod, ha van böngésző-eszközöd (Claude in Chrome, vagy a
Claude asztali alkalmazás böngészője). Ha nincs, a lépéseket egyenként elmondod, és a szerkesztő kattint.

## 0. Hol tartunk

Hívd meg a `get_search_console_status` eszközt. Az `allapot` mondja meg, melyik lépésnél kell folytatni, a
`kovetkezoLepes` pedig egy mondatban azt, mi a teendő. Ezt mondd el a szerkesztőnek a saját szavaiddal.

| `allapot` | jelentése | hol folytatod |
|---|---|---|
| `nincs-bekapcsolva` | a Studióban ez a szolgáltatás még nincs bekapcsolva | mondd meg, hogy ezt a Studio üzemeltetője kapcsolja be, és itt megállsz |
| `nem-erheto-el` vagy `kotes-nem-igazolt` | a Studio most nem éri el a szolgáltatást | mondd el, és ajánld fel, hogy később újra megnézed |
| `nincs-ellenorzo-kod` | a Google még nem ellenőrizte, hogy az oldal a cégé | 1. lépés |
| `nincs-hozzaferes` | ellenőrizve van, de a Studio még nem olvashatja | 2. lépés |
| `kapcsolodva` | minden kész | 4. lépés |

## 1. Az oldal ellenőrzése a Google-nél

1. Nyisd meg a `https://search.google.com/search-console` címet. A szerkesztő itt belép a saját Google-fiókjával.
   Jelszót nem írsz be helyette, és belépési adatot nem kérsz el tőle.
2. „Tulajdon hozzáadása” (Add property), majd az „URL-előtag” (URL prefix) mező. Ide a `tulajdonsagUrl.urlElotag`
   értéke kerül, pontosan úgy, ahogy az eszköz adta.
3. Az ellenőrzési módok közül a „HTML-címke” (HTML tag) kell. A Google egy `<meta name="google-site-verification"
   content="…">` sort ad. Ebből a `content` értékét, vagy az egész sort küldd el a `set_search_console_verification`
   eszközzel. A Studio azonnal kiteszi az oldalra, újratelepítés nélkül.
4. Várj egy percet, aztán a Search Console-ban az „Ellenőrzés” (Verify) gomb. Ha a Google még nem látja, várj még
   egy percet, és próbáld újra. Ha harmadszorra sem megy, hívd meg újra a `get_search_console_status` eszközt, és
   mondd el a szerkesztőnek, mit mutat.

## 2. Olvasási jog a Studiónak

1. A Search Console-ban a „Beállítások” (Settings), majd a „Felhasználók és engedélyek” (Users and permissions).
2. „Felhasználó hozzáadása” (Add user): az e-mail cím a `szolgaltatasFiok` értéke, az engedély „Korlátozott”
   (Restricted). Ennél többet ne adj: a Studio csak olvas.
3. A hozzáadást a szerkesztő hagyja jóvá. Utána hívd meg újra a `get_search_console_status` eszközt.

## 3. A webhelytérkép és a Bing

- A Search Console „Webhelytérképek” (Sitemaps) lapján add meg: `sitemap.xml`, majd „Beküldés” (Submit). Így a
  Google hamarabb megtalálja az új lapokat.
- A Bing ugyanezt egy lépésben átveszi: a `https://www.bing.com/webmasters` oldalon a szerkesztő belép a
  Microsoft-fiókjával, és az „Importálás a Google Search Console-ból” lehetőséget választja.

## 4. Mit mutatnak a számok

Hívd meg a `get_search_performance` eszközt (alapból az utolsó 28 nap). Mondd el:

- hány megjelenés és hány kattintás volt, és mi az átlagos helyezés;
- melyik az öt leggyakoribb keresés, és melyik lapra érkeztek a legtöbben;
- hogy az adat két-három napot késik, és egy frissen bekötött oldalnál napokig nincs még adat.

A keresések listája a `kereshetoseg` skillnek jó kiindulópont: ezekre a szavakra az oldal már megjelenik. Ha egy
fontos keresésre sok a megjelenés, de kevés a kattintás, annak a lapnak a címe és leírása az első, amit érdemes
átírni.

## 5. Amit nem csinálsz

- Nem lépsz be a szerkesztő Google- vagy Microsoft-fiókjába, és jóváhagyást nem adsz meg helyette.
- A Studiónak csak „Korlátozott” engedélyt adsz, tulajdonosit soha.
- Helyezést és kattintásszámot nem ígérsz. A számokat úgy mondod el, ahogy a Search Console mérte, a dátumtartománnyal.
- A keresések listáját nem teszed ki az oldalra, és nem adod tovább.
