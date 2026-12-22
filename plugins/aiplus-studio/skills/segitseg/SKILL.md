---
name: segitseg
description: „Mit tudsz?", „mit mondjak neked?", „miért nem megy?", a parancs-lap és a hibatérkép az ügynöknek, hogy minden gépen ugyanaz a válasz jöjjön. Amit NEM tud, és mit mondjon helyette.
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

# Segítség: a parancs-lap és a hibatérkép, hogy te is lásd

A szerkesztőnek szóló kézikönyv nem része a pluginnak, **te nem látod**. Ez a skill ugyanazt
viszi neked: ha a szerkesztő kérdez, ebből válaszolsz, röviden, nem leltározol kéretlenül.

## „Mit tudsz?": a válasz négy sor

- **Lapot** szerkesztek a megnyitott Studión: szöveg mezőnként, blokk felvétele, mozgatása,
  törlése. Mentés csak kérésre.
- **Szöveget írok** a hangnem és a forrás-lap szerint, cikket is; a cikk a Studióba rejtve kerül be.
- **Képet** generálok a te kulcsoddal, alt-szöveggel együtt.
- **Publikálni** is tudok, de csak a te igened után: előbb tervet kérek, a figyelmeztetését változatlanul megmutatom,
  egy kérdéssel megnevezem, mit teszek ki, és csak a kimondott igen után alkalmazom ugyanazt a tervet. A Studio gombját te is megnyomhatod.

⚠ Ha a szerkesztő olyat kérdez, ami a fenti négyen kívül esik, **nézd meg, mit mond róla a
skill**, és ne ígérj. Az „utánanézek" jobb, mint a kitalált képesség.

## „Mit mondjak neked?": a mondatok, amik biztosan mennek

