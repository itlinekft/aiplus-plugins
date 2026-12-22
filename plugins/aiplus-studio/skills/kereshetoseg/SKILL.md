---
name: kereshetoseg
description: „Találjanak meg a keresőben”, „mit mond rólunk a ChatGPT?”, SEO. Az oldal címei, leírásai és cégadatai a cég saját szavaival, piszkozatba; a közzététel a szerkesztőé.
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

# Kereshetőség: hogy a kereső és az AI-asszisztens jól olvassa az oldalt

Ez a skill akkor indul, ha a szerkesztő azt kéri, hogy találják meg az oldalt a keresőben, vagy azt kérdezi,
mit mond a cégről egy AI-asszisztens. A munka végig a meglévő szövegből dolgozik. Új állítást, számot vagy
ügyfelet nem írsz bele. A szöveg-írás piszkozatba megy (a menünek nincs piszkozata), és
magadtól nem teszel közzé; ha kéri, az 1. vasszabály szerint (terv, kérdés, igen).

## 0. Mi igaz most

- Hívd meg az `audit_ai_readiness` eszközt. A pontszám mellett a `findings` mondja meg, melyik lapnak
  hiányzik a címe vagy a leírása, és melyik cégadat áll még a sablon minta-során. Ezt a listát mutasd meg a
  szerkesztőnek, a helyekkel együtt. Ugyanezt a pontszámot a szerkesztő a Studio „Indulás” fülén is látja.
- A `get_site_structure` adja a lapok listáját, a `get_page_layout` egy lap szövegét.
- Ha tudsz weboldalt olvasni, nézd meg az élő kezdőlap címét és leírását, és az oldal `/llms.txt`
  címét is. Ez a fájl a gépeknek foglalja össze az oldalt. Hogy melyik AI-szolgáltató olvassa, azt egyik
  sem erősítette meg, és a Google keresője nem veszi figyelembe, ezért hatást ne ígérj tőle. Ha nem tudsz
  weboldalt olvasni, ezt mondd ki, és az audit eredményéből dolgozz.
- Nézd meg, hogy a cég neve, címe, telefonszáma és e-mail címe mindenhol ugyanaz-e: a láblécben, a
  kapcsolat-blokkban, a lapok szövegében és a cégadatokban. A cégadatokat a `get_company_details` adja meg.
  Mindegyik legyen látható szövegként is az oldalon. Ha valahol eltér, mutasd meg a szerkesztőnek, és kérdezd
  meg, melyik a jó.
- Bemutató oldalon (látható „bemutató” jelölés) vagy még nem élesített oldalon a `noindex`, akár a válasz
  `x-robots-tag` fejlécében, akár a lap forrásában látod, ilyenkor rendben van, és nem hiba. Egy mondatban
  mondd meg, hogy ezt az oldalt a kereső most szándékosan nem veszi fel, aztán nézd tovább a címet, a leírást és az
  AI-eszközöknek szóló részt. Ilyenkor a jelentést ne ezzel kezdd, éles oldalon viszont a `noindex`
  gyakran hiba, és azt előre veszed. Egy-egy lapon lehet szándékos is, mert a szerkesztő a SEO fülön beállíthatja, ezért
  mielőtt hibának mondod, kérdezd meg. Akkor is kérdezz, ha nem tudod, éles-e az oldal.
- Ha a `robots.txt` tiltást tartalmaz, válaszd szét, mire vonatkozik. A keresőrobotok (Googlebot, Bingbot,
  OAI-SearchBot, Claude-SearchBot, PerplexityBot) a találatokért olvasnak. A tanító robotok (GPTBot,
  ClaudeBot, Google-Extended, CCBot) modelltanításhoz gyűjtenek. Az egyik tiltásából a másikra nem
  következtetsz, és a tanító robotok engedése vagy tiltása a cég döntése.

## 1. Mire keresnek

