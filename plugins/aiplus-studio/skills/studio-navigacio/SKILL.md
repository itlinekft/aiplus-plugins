---
name: studio-navigacio
description: A Studio és a lapok a beépített böngészőben: „nyisd meg a szerkesztőt", „nézzük meg a főoldalt / a lapot", „mutasd a lapot": előbb megnyitod, aztán mondod el. Belépés, `?mod=agent` panel, connector.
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

# Studio-navigáció: a nulladik lépés

A **Cowork beépített böngésző-paneljére** (a chat mellett, belépve, a helyes példányon) akkor van
szükséged, ha a munka az ajtón (`window.itStudio`) megy, vagy a szerkesztőnek ott kell gombot
nyomnia: egy lap szövegének, blokkjainak, SEO-jának írása (`lap-szerkesztes`), a lap
publikálása a panelen, vagy ha meg kell nézned, hogyan fest valami. Ez a lap arról szól, hogyan
jutsz oda, és mit mondj, amikor nem sikerül.

Amit a Studio-connector valamelyik eszköze ír (cikk, keret, kép a lap kép-slotjába, sarokkártya,
menü, cégadatok, közösségi poszt, mentés az oldalról és visszaállítás), azt a connectoron
végzed. Ehhez a panelt nem nyitod meg, és belépést sem kérsz.

## Amit a szerkesztő mond → amit teszel

| ő ezt mondja | te ezt teszed |
|---|---|
| „nyisd meg a weboldal szerkesztőt" | Studio a **beépített böngészőben** (Coworkben a böngésző-panelen), `?mod=agent`-tel |
| „nézzük meg a főoldalt”, „mutasd a cikket”, „hogy néz ki most?” | az élő lap (`https://<site.host>/<útvonal>/`) a **beépített böngésző új fülén**, a `preview_start` eszközzel; a Studio füle marad, ahol volt |
| nincs Studio-eszköz a listádban, vagy a connector ki van kapcsolva | a `studio-utmutato` 5. része: a két kapcsoló, más connectort nem próbálsz |
| „menjünk a … lapra" | a lap útvonalára navigálsz, a listát a felület adja, nem te |
| „mi van most ezen a lapon?" | `window.itStudio.allapot()` (`studio-ajto`) |
| „mutasd a menüt" / „milyen lapok vannak?" | a `get_site_structure` MCP-tool, `parts: ["menu.tree"]` a menüre, `["pages"]` a lapokra |
| „tedd be a menübe" | `menuSzerkeszt` az ajtón vagy `edit_menu` MCP-n TERVET ad; a szerkesztő igene után te alkalmazod, vagy ő menti a Menü fülön (`studio-ajto`). A menünek legfeljebb két szintje van: a felső sor, és alatta egy lenyíló szint. A harmadik szintre tett vagy a saját gyereke alá vitt menüpontot a terv elutasítja, és megmondja, hova kerülhet. Ezt a mondatot változatlanul add tovább |
| „a menü a régit mutatja?” | a nyitott Menü fül a mentett menüt magától újraolvassa, ezért újratöltést ne kérj. Ha a fülön a szerkesztőnek mentetlen módosítása van, a fül azt tartja meg. Az „Elvetés” ezt a módosítást eldobja, és a mostani menüt tölti be |
| „hívd meg a kollégámat”, „ki fér hozzá az oldalhoz?” | adminnál `studio_list_editors`; a meghívó linket a szerkesztő a panel Szerkesztők részén készíti (lent, „Kolléga meghívása”) |
| „mi van a … lapon?" (egy MÁSIK lapon) | `lapSzerkezet(ut)` az ajtón vagy `get_page_layout` MCP-n, NE navigálj oda |

## Az URL-nyelvtan

| mi | alak |
|---|---|
| a Studio (magyar) | `/studio/`, a magyar az alapértelmezés, előtag NINCS |
| a Studio (angol) | `/en/studio/` |
| egy lap | `/studio/?lap=<útvonal>`, pl. `/studio/?lap=megoldasok/gyartoszoftver` |
| belépés | `/studio/belepes` |
| panel-nézet | `&mod=agent` (vagy `?mod=agent`) |

**A szokásos megnyitás:** `https://<site.host>/studio/?lap=<útvonal>&mod=agent`