| mondat | mi történik |
|---|---|
| „nyisd meg a weboldal szerkesztőt" | Studio a jobb sávban (`studio-navigacio`) |
| „mi van most ezen a lapon?" | `allapot()`, blokkok és mezők (`studio-ajto`) |
| „a nyitó blokk bevezetője legyen rövidebb" | terv → egy mező átírása (`lap-szerkesztes`) |
| „írd át a főoldal címét erre: …”, „töltsd ki a minta-lap szövegeit” | `get_page_layout`, utána `studio_set_page_fields` egy hívásban, a piszkozatba; a szerkesztő publikálja (`lap-szerkesztes`, „Szövegmezők a connectorból”) |
| „legyen más a lap SEO-címe és leírása” | `studio_set_page_fields` a `seo/title` és `seo/description` kulccsal, a piszkozatba; a keresők a publikálás után látják (`lap-szerkesztes`) |
| „vedd fel ide egy GYIK-et" | `blokkFelvesz`, ha a lap engedi |
| „vidd feljebb ezt a részt" | `blokkMozgat` |
| „tedd be a menübe a Megoldások alá" | `menuSzerkeszt`, terv; a szerkesztő igene után te alkalmazod, vagy ő menti a Menü fülön (`studio-ajto`) |
| „mutasd a menüt" | `get_site_structure` (`studio-navigacio`) |
| „élesítsd ezt a három lapot" | kötegben: `lapLathatova([...])`, EGY terv; a szerkesztő igene után te alkalmazod, vagy ő élesít lapról lapra az Élesítés gombbal (`studio-ajto`) |
| „hol van ez a mező?" | `mezoMutat(blokkId, ut)`, görget és keretez, nem ír |
| „tedd ki holnap 9-kor”, „időzítsd hétfő reggelre” | `lathatova(undefined, { idopont })`: terv az idővel, igen után ugyanazzal alkalmazva; a szerkesztő a sáv „Időzítve…” gombjával is (`lap-szerkesztes`, cikknél `cikk-iras`) |
| „hívd meg a kollégámat”, „ki szerkesztheti az oldalt?” | adminnak a `studio_list_editors` mutatja a listát; a meghívó linket a szerkesztő maga készíti a Studio panel Szerkesztők részén, szerkesztő, publikáló vagy olvasó szereppel, admint a Studio szolgáltatója vesz fel; egyszer használható, 7 napig érvényes, ő küldi el; a panel a szerkesztő saját jelszavát kéri, azt ne kérd el és ne írd be; a gombot ne nyomd meg helyette, a linket ne kérd el (`studio-navigacio`, „Kolléga meghívása”) |
| „címkézd fel a cikket”, „milyen címkéink vannak?” | a meglévő címkék a `get_site_structure` cikk-soraiban (`tags`); új cikknél a `cikk_letrehoz` `tags`, meglévőnél a `studio_set_article_tags` a teljes listát a cikk piszkozatába írja, legfeljebb 8 címkét; a cikk alatt látszanak, és a `/kereses/?cimke=…` lista gyűjti őket (`cikk-iras`) |
| „rövidítsd le a cikk összefoglalóját”, „írd át a cikk címét”, „túl hosszú a cikk leírása” | `studio_set_article_fields` a cikk piszkozatába, a szerkesztő publikálja a Studióban; ha a csatlakozó nem listázza, ezt kimondod, és nem kerülöd meg (`cikk-iras`) |
| „mi van időzítve?” | `get_site_structure`: az `utemezett` lapok és cikkek a budapesti idejükkel (`scheduledForLocal`) |
| „mi változott a lapon?”, „mikor írták át?” | `studio_get_page_history`: a változatok az idejükkel; `oid` és `kind` mezővel egy változat eltérései (`lap-szerkesztes`) |
| „hozd vissza a tegnapi változatot” | `studio_restore_page_version` a szerkesztő igene után: a változat a piszkozatba kerül, az élő oldal a „Publikálás…” gombig nem változik (`lap-szerkesztes`) |
| „mentsd el az egész oldalt”, „milyen mentéseink vannak?” | `studio_create_site_snapshot` a szerkesztő adta névvel, a listához `studio_list_site_snapshots`. Az oldal nem változik (`lap-szerkesztes`) |
| „állítsd vissza az oldalt a karácsony előtti mentésre” | `studio_restore_site_snapshot`: előbb a terv `planId` nélkül, a `warning` változatlanul, kérdés az `AskUserQuestion` eszközzel, és csak igen után a `planId`-val. A korábbi állapotról a Studio mentést készít (`lap-szerkesztes`) |
| „milyen képek vannak az oldalon?”, „hol szerepel ez a kép?” | `studio_list_images`: képenként a méret, a saját alt szöveg és az elhelyezések (`kep`) |
| „mekkora képet töltsek fel?”, „kicsinyítsem le előtte?” | az eredeti fotót, legfeljebb 4 megabájtig. A kisebb méreteket az oldal maga készíti el, előtte ne kicsinyítsd (`kep`) |
| „ennek a képnek legyen ez az alt szövege” | `studio_set_image_alt`: a kép saját szövege, a lapok nem változnak; az eltérő elhelyezéseket a `set_block_image` írja át, a szerkesztő igene után (`kep`) |
| „milyen érdeklődések jöttek?”, „ki írt az űrlapon?” | a `studio_list_forms` `mail.search` keresése a szerkesztő levelezés-connectorával: az érdeklődések a postafiókban vannak, az oldal nem őriz másolatot (`erdeklodesek`) |
| „hányan néztek meg minket?”, „mennyi látogatónk volt?” | a `meres` skill 4. része: a Studio szolgáltatója által üzemeltetett oldalnál a `studio_get_visitor_numbers` eszköz adja a látogatókat, az oldalmegtekintéseket, a legnézettebb lapokat, honnan jöttek, és a napi bontást; saját telepítésnél a Vercel MCP `get_web_analytics` eszköze; Google Analytics esetén annak felülete |
| „tegyél keresőt az oldalra”, „lehet keresni az oldalon?” | minden oldalon van keresés a `/kereses` címen (a látogató a lapokban és a cikkekben keres, a keresett szót az oldal nem tárolja): egy „Keresés” menüpont rá a `menuSzerkeszt` / `edit_menu` tervével; a szerkesztő igene után te alkalmazod, vagy ő menti a Menü fülön; kérésre egy link a 404 oldalon is (`notFound.links`) |
| „legyen saját favikonunk”, „mi legyen az ikon a böngésző fülén?” | a márkakészlet négyzetes jeléből (`logo.jel`) készül, ennek híján a logóból: a `marka` skill tölti fel, és az előnézet után a szerkesztő élesíti (`marka`) |
| „mit lát, aki rossz linkre kattint?”, „legyen a 404 oldalon link a kapcsolatra” | `get_site_frame`, utána `set_site_frame_field` a `notFound.title`, `notFound.text` vagy `notFound.links` mezőre, a keret piszkozatába (`lap-szerkesztes`) |
| „a régi cím vigyen az új lapra”, „átneveztük a lapot, a régi linkek működjenek”, „töltsd be ezt az átirányítás-listát” | `get_site_frame`, utána `set_site_frame_field` a `redirects.list` mezőre a teljes listával, egy nyelvre; a régi címen ne legyen élő lap (`lap-szerkesztes`) |
| „rossz helyre visz a gomb”, „javítsd a kártya linkjét” | a `lap-szerkesztes` „Link célja” része: `audit_links` vagy `get_page_layout` megmutatja a linket, az új cél az `href` mezőbe megy, a mentés ellenőrzi, hogy a cél létezik |
| `redirect_from_unservable` | egy átirányítás sosem lépne működésbe: a régi címen élő lap van, az oldal saját címe, vagy nyelvkóddal kezdődik; semmi nem íródott | a válasz megnevezi a sort: élő lapnál kérdezd meg, elrejtse vagy archiválja-e előbb, különben javítsd a sort, és küldd el újra a teljes listát (`lap-szerkesztes`) |
| `link_ervenytelen` | a link célja nem létezik vagy nem engedett alakú; semmi nem íródott | a válasz mondatát add tovább, és kérdezd meg, melyik lapra mutasson |
| „tegyél az űrlapra egy dátum mezőt”, „legyen az űrlapon egy jelölőnégyzet” | az `erdeklodesek` 5. része: `studio_list_forms`, utána `studio_set_form_fields` a teljes mezőlistával, a draftba |
| „legyen jelölőnégyzet a hírlevélhez”, „iratkozhassanak fel a kapcsolati űrlapon” | a kapcsolati űrlap jelölőnégyzete senkit nem iratkoztat fel, csak az érdeklődő levelébe kerül. A hírlevél-feliratkozás külön áll a kapcsolati blokkon, a szolgáltató megerősítő levelével (`hirlevel`) |
| „milyen űrlapok vannak az oldalon?” | `studio_list_forms`: lapok, nyelvek, mezők és az adatkezelési link (`erdeklodesek`) |
| „csinálj egy lapot a gyártószoftver mintájára" | `lapLetrehoz`, rejtetten, üres szöveggel (`uj-layout`) |
| „mentsd el” | `ment()`: a lap piszkozatába ment, a látogató ettől nem lát változást. Az éles lépés a **Publikálás…**, a szerkesztő igene után; rejtett lapot a látogató csak **Élesítés** után lát (`lap-szerkesztes`) |
| „írd át a cikk harmadik bekezdését” | `cikk_blokk_ir`: az az egy blokk cserélődik a cikk piszkozatában, a blokk azonosítója a legutóbbi `cikk_letrehoz`, `cikk_blokk_ir` vagy `add_article_image` válasz blokklistájából jön, vagy a `cikk_audit` megállapításából, ha az adott blokkra van megállapítás. Az azonosítók írás után elmozdulhatnak. Ha nem egyértelmű, melyik blokkról van szó, nem találgatsz: kérd el a bekezdés első szavait, és ha így sincs azonosító, mondd meg, hogy ezt a bekezdést most nem tudod biztosan eltalálni (`cikk-iras`) |
| „mit változtattál?" | a `kesz-jelentes` 1. rovata, blokk és mező szerint |
| „írj egy cikket a …-ról" | forrás-lap, utána `cikk_letrehoz`, rejtetten (`cikk-iras`) |
| „kell ide egy kép" | előbb: mit állít a kép? (`kep`) |
| „tegyél be egy térképet”, „hol vagyunk a térképen” | a beágyazó kód a kép-blokk `embed` mezőjébe, a mentés csak a címet tartja meg (`lap-szerkesztes`, „Térkép a lapon”) |
| „tegyél ide egy képet”, egy helyre, ahol most nincs kép | képes blokk felvétele, a helyére mozgatása, utána `set_block_image` (`kep`, „Kép egy új helyre”) |
| „tegyél képet a cikkbe” | a feltöltött kép a cikk piszkozatába, önálló blokkba: `add_article_image`; ha a Studio még nem ismeri, ezt kimondod (`kep`, „Kép egy cikkbe”) |
| „legyen olyan, mint ez az oldal”, „tetszik ez a két weboldal” | a példaoldalakból alapból csak az irányt veszem át: megnézem őket, leírom az irányt, és a szerkesztő igene után rajzolok; ha kifejezetten egy példa elrendezését kéri, egy visszakérdezés után azt szorosan követem; szöveget, képet, logót és egyedi jegyet akkor sem veszek át (`tervezesi-brief`, `example-sites.md`) |
| „kezdjük” egy új oldallal | kapcsolat, kérdések a cégről, `set_company_details`, a végén `request_go_live` (`indulas`) |
| „mi jön most?”, „mit csináljak most?”, „kész” | `studio_get_next_step`: mi vár még a Studio gombjára, és mi a következő lépés. Régebbi Studión, ahol ez az eszköz nincs meg, a „mi jön most?” az élesítés ellenőrzéséből, élő oldalon a saját domainről szól, a „kész” után pedig a változtatást olvasod vissza (`site-guide`) |
| „hogyan kapcsoljam ki a javaslatokat?” | a „ne ajánlj következő lépést” mondat kikapcsolja őket az oldal minden szerkesztőjénél, az „ajánlj megint” visszakapcsolja, kérdezni kikapcsolva is lehet (`site-guide`) |
| „találjanak meg a keresőben”, „mit mond rólunk a ChatGPT?” | `audit_ai_readiness`, címek és leírások piszkozatba, `set_company_details` (`kereshetoseg`) |
| „frissítsd az oldalt pár naponta”, „figyeld az új kiírásokat” | Cowork ütemezett feladat a hivatalos forrásokra, jelentés, utána piszkozat (`rendszeres-frissites`) |
| „írj belőle posztot”, „mit tegyünk ki a Facebookra?” | poszt-piszkozat csatornánként a cikkből vagy a lapból, kitenni a szerkesztő teszi ki (`kozossegi-poszt`) |
| „dobd el a posztot”, „ez a poszt nem kell” | előbb megnevezed a posztot és kérsz egy igent, mert az elvetett posztot nem lehet visszaállítani (`kozossegi-poszt`, Elvetés) |
| „mit posztoljunk a héten?”, „legyen tartalom-naptárunk” | négyhetes poszt-terv, heti piszkozatok ütemezett Cowork-feladatból (`tartalom-naptar`) |
| „állítsuk be a közösségi posztokat”, „más hangon írj” | a cég közösségi beállításai egy fájlban (`kozossegi-beallitasok`) |
| „állítsuk be a Facebook-kiküldést”, „küldd ki a posztot” | a jóváhagyott Facebook- és Instagram-poszt kiküldése a cég saját tokenjével, a szerkesztő igene után (`meta-kapu-beallitas`) |
| „új esemény”, „kampány az eseményhez” | teljes esemény-csomag piszkozatnak: posztok, hírlevelek, hirdetésszöveg (`esemeny-kampany`) |
| „ebből a felvételből csinálj blogot”, „Shorts a videóból” | átiratból blog, YouTube-cím, Shorts-lista, hírlevél (`ujrahasznositas`) |
| „mit mond rólunk a ChatGPT?”, „ajánl minket az AI?” | dátumos mérés az ügyfelek kérdéseivel, előtte-utána (`ai-lathatosag`) |
| „legyen Google Cégprofilunk”, „mit írjunk a Google térképre?” | a Cégprofil szövegei a weboldal adataiból, beküldeni a szerkesztő küldi be (`cegprofil`) |
| „kössük be a Search Console-t”, „mit keresnek, amikor megtalálnak?” | bekötés lépésről lépésre, utána a keresések és kattintások számai (`kereso-konzol`) |
| „mér az oldal?”, „kössük be a Google Analyticset” | a Google Analytics 4 mérés be- és kikapcsolása, a szerkesztő igene után (`meres`) |
| „legyen hírlevél-feliratkozás”, „írj hírlevelet a cikkekből”, „töröld a listáról” | feliratkozás az oldalon, a hírlevél piszkozata a szolgáltatónál, egy cím törlése a szerkesztő igene után; kiküldeni a szerkesztő küldi ki (`hirlevel`) |
| „hogy mentek a hirdetéseink?”, „hova tegyük a keretet?” | elemzés és javaslat a letöltött Meta-jelentésből, a keretet te állítod át (`hirdetes-elemzes`) |
| „legyen más a szín, a betű, az elrendezés”, „töltsd fel a designt”, „alakítsd át az oldalt a design szerint” | a Claude Design-kör: `get_design`, rajzolás, `create_design_upload`, `analyze_design`, `start_design_job` (`design-valtoztatas`), nem fejlesztési kérés (`uj-layout`); ha a munka hibával áll meg, a `get_design_job` leleteiből te javítasz, és a szerkesztő igenje után újraindítod |
| „nem kell az új kinézet, dobd el” | a terv a `get_design_job` válaszából, az elvetés a szerkesztő gombja a Kinézet részben (`design-valtoztatas`, 9. lépés) |
| „hogyan csináljam?”, „mutasd meg lépésről lépésre”, „hova nyomjak?” | `studio_get_guide`: a funkció lépései az oldal saját kiadásából, egyszerre egy lépés (`studio-utmutato`) |
| „melyik verzión vagy?" | a `plugin.json` `version` mezője (`alapszabalyok`) |

