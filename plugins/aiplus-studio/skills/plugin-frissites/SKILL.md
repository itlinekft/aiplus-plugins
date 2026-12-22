---
name: plugin-frissites
description: „Friss a pluginom?", „van új verzió?", vagy ha a marketplace frissítése hibát ad, összeveti a plugin verzióját a Studióéval, és szó szerint megmondja a frissítés útját.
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

# A plugin frissítése

A szerkesztő pluginja a nyilvános AI+ marketplace-ről jön, és minden oldalhoz ugyanaz. A Claude Desktop magától **nem** szól, ha új
verzió van, és a hibaüzenete („Failed to add marketplace", „Couldn't check for updates") nem mondja meg,
mi a teendő. Ez a skill pótolja mindkettőt.

## Mikor

- A szerkesztő megkérdezi, friss-e a pluginja, vagy van-e új verzió. Ha azt is, melyik Studióhoz kapcsolódsz, a
  választ a lenti „Melyik Studió, és friss-e a plugin” rész szerint adod.
- A munkamenet elején egyszer, csendben. Ha le vagy maradva, egy mondatban szólsz, különben nem. A gépen
  semmi nem figyeli a frissítést, ezért ez az egyetlen hely, ahol a szerkesztő megtudja, hogy van újabb.
- Ha a szerkesztő a marketplace frissítésének hibáját hozza.
- Ha a szerkesztő kéréséhez olyan eszköz kellene, ami nincs meg neked (egy Studio tool vagy egy skill).

## Lépések

1. Hívd a Studio `plugin_verzio` toolját (paraméter nélkül, csak olvas). A Studio-connectoron jön. Ha
   nincs ilyen eszközöd, a connector nincs bekötve: ezt mondd meg (`studio-navigacio`), és itt megállsz.
2. Olvasd ki a saját verziódat a `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` `version` mezőjéből.
3. Vesd össze X.Y.Z szerint, a három részt balról, számként: a 10 nagyobb a 9-nél. Ha **egyezik vagy a tiéd
   nagyobb**: egy mondat, hogy a plugin friss, és csak akkor, ha a szerkesztő kérdezte.
4. Ha **a tiéd kisebb**: mondd meg, hogy van újabb (a két verziószámmal), és add meg a szerkesztő
   kliensének megfelelő utat:
   - Claude Desktop / Cowork: a `plugin_verzio` válaszának `updateSteps` mezője, szó szerint. Ha nincs ilyen mező
     (régebbi Studio), ezt mondd el, lépésenként:
     1. Nyisd meg a plugin oldalát. A Microsoft Store-ból telepített Windows alkalmazásban ez a bal oldali sávban
        Customize › Plugins › Yours, mert az oldal a Discover fülön nyílik. A többi buildben Settings › Plugins › Your
        plugins. Kattints az AI+ Studio pluginra, és nyomd meg az Update gombot. Ha az Update szürke, nyisd meg
        mellette a „…” menüt, nyomd meg a Check for updates pontot, és várj nagyjából tíz másodpercet: a gomb magától
        aktív lesz. Ez a menü ugyanezt nézi meg akkor is, ha az Update aktív. Ha nincs újabb verzió, ezt írja:
        „No changes since the last release.” A válasz is tíz másodperc körül késik, és csak néhány másodpercig látszik.
     2. **Lépj ki teljesen a Claude Desktopból, és indítsd újra.** Windowson a bal felső sarokban a ≡ gombbal nyitott
        menüben File › Exit (ha az ablak tetején ott a menüsor, ott File › Exit), Macen Claude › Quit. ⚠ Az ablak
        bezárása ehhez nem elég.
     3. Az újraindítás után a telepített verziót a plugin oldalán a Contents fülön, a többi buildben a Files fülön, a
        .claude-plugin/plugin.json fájlban látod. A kilépés előtt ez még a régi verziót mutatja, és a plugin leírása
        is a régit mutathatja egy ideig, mert a Desktop a régit tárolja.
     4. Nyiss egy új beszélgetést, és kérdezd meg: „Melyik Studióhoz kapcsolódsz, és friss-e a pluginom?” A Claude a
        plugin_verzio válaszából mondja meg, melyik verzió fut. Ezt nézd, ne a plugin leírását.

     A bal oldali sáv alján megjelenő „Update available” a Claude Desktop saját frissítése, a pluginhoz nincs köze.
     Coworkben az új beszélgetés egy új feladat a Cowork fülön. A képes segéd és a Meta-kapu is csak a teljes kilépés
     után tölti be az új verziót;
   - Claude Code: `claude plugin update aiplus-studio`.
   Ha nem tudod, melyik kliensben vagy, add meg mindkettőt. A Desktop útját az újraindítással együtt mondod el, mert
   enélkül a két helyi segéd a régi verzióval fut tovább. A válasz `frissites.claudeCode` és `frissites.desktop`
   szövegét itt nem idézed: azok a régi, oldalankénti pluginról áttérőknek szólnak, a közös plugin pedig már megvan.
