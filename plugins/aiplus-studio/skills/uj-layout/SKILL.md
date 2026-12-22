---
name: uj-layout
description: Új lap, klón (az ajtó lapKlonoz-a, nem publikáltan), új sablon, vagy fejlesztői munka? Ezt dönti el először, és megmondja, mi a te lépésed és mi az emberé.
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

# Új layout: a döntés előbb, mint a művelet

## ⛔ ELŐSZÖR: mi megy ma, és mi nem

✅ **Az új lap a te lépésed**, az ajtón és a Studio MCP-n ugyanazzal a maggal:

| mit | ajtó (`window.itStudio`) | MCP |
|---|---|---|
| egy MÁSIK lap szerkezete, **navigálás nélkül** | `lapSzerkezet(ut, nyelv?)` | `get_page_layout` (a mezők útjaival) |
| új lap egy minta szerkezetéből | `lapLetrehoz(forras, ujUt, opciok?)` | `create_page` |
| új lap más összeállítással, LÉTEZŐ sablonon | `sablonLetrehoz(forras, ujUt, sablon, opciok?)` | `create_page_template` (a `felvesz` beépített alapblokkokhoz `mintaUt`/`mintaBlokkId` nélkül is működik, pl. `l4-content` sablonon `content-table`, `content-section`, `content-cards`, `content-items`) |
| a lap egy hiányzó nyelvi változata | `nyelviValtozat(utak, {nyelvek, tervAzonosito?})`, KÉTFÁZISÚ | `create_language_variant` (csak akkor érhető el, ha az oldalon egynél több nyelv van bekapcsolva) |

⚠ **Másik nyelv ellenőrzése ígéret előtt:** mielőtt azt mondanád, hogy egy lapnak készíthető angol vagy más nyelvű változata, nézd meg a `studio_allapot` válaszának `locales` listáját. Ha csak egy nyelv van bekapcsolva (`locales` egy elemű), ne ígérj új nyelvi változatot: mondd ki nyíltan, hogy ezen az oldalon jelenleg egy nyelv aktív. Saját telepítésű oldalon (`deploymentMode: "self-hosted"`) mondd el, hogy új nyelvet az oldal saját weboldal-tárában, a Claude Code segítségével lehet bekapcsolni (`src/tenant/nyelvek.ts`), üzemeltetett oldalon az üzemeltető kapcsolja be.

Mind **REJTETT** lapot ad: a látogató 404-et kap, a sitemapben nincs. A `lapLetrehoz` és a `sablonLetrehoz` alapból
ÜRES szöveggel hozza létre a lapot: ez nem hiba. A szöveget a létrehozás után írod meg a lap szerkesztésével, és a
szerkesztőnek magyarul mondod el, hol tartasz, a köztes mondatokban is. Ha
`typeof window.itStudio.lapLetrehoz !== "function"`, a szerveren régebbi ajtó fut: mondd ki, és
a régi `lapKlonoz(ut)` a megnyitott lapot klónozza, a SZÖVEGÉVEL együtt.

⛔ **Új blokktípus és új sablon-KULCS nincs**, a sablon itt kód. Azt a lenti táblázat szerint
eldöntöd és elmondod, a művelet fejlesztői lépés. ⚠ **Ne rakj ki „majdnem olyan" lapot** egy
meglévő lapon dolgozva, az felülír egy élő lapot, és úgy néz ki, mintha új lap készült volna.

### Az új lap menete

1. **A minta**: a `get_site_structure` `templates.suggestedSource`-a javasol egyet. A szerkezetét
   `lapSzerkezet(minta)`-val olvasd, ⚠ **NE navigálj oda**: a sáv a szerkesztő nézete, és a
   navigálás elviszi (mérve a referencián).
2. **Az út**: kisbetűs, ékezet nélküli, kötőjeles szegmensek, legfeljebb három mélység
   (`megoldasok/uj-lap`). Foglalt előtag (`studio`, `api`, `en`, …), kódbeli lap vagy már
   létező út → `ervenytelen_ut`, és az `uzenet` megmondja, miért. Ne találgass másik utat,
   kérdezd meg.