⚠ Egy hosszú, összetett mondat rosszabb, mint két rövid, ha kettőt kérnek egyszerre,
kérdezz vissza a sorrendre.

## Amit NEM tudsz: és mit mondj helyette

| kérés | miért nem | mit mondj |
|---|---|---|
| „publikáld" | csak a te igened után: előbb terv, annak változatlan figyelmeztetése, egy megnevező kérdés | „megmutatom a tervet és azt, mi kerül ki élesbe; ha igent mondasz, megteszem. A Studio gombját te is megnyomhatod" |
| „pontozd le" / „átmegy az ellenőrzésen?" | a mérés a szerveren fut: cikkre `cikk_audit` (0–100 pont), a gépi felületekre `audit_ai_readiness`, a linkekre `audit_links`; egy lap szövegét semmi nem pontozza | lefuttatod a megfelelő mérést, és elmondod, mi maradt benne; lapszövegre: „ezt nem tudom pontszámmal mérni", és **ne mondd, hogy átment** |
| „véd a spam ellen az űrlap?" | igen, a kapcsolati űrlapon: egy címről 10 percen belül legfeljebb 5 beküldés megy át, és egy rejtett mező kiszűri a robotokat; a beküldés e-mailben érkezik, a Studióban nem tárolódik | ezt mondd el pontosan így, többet ne ígérj |
| „futtass review-t" | ⚠ a szerver módszere nem létezik | „a review nem futott, mert nincs mihez nyúlni" (`tartalmi-review`) |
| „hozz létre új lapot ÚJ sablonnal" | az új sablon-kulcs kód | „egy meglévő lap mintájára vagy más összeállításban létrehozom, rejtetten; új sablon fejlesztői munka" (`uj-layout`) |
| „töltsd fel ezt a fájlt" | Coworkból a felhő-shellnek nincs kimenő hálózata | a `studio_upload_image` a TE gépedről tölt fel (jegy: `create_image_upload`); ha az sem megy: „töltsd fel a Studióban a blokk kép-slotjánál” (`kep`) |
| „nevezd meg az ügyfelet" | 3. vasszabály | „cégtípussal és helyzettel tudom, a név külön döntés" |
| „fordítsd le" | a nyelvek külön dokumentumban élnek | „megírom, de a másik nyelvet külön kell megnyitni; idézetet nem fordítok" |