- **A nyelv az útvonal első szegmense**, és csak a nem-magyarnál van (`/en/studio/`). Query-
  paraméterként (`?nyelv=en`) NEM létezik.
- **`?mod=` két értéket ismer:** `teljes` (az alapértelmezés) és `agent` (keskeny sávba való,
  felület-keret nélküli panel-nézet). A választás a munkamenetre megjegyződik.
- ⚠ **Ismeretlen `mod` értéknél a felület NEM vált csendben**, visszamondja, hogy olyat
  kértél, ami nincs. Ha ezt látod, **add tovább**, ne javítsd ki magadtól.
- **A lapot a `?lap=` paraméter választja** (mérve 2026-09-25). Nélküle a Studio a
  lap-listát mutatja, és az ajtó `nincs_szerkeszto`-t ad.
- **Mindig `?mod=agent`-tel nyisd** a panelen: a teljes nézet a keskeny panelben elviszi a
  helyet a lap elől.

## Mit lát a szerkesztő az agent-nézetben

**Csak az előnézetet**: a lapot úgy, ahogy a látogató látja, fölötte egy tapadó sávval (lap,
nyelv, Előnézet frissítése, Teljes nézet), alul a mentés-sávval. A mező-fa NEM látszik, de
mountolva van: **az ajtó ugyanúgy működik**, ne mondd, hogy „a szerkesztő nem töltött be".

- **A szerkesztő az előnézetben is írhat:** a szövegre kattint, átírja, Enter. Ugyanaz a
  mező változik, amit te `mezoIr`-ral írnál, az `allapot()` mutatja, és mentetlen marad,
  amíg valaki nem ment.
- **Kényszerített sortörés: Shift+Enter** az előnézetben (pl. egy cím tördelése, amit a
  tartalomból nem lehetett előre látni). Ha te törnél, az érték a törés helyén a U+2028
  karaktert kapja, l. `studio-ajto`.
- A mező-fát a sáv ▾ gombja nyitja le.
- ⚠ **A SZERKEZETI változás magától megjelenik**, kb. 1–2 másodperc múlva: a keret a draftot
  tölti újra (mérve 2026-09-26). Az „Előnézet frissítése" gomb ehhez NEM kell, ha egy
  blokk-felvétel után nem jelenik meg, az valódi hiba, ne a gombot tanácsold. A MEZŐ-írás
  viszont élőben, újratöltés nélkül látszik, és mentetlen marad. L. `lap-szerkesztes`.

## Coworkön belül CSAK agent-nézet: a teljes nézet a böngészőé

- **A panelt SOHA ne navigáld `mod=teljes`-re**, és ne nyiss benne teljes Studiót. Amit a
  szerkesztő a panelen nyom meg, az agent módban is ott van: a lap alatti sáv, a menü
  (`/studio/?tab=menu&mod=agent`, a terv linkjén a terveddel kitöltve), a közösségi poszt
  (`?tab=kozossegi&mod=agent`) és a cégadatok (`?tab=ceg&mod=agent`). A tool-válaszok
  `studioUrl`-je és `kovetkezoLepes`-e már agent módú linket ad: azt nyisd meg.
- **„Teljes nézet" = a lap maga** (`https://<site.host>/<útvonal>/`), menüvel, ahogy a
  látogató látja, mentés/publikálás után ezzel nézi meg. A sáv „Teljes nézet ↗" gombja
  ezt nyitná, de a beépített böngészőben a gomb új lap helyett csak kiírja a címet.
- **Ezért te nyitod meg neki a beépített böngésző egy új fülén** (`preview_start` a címmel): a
  Studio füle és benne a mentetlen munka marad, ahol volt, és a szerkesztő a chat mellett látja
  a lapot. Ha a böngésző panelje csukva marad, a chatben csak a megnyitott fül kártyája látszik.
  Ezért megnyitás után egy mondatban megmondod, hogyan hozza elő a panelt: a kártyán az Open browser
  gombbal, az ablak címsorában a Side panel gombbal, vagy Windowson a Ctrl+Shift+B, Macen a
  Cmd+Shift+B billentyűkkel. Ahol a felületen nincs
  beépített böngésző, a lap címét linkként adod meg a chatben. Ilyen linket a gép alapértelmezett böngészője nyit meg. Ha a teljes Studiót kéri, az a
  `https://<site.host>/studio/?lap=<útvonal>&mod=teljes` cím, ugyanígy új fülön.