Kell néhány kifejezés, amire a cég ügyfelei keresnek. Ha tudsz weboldalt olvasni, a Google magyar
kiegészítéseit kérheted le: `https://suggestqueries.google.com/complete/search?client=firefox&hl=hu&q=<kifejezés>`.
Ha nem tudsz, kérdezd meg a szerkesztőt az `AskUserQuestion` eszközzel: adj három-négy valószínű
kifejezést a lapok szövegéből, a többit a „Más” opcióban írja meg.

Keresési számot, forgalmat vagy helyezést nem mondasz, mert ezt itt senki nem mérte.

## 2. Melyik kifejezés melyik laphoz tartozik

Egy kifejezés egy laphoz tartozik. Írd le egy táblázatban: kifejezés, lap, a lap mostani címe. Kérdezd meg
az `AskUserQuestion` eszközzel, hogy így maradhat-e. Ha két lap ugyanarra a kifejezésre pályázik, a
szerkesztő döntse el, melyiké legyen.

**Ha egy kifejezéshez nincs lap.** Egy egylapos oldal csak egy kérdésre felel jól. Ha a keresők mást
keresnek, mint amiről a kezdőlap szól, javasolj új lapot arra a kérdésre, például egy program
feltételeire vagy egy másik ügyféltípusra. A javaslatot a szerkesztő hagyja jóvá. Utána:

- A `get_site_structure` megmondja, melyik meglévő lap szerkezetéből érdemes indulni, a `create_page`
  ebből rejtett lapot készít. A lap addig nem látszik, amíg a szerkesztő közzé nem teszi.
- A tényeket hivatalos forrásból veszed, a `forras-lap` skill szerint, dátummal. Amit a forrás nem mond,
  az nem kerül a lapra.
- A cserepróba: ha a lap szövegében kicseréled a program vagy a szolgáltatás nevét egy másikra, és a
  szöveg ugyanúgy igaz marad, akkor a lap nem mond semmi sajátot. Ilyenkor vagy konkrét tény kerül bele,
  vagy a lapot összevonod egy másikkal.
- A menüpontot a `create_page` csak megtervezi. Az `edit_menu` a saját tervével, a szerkesztő igene után teszi fel,
  vagy ő maga a Studio Menü fülén.

## 3. Írás, piszkozatba

**A cégadatok.** A rövid leírás, a szolgáltatások listája, a terület, a nyitvatartás (`nyitvatartas`) és a
cég máshol élő profiljainak linkje (`profilok`, például a Google Cégprofil és a Facebook-oldal) a
`set_company_details` eszközzel kerül be. Ezekből lesz az `llms.txt` bevezetője és szolgáltatás-listája, és a keresőben megjelenő leírás.
A szöveget a lapokon már álló mondatokból állítsd össze. Ha valami nincs a lapokon, kérdezz.

- Amíg az oldal épül, az eszköz azonnal ment. Élő oldalon nem élesít: az értékek kitöltve várnak a Studio Cégadatok
  fülén, és a szerkesztőnek csak át kell néznie őket, aztán mentenie. Nyisd meg neki a válaszban kapott `studioUrl`-t
  a beépített böngésző új fülén.
- Egyszerre egy javaslat várhat, és az újabb hívás felülírja a korábbit. Élő oldalon ezért minden mezőt, amit be
  akarsz vinni, egy hívásban küldj el.
- „MINTA:”-val kezdődő értéket soha ne küldj.

**A lapok címe és leírása.** A megnyitott lapon a Studio ajtajának `seoIr('title', …)` és
`seoIr('description', …)` hívása írja őket a piszkozatba (`studio-ajto` skill). Egyszerre egy lapon
dolgozz, és mentés előtt mutasd meg a régit és az újat egymás mellett.

**A cikk címe és összefoglalója.** Ha egy cikk címe vagy összefoglalója túl hosszú, hibás, vagy a szerkesztő át
akarja íratni, a `studio_set_article_fields` írja a cikk piszkozatába, a `cikk-iras` skill szerint. Az összefoglaló a
cikk leírása a keresőben, ezért a 4. pontban a címre és a leírásra megadott hossz itt is csak javaslat. Közzétenni
magadtól nem teszed. Ha a csatlakozó nem listázza az eszközt, ezt mondd meg, és ne kerüld meg.

