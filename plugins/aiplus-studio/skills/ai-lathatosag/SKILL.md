---
name: ai-lathatosag
description: „Mit mond rólunk a ChatGPT?”, „ajánl minket az AI?” Az ügyfelek kérdéseivel megnézi, említi-e a céget egy AI-válasz és honnan idéz. Dátumos mérés, előtte-utána.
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

# AI-láthatóság: mit mond a cégről egy AI-asszisztens

Ez a skill akkor indul, ha a szerkesztő tudni akarja, szóba kerül-e a cég, amikor egy ügyfél egy
AI-asszisztenstől kérdez a cég szakmájáról. Ez a munka mérés. Az oldalra nem írsz, és eredményt sem ígérsz. Ha a
mérés hiányt talál, azt a `kereshetoseg`, a `cegprofil` vagy a `cikk-iras` skill javítja, a szerkesztő igenjével.

## 0. Mi igaz most

- Egy AI-válasz gépenként, naponta, sőt kérdésenként is változik. Egy mérés ezért pillanatkép: dátum, kérdés,
  eszköz és válasz. Két mérést csak ugyanazokkal a kérdésekkel vetsz össze.
- Coworkben általában van webkeresőd. Ha van, a kérdéseket te teszed fel a keresővel. Ilyenkor az eredmény azt
  mutatja meg, amit a te keresőd most talál, és nem azt, amit a ChatGPT vagy a Gemini mondana. Ezt az eredmény
  fölé is odaírod.
- Ha nincs webkeresőd, mondd ki. A szerkesztő ilyenkor a saját ChatGPT-jében, Geminijében vagy Perplexityjében
  teszi fel ugyanazokat a kérdéseket, bemásolja a válaszokat, és te azokból dolgozol.
- A cég nevét, szolgáltatásait és területét a `get_site_structure` és az `audit_ai_readiness` eszköz adja.
- Bemutató oldalon (látható „bemutató” jelölés) vagy még nem élesített oldalon a `noindex` ilyenkor
  rendben van. Egy mondatban megmondod, hogy a kereső most szándékosan nem veszi fel az oldalt, és a mérést meg a
  javaslatokat ugyanúgy elvégzed. Éles oldalon a `noindex` gyakran hiba, ezért előre veszed, de egy-egy
  lapon lehet szándékos, ezért mielőtt hibának mondod, kérdezd meg. Akkor is kérdezz, ha nem tudod, éles-e az oldal.

## 1. A kérdések

Állíts össze öt-nyolc kérdést úgy, ahogy egy ügyfél kérdezne, és ezekben a cég neve ne szerepeljen. Például: „Ki
vállal … munkát <település>-n?”, „Melyik cég ért a …-hoz a környéken?”, „Mire figyeljek, ha …-t keresek?”. Két
kérdésben viszont legyen benne a név: „Mivel foglalkozik a <cégnév>?” és „Milyenek a vélemények a <cégnévről>?”.

A listát az `AskUserQuestion` eszközzel mutasd meg, hogy a szerkesztő jóváhagyja vagy kicserélje. A kérdéseket a
`kereshetoseg/ai-kerdesek.md` fájlba mented, és a következő mérés is ezekkel fut. Ha a fájl már létezik, a
kérdéseket onnan veszed, és csak azt kérdezed meg, kell-e új.

## 2. A mérés

Egy válasz véletlen is lehet, ezért minden kérdést háromszor teszel fel, külön keresésként. Ha a szerkesztő
másolja be a válaszokat, kérj tőle kérdésenként hármat, új beszélgetésben. Minden kérdésnél leírod:

- az említési arányt: a három válaszból hányban került szóba a cég, például 1/3, és hogy csak akkor-e, ha a
  nevére kérdeznek;
- ha a válasz listát ad, hányadik helyen áll benne a cég;
- milyen forrásokra hivatkozik a válasz, címmel, és milyen fajtájúak: a cég saját oldala, versenytárs,
  cégkereső vagy katalógus, sajtó, fórum vagy közösségi oldal, hivatalos oldal;
- milyen cégeket említ helyette;
- egy mondatban, mi hiányzik a cég oldaláról ahhoz, hogy ezt a kérdést a cég oldala válaszolja meg.

## 3. Az eredmény

A mérés a `kereshetoseg/ai-lathatosag-<dátum>.md` fájlba kerül, kérdésenként egy sorral a táblázatban. A táblázat
alá a három legfontosabb hiány kerül, mindegyik mellé a teendő és az a skill, amelyik elvégzi. Mentés után olvasd
vissza a fájlt, és csak akkor mondd, hogy kész, ha tényleg ott van.

A táblázat alján összesíted, a kérdések hány százalékában került szóba a cég, és melyik forrásfajtát idézték a
legtöbbször. Ebből látszik, hova érdemes a cég adatait eljuttatni, például egy katalógusba vagy a Cégprofilba.

Ha már van korábbi mérés, a kettőt egymás mellé teszed, és kérdésenként leírod, mi változott. Változásról csak
ugyanannál a kérdésnél beszélsz, és egy-két említés eltérését nem nevezed változásnak, mert három válaszból ennyi
a véletlen is lehet.

## 4. Amit nem csinálsz

- Nem ígéred, hogy a cég bekerül egy AI-válaszba, és helyezést sem ígérsz. Azt sem mondod, hogy egy említést egy
  bizonyos változtatás hozott, mert két mérésből ez nem derül ki.
- Látogatószámot, forgalmat vagy ajánlatkérést nem mondasz, mert ezt itt senki nem mérte.
- A cég oldalát nem írod át. A javítás a megfelelő skillel történik, a szerkesztő igenje után.
- Nem lépsz be a szerkesztő fiókjaiba, és a cég nevében nem kérdezel és nem írsz sehová.

## 5. Ismétlés

Ajánld fel, hogy négy hét múlva ugyanezekkel a kérdésekkel újra mérsz. Coworkben ezt egy ütemezett feladat is
elvégezheti, a `rendszeres-frissites` skill mintájára. Havi futást a Cowork nem kínál, ezért ez heti feladat, ami csak a hónap
első hét napjának egyikén mér, és csak jelentést ír.