5. Ha a szerkesztő a marketplace frissítésének **hibáját** hozza: add meg a `frissites.hibaEseten`
   mondatot szó szerint. Jelszót **soha** ne kérj, és ne javasold, hogy a szerkesztő maga írjon be
   bármilyen tokent.

## Melyik Studió, és friss-e a plugin

A telepítés végén a szerkesztő ezt kérdezi: „Melyik Studióhoz kapcsolódsz, és friss-e a pluginom?” Később is bármikor
jöhet. A válaszban négy dolog áll, röviden, ebben a sorrendben:

1. az oldal címe (`studio_allapot`: `site.host`) és a cég neve (`site.name`); ha több oldal válaszol, mindegyik;
2. írhatsz-e az oldalon: ezt a Studio író eszközei mutatják, például a `cikk_letrehoz` és az `edit_menu`; ha nincsenek
   a listádban, mondd meg, hogy most csak olvasni tudsz;
3. a pluginod verziója és az, amit a Studio a legújabbnak ismer (`plugin_verzio`, a fenti lépések szerint); ha van
   újabb, a frissítés útja is;
4. egy mondat arról, hogy a Claude Desktop nem szól, ha új verzió van, ezért ezt időnként érdemes megkérdezni.

## Ha egy eszköz hiányzik

Ne keress kerülőutat, hanem olvasd ki a verziódat a 2. lépés szerint, és mondd meg egy mondatban, hogy a
mostani plugin ezt még nem tudja, a verziószámmal együtt. Utána menj végig a fenti lépéseken. Ha van újabb,
add meg a frissítés útját, ha nincs, a kérés fejlesztői munka, és az `uj-layout` skill szerint írod meg.

Ilyen a lépésenkénti útmutató is. A „hogyan csináljam?” kérdésekre a `studio-utmutato` skill felel a Studio
`studio_get_guide` eszközéből, és ezt a skillt csak a frissebb pluginok hordozzák. Ha a szerkesztő ilyet kérdez, és
nincs meg neked ez a skill vagy az eszköz, ne emlékezetből vezesd végig: mondd meg, hogy a lépésenkénti útmutatóhoz
frissíteni kell a plugint (az AI+ Studio plugin oldalán Update, utána
teljes kilépés és új beszélgetés), és ha a Studio eszköze hiányzik, hogy a connector nincs bekötve (`studio-navigacio`).

## Amit nem tudsz

- Frissíteni nem tudsz. Coworkben és Claude Desktopban a szerkesztő útja a 4. lépésé: az AI+ Studio plugin oldalán Update (ha szürke, a „…” menüben Check for updates, és várni kell nagyjából tíz másodpercet), végül a Claude Desktop teljes kilépése (Windowson File › Exit a bal felső ≡ gomb menüjében, macOS-en Claude › Quit; az ablak bezárása nem elég), újraindítása és egy új beszélgetés. A plugin oldalán a leírás a frissítés után még a régi verziót mutathatja, a futó verziót a `plugin_verzio` válasza adja. Claude Code-ban a `claude plugin update aiplus-studio` parancs.

- A gép credential-tárához nem nyúlsz.