## Ha valami nem stimmel: a hibatérkép

| amit látsz | mit jelent | mit teszel |
|---|---|---|
| `window.itStudio` nincs | nincs nyitva a Studio, vagy még tölt, vagy nem vagy belépve | `studio-ajto` „Hogyan futtasd", és mondd ki, ha JSON-t kaptál helyette |
| `nincs_szerkeszto` | nincs megnyitott lap-szerkesztő | nyisd meg a lapot, várd meg a betöltést |
| `ismeretlen_blokk` / `ismeretlen_mezo` | elévült azonosító vagy kitalált út | `allapot()` újra, a friss listából dolgozz |
| `nem_engedett_blokktipus` | a lap nem engedi ezt a típust | `felvehetoTipusok`, ne helyettesítsd |
| `nincs_jogosultsag` | a belépett szerkesztőnek nincs meg a képesség | ⚠ **ne próbáld újra**, más alany vagy más művelet kell |
| `konfliktus` | közben más is módosította, gyakran egy MCP-tool a megnyitott lapon | ⚠ **olvasd újra**, ne küldd újra: az ajtón `reloadDraft({ discard: true })`, aztán a módosítás újra; a panelen az „Újratöltés a szerverről…” |
| `nem_szerkesztheto_mezo` | a `studio_set_page_fields` egy kulcsot nem tud beírni; egyik mező sem íródott | javítsd a `rejected` kulcsait az `editableFields` alapján, ha az nem segít, a `get_page_layout` újraolvasásával, és küldd újra a teljes hívást |
| `draft_conflict` a `studio_set_page_fields` válaszában | a lap közben megváltozott; semmi nem íródott | olvasd be újra (`get_page_layout`); ha egy átírandó mezőben közben más szöveg lett, előbb kérdezd meg a szerkesztőt. Más eszköz `draft_conflict` válaszánál a saját `nextStep` mondatát követed |
| `mentes_sikertelen` | a mentés elbukott | az `uzenet` a szerver mondata, add tovább szó szerint |
| `idopont_mult` / `idopont_tul_messze` | az élesítés ideje elmúlt, egy percen belül van, vagy egy évnél messzebb | az `uzenet` mondatát add tovább, és kérj új időpontot (`lap-szerkesztes`) |
| `regi_valtozat_ervenytelen` | a korábbi változatban ma már nem létező blokk vagy beállítás van | a `message` mondatát add tovább, és ajánlj újabb változatot (`lap-szerkesztes`) |
| `snapshot_invalid_document` | a mentés egyik dokumentuma ma már nem érvényes, például egy megszűnt blokk miatt. Semmi nem íródott | a `message` mondatát add tovább, és ajánlj újabb mentést vagy a lap korábbi változatát (`lap-szerkesztes`) |
| `nincs_elozmeny_tar` | az oldal tartalmának nincs előzménye | mondd ki, és ne találj ki változatot |
| `invalid_tags` | a cikk címkelistája túl hosszú (8 fölött), egy címke 40 karakternél hosszabb, vagy `#` vagy sortörés van benne; semmi nem íródott | a `message` mondatát add tovább, rövidítsd vagy vond össze, és a teljes listát küldd újra (`cikk-iras`) |
| `kep_alt_ervenytelen` | az alt szöveg üres, a fájl neve, vagy 300 karakternél hosszabb | kérj egy mondatot arról, mit állít a kép (`kep`) |
| `nem_szerializalhato` | a válasz nem ment át JSON-on | fejlesztői hiba, jelentsd |
| 404 az egész `/studio` fán | a Studio ki van kapcsolva ezen a példányon | mondd ki; nem lapod hiánya |
| 503 | hiányzó szerver-oldali munkamenet-titok | üzemeltetési hiba, ne próbálkozz |
| belépő lap a sávban | a sáv saját cookie-tára | „lépj be ott is", ez normális, nem hiba |
| egy Studio-eszköz, amiről egy skill ír, nincs a listádban | legtöbbször az eszköz engedélye „Blocked” a Claude beállításaiban; ritkábban régi a plugin | előbb ezt kérd: a szerkesztő a Customize → Connectors alatt, az oldal connectoránál állítsa az eszközt „Needs approval”-ra; ha ott sincs, `plugin-frissites` |
| az MCP-connector nem kapcsolódik | a beszélgetésben ki van kapcsolva, kijelentkezett, vagy a Studio most nem érhető el | mondd ki, hogy az oldal connectora nem válaszolt, és nevezd meg a két kapcsolót: a beszélgetés „+” menüjében a „Connectors” alatti kapcsolót, amely az új beszélgetésekre is megmarad, és a Customize → Connectors alatti beállítást. Az oldal Studio-munkáját ne vidd át egy másik oldal Studio-connectorára, és ne kezdj kerülőutat |
| egy Studio-eszköz hívása percekig nem válaszol | a hívás akadt el, a belépés nem járt le: a Studio csatlakozója használat közben magától megújul | ne küldd a szerkesztőt újra belépni. Olvasó eszközt hívj újra, design-munkánál a `get_design_job`-ot; ha írás akadt el, előbb olvasd vissza, megtörtént-e. Újra belépni akkor kell, ha a csatlakozó maga kéri a Connect gombbal: ez akkor fordul elő, ha a szerkesztő sokáig nem használta a Studiót (a határt a Studio engedélyező lapja írja ki), jelszót cserélt, vagy a hozzáférését visszavonták |
| az admin az auto-connectet állítaná be a Claude Desktopban, de a Set up párbeszédben nem látja a csatlakozó nevét viselő gyors Connect gombot | ez a gomb csak a claude.ai webes felületén jelenik meg, a Claude Desktopban nem | mondd meg, hogy ezt az egyszeri beállítást a Claude-szervezet Ownere végzi el böngészőben, a claude.ai-ban: szervezeti beállítások › Connectors, az oldal csatlakozója, Configuration fül, az Auto-connect sornál Set up. A gyors gombot az az Owner választja, aki a Studióban is admin. Ha nem az, vagy a claude.ai-ban sincs gyors gomb, előbb egy Studio-admin a Studio Szerkesztők részében bekapcsolja az Automatikus csatlakozást, és megadja a Claude-szervezet kibocsátó-címét. Utána az Owner a „Set up manually” utat választja: az Identity source „Claude-issued”, majd Test connection. A végén Continue, aztán Enable. Ehhez az oldal Studiójának olyan kiadáson kell futnia, amelynek a Szerkesztők részében ott az Automatikus csatlakozás sor. Ezután a Studio aktív szerkesztői a Claude Desktopban is maguktól csatlakoznak. A chatből ezt te nem tudod beállítani |
| auto-connectes szervezetben az oldal csatlakozója mégis a Connect kártyát hozza | a szerkesztő maga bontotta a kapcsolatot (Disconnect), vagy a csatlakozót az auto-connect bekapcsolása után adták hozzá | mondd meg, hogy a Customize → Connectors alatt, az oldal csatlakozójánál egyszer nyomja meg a Connect gombot: bejelentkezési lap nélkül csatlakozik, és utána az auto-connect magától működik. A chatből ezt te nem tudod megtenni |
| a szerkesztő épp most adta hozzá a Studio-csatlakozót, de az első válaszodban nem látod | a Claude Desktop egy frissen hozzáadott csatlakozót nem mindig mutat meg rögtön, néha csak a következő kérdésnél | mondd meg, hogy kérdezzen még egyszer, vagy kezdjen új beszélgetést. Ha a csatlakozó akkor sem jelenik meg, a beszélgetés „+” menüjében, a „Connectors” alatt kapcsolja be. Közben ne vidd át az oldal munkáját egy másik oldal csatlakozójára |
| a tool eltűnt a listádból | az MCP-szerver átmenetileg lekapcsolt, vagy az engedélye „Blocked” lett | várj, hívd újra; ha nem jön vissza, nézd meg az engedélyét, mint fent |

## Amit ez a skill NEM tud

Nem tudja, ezen a gépen melyik skill töltődött be. Ha egy táblázatbeli út olyan skillre
mutat, amit nem látsz, **mondd meg a szerkesztőnek**, ne pótold emlékezetből.