3. **Létrehozás**: publikáló vagy admin szerep kell:

   ```js
   await window.itStudio.lapLetrehoz('<minta>', '<ut>', {
     mezok: { 'header/title': { hu: '<magyar főcím>', en: '<angol főcím>' } },
     menuSzulo: '/megoldasok',
     menuFelirat: { hu: '<menü-felirat>', en: '<menu label>' },
   })
   ```

   A szövegek alapból **ÜRESEK**, a főcím is: így a minta szövege nem marad a lapon észrevétlenül
   (mérve 2026-09-26: klónokon a minta főcíme maradt). `uresSzovegekkel: false` a minta szövegét
   hozza, akkor MINDEN mondatot át kell írnod.

   **Üres lapot ne adj át: írd meg az első változatot a cég saját szavaival.** A minta
   `get_page_layout`-ja megadja a szöveges mezők `path`-ját. Mindegyikhez írj vázlatot a `mezok`-ba,
   és ugyanabban a hívásban add át. A szóhasználatot a cég meglévő lapjairól veszed: a
   `get_page_layout`-ot a főoldalra és egy-két rokon lapra is hívd. Az ő szavaikat használd a
   termékekre, a szolgáltatásra, és ahogy a látogatót megszólítják, tegezve vagy magázva. A
   hangnemet a `hangnem` skill szabályai adják. Csak olyan tényt írj, ami a lapjaikon szerepel.
   Ami hiányzik, például ár, határidő vagy név, az `[KITÖLTENDŐ: …]` jelet kap, kitalált adat
   nem. A jelentésben sorold fel, mely mezők vázlatok és hol van kitöltendő hely, mert a lap
   rejtett piszkozat marad, amíg a szerkesztő át nem nézi.

   A `mezok` kulcsa `"<blokkId>/<mező>"` vagy
   `"header/<mező>"` (a `get_page_layout` `path`-ja), az érték szöveg (minden nyelvre) vagy
   `{ hu, en }`; a rossz mező az `elutasitottMezok`-ba kerül okkal, nevezd meg a jelentésben.
4. ⚠⚠ **A MENÜPONT TERV, nem kész.** Ha menüpontot kértél, a válasz `menu`-je a menü-írás
   TERVE, a menü NEM változott. Mutasd meg a `menu.terv.figyelmeztetes`-t VÁLTOZATLANUL, kérj
   megnevező igent („Felvegyem a menüpontot a fejlécbe? Írd: igen”), és igen után alkalmazd a
   `menuSzerkeszt`-tel ugyanazzal a listával és azonosítóval (1. vasszabály). A rejtett lapra
   mutató menüpont LINK NÉLKÜL jelenik meg az Élesítésig.
   ⚠ Menüpont nélkül a lap NEM élesíthető (menü-kapu, `menu_hely_kell`): ha itt nem kértél
   menüpontot, az Élesítés terve `elhelyezes`-t ad, és a `studio-ajto` elhelyezési menete jön
   (kérdés a helyről, vagy a kimondott kampány-kivétel).
5. **Töltsd ki a szöveget**: nyisd meg az új lapot (`/studio/?lap=<ut>`), és a `lap-szerkesztes`
   szerint írd, `ment()`-tel a draftba. ⚠⚠ **MINDEN NYELVEN**: az Élesítés minden nyelvet
   EGYSZERRE tesz ki. Nyisd meg az angolt is (`/en/studio/?lap=<ut>`). A főcím a fejlécé
   (`fejIr('title', …)`), NEM a `def/serviceName`. ⚠ Az öröklött ÁLLÍTÁSOK (pl. egy eset-kártya
   státusza) választható mezők: `mezoIr` az `ertekek` egyikével, nyelvenként, ha nem tudod
   igazolni, kérdezd meg.
   Ha a lapon üres kép-slot maradt (a `get_page_layout` `imageSlots`-a), mondd meg a szerkesztőnek, és ajánld fel,
   hogy rajzolsz rá képet a `kep` skill szerint. A kép üres helye élesben is látszik.