**A lap szövege.** Ha egy lapról hiányzik, hogy mit csinál a cég és kinek, a `lap-szerkesztes` skill
szerint egy két-három mondatos meghatározás kerülhet a főcím alá, a lap meglévő szövegéből.

## 4. Írási szabályok

Ezek javaslatok, nem a szerver szabályai. Ha egy cím rövidebb vagy hosszabb, az oldal attól még működik.
Ha egy cím vagy leírás kilóg a sávból, mondd meg a szerkesztőnek, hány karakter, és tegyél mellé egy
rövidebb vagy hosszabb változatot, amit elfogadhat. A többi munkát emiatt nem állítod le.

- A cím 30–65 karakter, a márkanév a végén. A lap kifejezése a cím elején álljon, és a főcímben is
  szerepeljen. Helyi szolgáltatásnál a szolgáltatás és a település, de csak olyan településé, ahol a cég
  valóban dolgozik.
- A leírás 110–165 karakter. Ugyanez a mondat lesz a lap sora az `llms.txt` fájlban.
- Minden lapnak saját címe és leírása van. A leírás nem a cím megismétlésével kezdődik, nem ismétli a
  márkanevet, és nem olyan felszólítással zárul, ami minden lapon ugyanaz, mint a „Kérjen ajánlatot most!”.
- Egy lapon egy főcím legyen.
- Egy szakasz a válasszal kezdődjön, a magyarázat utána jön.
- Szám csak látható szövegként, a forrásával és a dátumával. Szám forrás nélkül nem kerül ki.

## 5. Amit soha nem írsz le

- Helyezést, első helyet, több látogatót vagy több ajánlatkérést nem ígérsz. Az `llms.txt` és a
  strukturált adat a gépnek írja le az oldalt, de hatást nem ígérsz tőlük. A gyakori kérdések jelölésétől
  sem jelennek meg a válaszok a Google találatai között, ezt a kiemelést a Google megszüntette.
- Az oldal szövegébe nem kerül „SEO” vagy „GEO”. Úgy írd, ahogy a látogató mondaná: a keresőben, egy
  AI-asszisztens válaszában.
- Adatvédelmi vagy jogi megfelelést nem állítasz, és azt sem, hogy semmilyen adat nem hagyja el a gépet. Ezt itt
  senki nem mérte.
- Ügyfelet nem nevezel meg, a vasszabályok szerint.

## 6. Ellenőrzés és közzététel

- Hívd meg újra az `audit_ai_readiness` eszközt. A cégadat azonnal látszik benne, a lapok címe és leírása
  a közzététel után.
- Ha tudsz weboldalt olvasni, a Google ingyenes sebességmérője megmondja, milyen gyors a kezdőlap telefonon:
  `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<a lap címe>&strategy=mobile`. A válaszból a
  `loadingExperience` mezőt olvasd: ha van benne adat, az valódi látogatók mérése, ha nincs, akkor csak a
  laborban mért értéket mondhatod el, és ezt ki is mondod. Lassú lapnál a nagy képeket nézd meg először.
- A `kesz-jelentes` skill szerint jelentsd, mi változott, lapról lapra.
- Magadtól nem teszel közzé; ha kéri, az 1. vasszabály szerint (terv, kérdés, igen).

## 7. Utána

Élő oldalon a Studio minden közzétételkor szól a Bingnek és az IndexNow-t olvasó többi keresőnek. A Google
ebből nem kap jelzést, magától olvassa újra a lapokat, és ez napokig is eltarthat. Gyorsabb, ha a szerkesztő a
Google Search Console-ban kéri az újraindexelést, a saját böngészőjében. Ezt megnevezed, de nem te
csinálod. Hogy egy AI-asszisztens mit mond a cégről, azt az `ai-lathatosag` skill méri meg, dátummal, és négy hét múlva
ugyanazokkal a kérdésekkel újra.