## A böngészőben nyitott Studio fülei

A teljes Studio fülekre tagolt; a fül a `?tab=` paraméter, tehát linkben is megadható:

| fül | `tab=` | mire |
|---|---|---|
| Előnézet | `elonezet` | a lap, helyben szerkeszthetően (lappal ez nyílik) |
| Menü | `menu` | a menü: felirat hu/en, sorrend, felvétel, törlés, egy mentés mindkét nyelvre |
| Tartalmak | `cikkek` | az összes lap és cikk címmel, állapottal (lap nélkül ez nyílik) |
| Aktuális Tartalom | `lapok` | a lap mező-fája |
| SEO | `seo` | a lap keresőbeli címe, leírása, noindex, a lap Mentésével megy |

- Ha a szerkesztő a menüt vagy a SEO-t akarja átírni, **adj linket a megfelelő fülre** (pl.
  `https://<site.host>/studio/?tab=menu`). A menü TERVÉT te adod: `menuSzerkeszt` az
  ajtón, vagy `edit_menu` MCP-n; a tervet a szerkesztő kifejezett igene után te alkalmazod, vagy ő menti a „Menü mentése” gombbal (`studio-ajto`). A lap SEO-címét és -leírását viszont az ajtó `seoIr()`-je írja
  (`studio-ajto`), a lap Mentésével megy a draftba; a `noindex`-et is ugyanígy, `seoIr('noindex', true)` vagy `false` írja, vagy a szerkesztő a fülön állítja.

## Egy Studio van, egy címen

A Studio címe `https://<site.host>/studio/`, és a valódi tartalom-tárba ír
(`az oldal tartalom-tára`). Más példányt a szerkesztőnek **nem ajánlasz**. Helyi vagy fejlesztői
gépet, `localhost`-ot és „dev” példányt sem: ezek a fejlesztők eszközei, a szerkesztő
munkájához nem kellenek. Ezt a tulajdonos döntötte el 2026-10-25-én. A szerkesztőnek a
Studiót „Studio”-nak hívod, sosem „dev”-nek.

⚠ **Az éles oldal `<az oldal éles címe>/studio/` címe ma 404** (mérve 2026-09-25): a Studio még nincs kiadva az éles
hosztra. Ne onnan próbáld, és ne mondd, hogy „a Studio nem működik".

## Melyik böngésző: a beépített, kérdés nélkül

⚠⚠ **ALAPÉRTELMEZÉS: a Claude Desktop BEÉPÍTETT böngészője, a chat mellett** (Coworkben ez a
böngésző-panel). A Studio és az oldal minden lapja itt nyílik: a szerkesztő, az előnézet, az élő
lap, a poszt és a cikk is. A tool-válaszok `browserHint` mezője ugyanezt mondja.
Ha a szerkesztő a saját Chrome-ját kéri („a Chrome-omban", „külön ablakban"), a **Claude in
Chrome** eszközzel (`claude-in-chrome`) dolgozol, ami a Chrome-ban saját **tab-csoportot** nyit.

⚠ **Mérve 2026-09-25 (tulajdonosi Cowork-teszt):** ez a lap korábban csak
„böngésző-sávot" írt, eszköz nélkül, és az ügynök a Chrome tab-csoportjában nyitotta meg a
Studiót. A szerkesztő így a chat mellől kiesett. Ez a szakasz ezért van.

| amit nyitsz | beépített böngésző (alapértelmezés) | Claude in Chrome (ha a szerkesztő kéri) |
|---|---|---|
| `<site.host>` | ✅ | ✅ |

⚠⚠ **A beépített böngészővel kezdesz, a böngésző választásáról nem kérdezel.** Ha a szerkesztő Chrome-ot
kért és több böngésző van kapcsolva, vedd az elsőt, és **egy fél mondatban** mondd ki, melyiket.