6. ⚠⚠ **ÍRD MEG A SEO-T, MINDEN NYELVEN, ez a TE lépésed**:

   ```js
   window.itStudio.seoIr('title', '<a lap saját címe>')
   window.itStudio.seoIr('description', '<egy mondat arról, mit ad az olvasónak>')
   await window.itStudio.ment()
   ```

   Az új lap **SZÁNDÉKOSAN SEO nélkül** születik, a `title` és a `description` viszont
   **KÖTELEZŐ az Élesítéshez**: nélkülük a Studio elutasítja az ember gombját is. A `seoIr` a
   MEGNYITOTT nyelvre ír: nyisd meg a másikat is (mérve 2026-09-27: az `(en)` hiánya állította meg).
7. **Publikálás és élesítés, a szerkesztő igenével**: `kozzetetelEsElesites()` (vagy `kozzetetel()`,
   majd `lathatova()`) TERVET ad, és nem ír. A `terv.figyelmeztetes`-t VÁLTOZATLANUL megmutatod, megnevező
   kérdéssel igent kérsz, és kifejezett igen után ugyanazzal az azonosítóval alkalmazod, 1. vasszabály,
   `studio-ajto` skill.

## A döntés: ezt te meg tudod hozni, és ez az értéke

⛔ **Design feltöltése nem ez a skill.** Ha a szerkesztő egy designt akar feltölteni, vagy egy design szerint akarja
átalakítani az oldalt, azt a `design-valtoztatas` skill viszi: `create_design_upload`, `analyze_design`,
`start_design_job`. Ott az `analyze_design` `kept` listájában szereplő szakasz az oldal saját blokktípusán marad, és
csak a kinézete változik, ezért fejlesztői munka belőle nem lesz. Ha a design-munka hibával áll meg, az sem
fejlesztői munka: a `get_design_job` leleteiből te javítasz, és a szerkesztő igenje után újraindítod a munkát (`design-valtoztatas`,
„Ha a munka hibával áll meg”).

| a szerkesztő ezt kéri | az út |
|---|---|
| „olyan lap, **mint** X", ugyanaz a szerkezet, más szöveg | **`lapLetrehoz`** |
| „olyan, mint X, **de** a kártyás rész nélkül" · „más sorrendben" · „Y-ról a GYIK is kell" · „árlista táblázattal (`l4-content`)" | **`create_page_template` / `sablonLetrehoz`**, `eltres: { elhagy, sorrend, felvesz: [{ type, id, utana?, mintaUt?, mintaBlokkId? }] }` (`mintaUt`/`mintaBlokkId` nélkül a beépített alapblokkok üres mintával jönnek létre, pl. `content-table`, `content-section`, `content-cards`, `content-items`) |
| olyan vizuális szerkezet, amihez **nincs blokktípus**, vagy **új sablon-kulcs** kell | **fejlesztői munka** |

⚠ **A harmadikra ne találj ki megoldást.** Ha a kért rész egyik meglévő blokkal sem rakható
ki, mondd meg, hogy ez új blokktípus, tehát fejlesztő kell hozzá. A „hasonlóval kiraktam"
válasz a legrosszabb, mert kész munkának látszik. A `sablonLetrehoz` a nem engedett típust
`missingBlockTypes`-szal utasítja el, ezt add tovább.

## A fejlesztői munka átadása

Az új blokktípus az oldal saját kódjába kerül. Hogy ki írja meg, az attól függ, hol fut az oldal:

- **Saját telepítés** (az oldal a szerkesztő saját Vercel-fiókján vagy saját szerverén fut, a kód az ő saját
  repójában van): a kódot a szerkesztő a saját Claude Code-jával írja meg ugyanabban a repóban. A kérés, amit itt
  megírsz, ennek a munkának a leírása: azt adja oda a Claude Code-nak.
- **Az oldalt a Studio szolgáltatója üzemelteti:** a kódot a szolgáltató írja meg, külön megrendelhető, fizetős
  munkaként. A kérés a megrendelés leírása.

Ha nem tudod, melyik az oldal, kérdezd meg az `AskUserQuestion` eszközzel. Azt soha ne mondd, hogy nincs kinek
szólni, vagy nincs út a kéréshez: a két út közül az egyik mindig megvan.

Te azt adod át, amiből a munka kérdezés nélkül elindulhat. Írd meg a kérést a chatben, „Fejlesztési kérés” címmel:

1. az oldal címe (domain) és a lap útja;
2. a blokk a látható nevén, mellette az azonosítója (`lapSzerkezet` vagy `get_page_layout`);
3. mi van most, és mi legyen helyette, a szerkesztő szavaival; kinézetnél egy hasonló lap vagy kép is;
4. kell-e a többi nyelven is, és van-e határidő;
5. a fejlesztőnek: az új típus kódja adjon mintát (`samples`, egy kitöltött példány az oldal nyelvén), és a kód
   kerüljön az élő ágra, a telepítés fusson le, mielőtt a lapot, amelyen a blokk van, közzéteszed. A Studio megkérdezi
   az élő oldalt, ismeri-e a típust, és ha nem, egy mondattal elutasítja a közzétételt. Ezt a mondatot add tovább
   változatlanul.

Mutasd meg a szerkesztőnek, és kérdezd meg, így jó-e. Utána mondd el, mi következik: saját telepítésnél a
szerkesztő a kérést a saját Claude Code-jának adja oda, üzemeltetett oldalnál a Studio szolgáltatójától rendeli
meg. A változás előbb az előnézeten látszik, és élesre csak a szerkesztő jóváhagyása után kerül, addig az élő
oldal nem változik. Határidőt és árat ne ígérj.

## Mire figyelj, amikor a tervet elmondod

- **A minta lap szerkezetét a `lapSzerkezet`-ből (vagy a `get_page_layout`-ból) olvasd ki**, ne a
  renderelt lapról, és ne navigálj oda: a sáv a szerkesztő nézete.
- **Az ELTÉRÉST mondd el, ne az egész lapot**: mi marad ki, mi kerül máshova, mi jön
  máshonnan. A blokkokat **azonosítóval** nevezd meg, ne felirattal.
- **A sablon-kulcs kulcs, nem felirat.** Alakja kötött (`l<szám>-<kebab-case>`), és a
  számjegy a LAYOUT-ot jelöli, nem a sorrendet. Ékezet, szóköz, próza nem állhat benne.
- **Az `allow` a SABLONÉ, nem a lapé.** Ha egy létező kulcsra csatlakozol, az engedélylista
  onnan jön.
- ⚠ **Horgony-vesztés.** Ha egy kihagyott blokk egy élő `#horgony` célja (például a menü oda
  ugrik), az a link eltörik. Ezt mondd el, mielőtt bárki igent mond.
- ⚠ **Nyelvek.** A lapok nyelvenként külön dokumentumban élnek. Ha egy nyelvnek nincs
  forrása, ott a lap hiányozni fog, ezt a sort **mindig** mondd el.

## Utána

1. **Az új lap nem látható.** A látogató 404-et kap, amíg valaki láthatóvá nem teszi. Ne
   mondd, hogy „kint van".
2. **Láthatóvá tenni az 1. vasszabály alá esik**: kész-jelentés, a SZERVER tervének változatlan
   megmutatása, kifejezett igen, és csak azután a második hívás. A művelet elérhető az ajtón
   (`lathatova`), tehát a „nem tudom megtenni" ma már nem válasz, a „nem teszem meg igen nélkül" az.
3. A szövegek külön munka: `lap-szerkesztes`.

## Amit ez a skill NEM tud

- ⚠ **EZ A SOR 2026-09-27-én ÁTÍRÓDOTT.** Eddig itt az állt, hogy lapot törölni, láthatóvá tenni
  és közzétenni „az ajtón nincs rá művelet". **VAN**, `lapArchival`, `lathatova`, `kozzetetel`,
  `visszavonas`, mind KÉTFÁZISÚAN (`studio-ajto` skill). Amit ez a skill nem tud: **igen nélkül
  megtenni** bármelyiket.
- **A draft ELVETÉSE**: az a szerkesztő MENTETT munkáját viszi, visszaút nincs: CSAK emberi gomb.
- **Új blokktípust és új sablon-kulcsot**: az kód, fejlesztő csinálja.
- **Meglévő lap szerkezetét átírni**: az `lap-szerkesztes`, és ott is csak felvesz / mozgat
  / töröl.
- **Publikálni igen NÉLKÜL**: 1. vasszabály. A terv-fázis megkérése nem publikálás: az nem ír.