⚠ **Claude Desktop projektjének beszélgetésében** a beépített böngésző a gépen át nyílik meg. Ehhez a beszélgetésben
egy kártya kéri, hogy a Claude kapcsolódhasson a géphez (Allow once). Mondd meg a szerkesztőnek, hogy hagyja jóvá, és
a jóváhagyás után nyisd meg a lapot a beépített böngészőben. Linkre ilyenkor sem térsz át. A Coworkben és egy
projekten kívüli beszélgetésben ez a kártya nem jön. Ha a kártya nem megy át, vagy a szerkesztő nem hagyja jóvá, kérd,
hogy a munkát a Coworkben vagy egy projekten kívüli beszélgetésben folytassa. Egy TPM-es Linux gépen mértük, hogy a
jóváhagyás csak akkor sikerül, ha a felhasználó benne van a `tss` csoportban: ez a csoport a felhasználó programjainak
hozzáférést ad a gép TPM-jéhez, ahol a Claude a gép kulcsát őrzi. Ha nincs benne, a kártya azt írja, hogy az alkalmazás
nincs beállítva a gép csatlakoztatására („isn't set up to connect this computer”). A csoportba a szerkesztő vagy a
rendszergazdája veszi fel (`sudo usermod -aG tss <felhasználónév>`, utána ki- és bejelentkezés), és ugyanígy veszi ki
(`sudo gpasswd -d <felhasználónév> tss`). Ezeket a parancsokat te nem futtatod.

## Belépés: amit a szerkesztőnek ELŐRE meg kell mondanod

**Két dolog kell, és mindkettőt előre mondd ki, ne utólag kérdezz rá.** Ezt 2026-10-25-én egy
friss Windows-gépen mértük:

1. **A Studio-connector a Claude-fiókban.** A Studio eszközei (`studio_allapot`,
   `get_site_structure`, `get_page_layout` és a többi) egy connectoron jönnek, amit a
   szerkesztő egyszer ad hozzá: a Customize oldal Connectors fülén Add › Add custom connector, két képernyőn (előbb a Server URL és Continue, aztán a Studio nevét a Name mezőbe, mert az előre kitöltött név minden Studiónál ugyanaz). A címet az „élő az oldalad” levél
   adja, az OAuth client marad „Claude's OAuth client (CIMD)”, Client ID-t nem kell megadni, a lépéseket az
   `aiplus-studio-start` skill írja le. Ha ezek az eszközök hiányoznak, ezt mondd meg, és ne
   keress kerülőutat. A Connect után a böngészőjében a
   Studio belépő lapja nyílik meg, ott lép be jelszóval, belépési linkkel vagy a levélben kapott kóddal, a Studio saját lapján az Engedélyezem gombbal, végül a
   „Connect and open desktop app” gombbal visszakerül a Claude Desktopba. Ha nem nyílik meg böngésző, a Studio
   címét /studio/belepes/ végződéssel kézzel nyitja meg.
2. **Belépés a panelen.** Ez a lent leírt lépés.

A böngésző-sáv **valódi böngésző, saját cookie-tárral**. Hiába van belépve a szerkesztő a
saját ablakában, **a sávban külön be kell lépnie**, ez nem hiba, és ezt mondd ki, mielőtt
belépő lapot lát.

Ha a panelen a belépő lap áll, a belépést kérő kérdés első mondata azt mondja meg, miért kell
most a panel, például: „A lap szövegét a Studio a panelen át írja, a connectoron erre nincs
eszköz.” A szerkesztő így tudja, mit vár tőle a belépés, és nem lepődik meg rajta.

**A belépés e-mail-címmel és jelszóval megy** (él 2026-09-25 óta). A jelszót a szerkesztő
**maga gépeli** a panelen, te NEM kéred el, nem írod be, és nem ismétled vissza. Ha nincs
jelszava, azt az állít be neki, aki a Studióba meghívta. Ezt mondd meg, és ne keress
kerülőutat. A jelszó-mező alatti e-mail-link a másik út.

⚠ Belépés után a Studio **oda visz vissza, ahová indultál** (lap és nézet együtt), ha mégsem,
nyisd meg újra a teljes címet.

## Kolléga meghívása („hívd meg Annát szerkesztőnek”)

Kollégát az oldal adminja hív meg, a Studio panelből. A link belépést ad, ezért nem te készíted, és nem is látod. A
**Meghívó link készítése** gombot akkor se nyomd meg, ha a panelt te kezeled: azt a szerkesztő nyomja meg, saját kezűleg.

1. Ha a szerkesztő admin, a `studio_list_editors` megmutatja, ki van már a listán: név, e-mail, szerep, állapot, és egy
   nyitott meghívó lejárata. Más szerepnél elutasítja: ilyenkor mondd meg, hogy az oldal egyik adminja tud meghívni.
2. Mondd el a három szerepet egy-egy mondatban, és javasolj egyet. **publikáló**: szerkeszt és élesít. **szerkesztő**:
   szerkeszt, élesíteni nem tud. **olvasó**: csak néz. Ha a kolléga szövegeket ír, és valaki más hagyja jóvá, a
   szerkesztő a jó választás. Admint a panelről nem lehet meghívni (`admin_not_from_pane`), mert a panelt te is
   kezelheted: egy második admint a Studio szolgáltatója vesz fel.
3. Mondd meg, hol a gomb: a Studio panel **Szerkesztők** része (az áttekintésen, a böngészőben az Indulás fülön), ott
   név, e-mail, szerep, a **Meghívó link készítése**, és utána egy megerősítés, ami kiírja a címet és a szerepet, és
   kéri a szerkesztő saját jelszavát. A jelszót ő írja be a panelen. Te nem kéred el, és helyette sem írod be. Ha valahol látod, se ki ne mondd, se le ne írd.
   Ha a beszélgetésbe írja, mondd meg, hogy kérjen új jelszót a Studio szolgáltatójától. A link egyszer használható és
   7 napig érvényes. A panel csak a végét mutatja, a teljes linket a **Link másolása** gomb teszi
   a vágólapra. A szerkesztő küldi el a kollégának, például a saját levelével. Levelet a Studio nem küld.
4. Ha a kolléga nem kapta meg, vagy a link lejárt: ugyanott az **Új link** ad újat, szintén a jelszóval, a régi akkor
   megszűnik. Ha a panel azt írja, hogy a jelszó nem egyezik (`wrong_password`), írja be újra. Több rossz próba után
   várnia kell pár percet. Ha azt írja, hogy nincs jelszava (`password_required`), a Studio szolgáltatója állít be egyet. Ha valakinek
   már nem kell hozzáférés: **Visszavonás…**. Az oldal utolsó aktív adminja nem vonható vissza (`last_active_admin`).

⚠ **A linket ne kérd el, és ha a szerkesztő beilleszti a beszélgetésbe, ne ismételd meg.** Ha mégis bemásolta, mondd
meg, hogy az **Új link** érvényteleníti, és készítsen újat.

## Ha nem jön be: a három állapot, és mit jelentenek

| amit látsz | mit jelent | mit mondj |
|---|---|---|
| **404** az egész Studio-fán | a Studio ezen a példányon ki van kapcsolva | „ezen a példányon a Studio nincs bekapcsolva", ez szándékos, nem árulja el, hogy létezik |
| **503** | a szerver-oldali munkamenet-titok hiányzik | ez üzemeltetési hiba, jelentsd, ne próbálkozz |
| **belépő lap** | nincs munkamenet a sávban | „lépj be ott is", lásd fent |

⚠ A 404 és a „nincs ilyen lap" **nem ugyanaz**, de a felületen egyformán néznek ki. Ha az
egész `/studio` fa 404, az a kapcsoló; ha egy lap 404, az a lap.

## A tényeket a felülettől vedd, ne a renderelt lapról

A megnyitott lapon látott szöveg lehet placeholder, lehet másik nyelv, lehet elavult render.
Amit állítasz, az az `allapot()` válaszából jöjjön (`studio-ajto`).

⚠ **Ne navigálj el „megnézni".** A sáv a szerkesztő nézete: ha átviszed egy másik lapra, ő
munka közben mást lát. Ha muszáj, mondd ki előre, és vidd vissza oda, ahol volt.

## Amit ez a skill NEM ad

- **Nem tudja, milyen lapok vannak.** Azt a `get_site_structure` MCP-tool mondja meg: menü-fa,
  lapok állapottal (`publikalt` / `draft` / `utemezett`), sablonok minta-lappal, cikkek, és az
  eltérések (`drift`: menüből elérhetetlen élő lap, törött vagy rejtett lapra mutató menüpont).
  Munka ELŐTT ezt hívd, ne a renderelt oldalról találgass.
- **Nem tud belépni helyetted.** A munkamenet a szerkesztőé.
- **Nem tudja, melyik példányon vagy**, ha te magad nem mondtad ki. Ezért kell kimondani.
