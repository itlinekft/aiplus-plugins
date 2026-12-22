---
name: cikk-iras
description: Cikk írása és javítása a weboldalra, ⚠ ELŐSZÖR: az MCP a cikk DRAFTJÁBA ír, és a publikálás a Studio cikk-nézetén megy, a szerkesztő igene után vagy a gombjával.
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

# Cikk-írás: és ami ma a valóság

## ⛔ ELŐSZÖR EZT: a cikk a tárban él, a DRAFTBA írsz, és a publikálás külön lépés

⚠ **Mérve 2026-09-27 (az oldal weboldal-tára, `dev`).** A cikk a tartalom-tárban él (markdown törzzsel), a
lap életciklusát kapta, de a törzse NEM blokk-alapú:

| a lapnál | a cikknél |
|---|---|
| blokk-alapú dokumentum, az ajtón mezőnként írható | markdown törzs; az MCP `cikk_*` toolja írja, **bekezdésenként** |
| az írás a lap draftjába megy | az írás a cikk **DRAFTJÁBA** megy, az élő cikk változatlan |
| Publikálás… · Élesítés · Elrejtés… · Archiválás… | **ugyanezek**, a Studio cikk-nézetén (`/studio?cikk=<szlug>`) |
| az ajtó terv-műveletei a megnyitott lapra | **ugyanezek** a megnyitott cikkre, a szöveg-írók ott `nem_tamogatott`-at adnak |

A menet:

1. **Új cikk:** `cikk_letrehoz`, mindig REJTETT (nem látja a látogató). Utána `cikk_audit`,
   és a megállapítások `where.blockId`-jával `cikk_blokk_ir`.
2. **Élő cikk javítása:** ugyanaz a `cikk_blokk_ir`, ⚠ a válasz `draft: true`-t mond: a
   látogató a RÉGI szöveget látja, amíg a szerkesztő ki nem viszi. Ezt mondd ki a jelentésben.
3. **Kivitel:** a Studio cikk-nézete, a Tartalmak fülön a cikk sorának **Szerkesztés** linkje.
   Ott a draft-előnézet és a sáv. A gomb neve, amit a szerkesztőnek mondasz:
   **Publikálás…** (a draft lesz az élő szöveg; a láthatóság nem változik), **Élesítés** (a cikk
   láthatóvá válik; cím és összefoglaló kell hozzá), **Elrejtés…**, **Archiválás…**.
   Amíg a cikken piszkozat vár, a sorrend Publikálás…, utána Élesítés. Fordítva a Studio vagy elutasítja az
   Élesítést, vagy a korábbi szöveget teszi láthatóvá. Új cikknél, ha a `cikk_letrehoz` után még írtál bele (blokk, kép,
   cím, címke), mindig ezt a sorrendet mondd. Lapnál ugyanez a szabály.
4. **Ha a szerkesztő TŐLED kéri** („publikáld", „élesítsd"): az ajtón, a cikk-nézetben, az 1.
   vasszabály szerint, kész-jelentés, a szerver TERVE változatlanul, egy megnevező kérdés, és kifejezett
   igen után ugyanazzal az azonosítóval alkalmazod. A cikk-nézet sávjának gombját ő is megnyomhatja. „Publikáld és élesítsd" → EGY terv
   (`kozzetetelEsElesites`), nem kettő egymás után.
5. **Időzített élesítés** („tedd ki a cikket hétfő reggel 8-kor”): ugyanaz, mint a lapnál (`lap-szerkesztes`,
   „Időzített élesítés”), a cikk-nézet ajtaján: `lathatova(undefined, { idopont })` → a terv kimondja az időt → igen →
   ugyanazzal az `idopont`-tal és azonosítóval újra. Az időpont lesz a cikk megjelenési dátuma is. Élő cikkre nem adható.
   A szerkesztő a cikk-nézet sávjában az „Időzítve…” gombbal is megteheti; a linkre tedd rá a tervezett időt
   (`…/studio/?cikk=<szlug>&mod=agent&idopont=<ISO, a + jele %2B>`), és az ablak azzal nyílik.
6. **Archivált cikk vissza:** `archivum()` sorolja (`articles/<szlug>`), `lapVisszaallit` állítja
   vissza, TERVET ad; a szerkesztő igene után te alkalmazod, vagy ő az Archívumban a „Visszaállítás…" gombbal. A cikk REJTETTEN
   jön vissza.

⚠ **A blokkot nem találgatod.** Az azonosító a legutóbbi `cikk_letrehoz`, `cikk_blokk_ir` vagy `add_article_image`
válasz blokklistájából jön, vagy a `cikk_audit` megállapításából, és írás után elmozdulhat. A számozás minden blokkot
számol, a címsorokat és a képeket is, ezért a `p3` általában nem a harmadik bekezdés. Ha nem egyértelmű, melyik
blokkról van szó, kérd el a bekezdés első szavait. Ha így sincs azonosító, mondd meg, hogy ezt a bekezdést most nem
tudod biztosan eltalálni.

⚠ **Külön, keresett publikáló tool nincs.** Ha a szerkesztő azt kéri, hogy „MCP-n tedd ki",
a válasz a cikk-nézet ajtaja (a 4. pont: terv, igen, majd ugyanaz a terv), vagy a gombja, nem egy keresett tool.

⚠ **Ne kezdj fájlt szerkeszteni a tartalom-tárban „amíg úgyis itt vagyunk".** A tár kulcsait a
toolok és a Studio írják; egy kézi szerkesztés megkerüli a draftot, az auditot és a kaput.

⚠ A törzs blokk-modellre költözése későbbi, külön lépés, ha a szerkesztő azt hallotta, hogy a
cikk „mezőnként" szerkeszthető, az a terv, nem a mai felület.

## Ami MA is a te dolgod

### 1. A forrás-lap, mielőtt egy sort írnál

`forras-lap` skill. Cikknél ez nem formalitás: a cikk az a műfaj, ahol a legtöbb szám és
dátum kerül szövegbe, és a hihető, de hamis szám itt a legdrágább.

### 2. A frontmatter mezői: a mai listát ONNAN olvasd

A cikk fejléce rögzített mező-készlettel dolgozik (cím, slug, dátum, leírás, címkék,
olvasási idő, közönség, nyelv, és sorozatnál a sorozat-mezők).

⚠ **Mérve: NINCS `type` mező.** Ha a szerkesztő „cikk-típust" említ, az egy másik rendszer
fogalma. Ami van: szabad címke-lista, és a tudástár-kártyáknak külön, zárt címke- és
közönség-készlete.

⚠ **A pontos, mai mező- és készlet-listát ne innen vedd.** Ha a szerkesztő olyan mezőt vagy címkét kér, ami a fenti felsorolásban nincs, ne találd ki: kérdezd meg, mielőtt beírnád. Egy ide másolt lista a következő bővítésnél csendben hazudna.

### 3. A nyelv

A mély-technikai cikkek alapból **angolul** íródnak, és a magyar oldalon jelezzük, hogy a
cikk angol. A pontos alakot a publikálási lap mondja meg. Ha a szerkesztő magyar cikket kér
egy angol sorozatba, az szerkesztői döntés, kérdezd meg.

### 4. A szöveg alakja

A `hangnem` skill áll. Amit cikknél külön érdemes szem előtt tartani:

- **Az első mondat válaszoljon**, ne vezessen fel. A felvezető bekezdés a dísz-kategória.
- **A mechanizmust írd le, ne a hatást minősítsd.**
- **Megbízó nem szerepel néven**: cégtípus és helyzet igen (3. vasszabály).
- **A cégről szóló méret- és pénzügyi szám tilos** (`hangnem` 3. szakasz).

### 5. Címkék („címkézd fel a cikket”)

A cikk címkéi a cikk alatt, a törzs után látszanak, és mindegyik a `/kereses/?cimke=…` listára visz, ahol a
látogató az azonos címkéjű cikkeket látja, a legújabbal kezdve.

1. Előbb nézd meg a `get_site_structure` cikk-soraiban, milyen címkéket használ már az oldal (`tags`, és ha a
   piszkozatban más, `draftTags`). Ha a szerkesztő által mondott címke már megvan, azt használd, más írásmóddal ne
   vegyél fel újat. A szerver is így ment: egy kis- vagy nagybetűben eltérő címke a meglévő alakot kapja.
2. Új cikknél a `cikk_letrehoz` `tags` listája, meglévő cikknél a `studio_set_article_tags` (`slug`, `tags`). Ez a
   cikk TELJES listáját írja: ha egyet hozzáadsz, a régieket is küldd. Az üres lista törli a címkéket.
3. Legfeljebb 8 címke, egyenként legfeljebb 40 karakter, `#` és sortörés nélkül. Ha ezt megszegi a lista, semmi nem
   íródik (`invalid_tags`), és a válasz megnevezi az okot. Rövidítsd vagy vond össze, és küldd újra az egészet.
4. A címkék a cikk piszkozatába kerülnek: élő cikknél a látogató a régi címkéket látja, amíg a szerkesztő a
   cikk-nézeten meg nem nyomja a **Publikálás…** gombot. Ezt mondd ki.

Jó címke az, amire egy olvasó rákeresne: téma vagy anyag („akvarell”, „papír”), a célközönség („kezdőknek”). Ne
legyen benne a cég neve, és ne ismételje a cikk címét.

### 6. Cím és összefoglaló („rövidítsd le a cikk összefoglalóját”)

Ha egy meglévő cikk címe vagy összefoglalója túl hosszú, hibás, vagy a szerkesztő át akarja íratni, a
`studio_set_article_fields` eszközt hívod (`slug`, és a `title`, a `summary` vagy mindkettő). Az összefoglaló a cikk
leírása a keresőben és megosztáskor is.

A mostani címet és összefoglalót a cikk-nézeten olvasd el (`/studio?cikk=<szlug>&mod=agent`, az ajtó `allapot()` válaszának
`cikk` mezője, `studio-ajto`). Ha nem tudod elolvasni, kérd el a szerkesztőtől, és ne találd ki.

1. A cím legfeljebb 300, az összefoglaló legfeljebb 1000 karakter lehet. Üres értéket az eszköz nem fogad el, és az
   Élesítéshez mindkettő kell. Az összefoglaló ajánlott hossza 110–165 karakter. Ez tanács: 165 karakter fölött is
   elfogadja, 1000-ig.
2. Ha a szöveget te fogalmaztad meg, mutasd meg a régit és az újat, és csak a szerkesztő igene után írd be. Ha ő adta
   meg a pontos szöveget, írd be változtatás nélkül.
3. A válasz `summaryLength` mezője megmondja, hány karakter lett az összefoglaló. A változás a cikk piszkozatába kerül:
   élő cikknél a látogató a régit látja, amíg a szerkesztő a cikk-nézeten (`studioUrl`) meg nem nyomja a
   **Publikálás…** gombot. Ezt mondd ki. `changed: false` esetén semmi nem íródott.
4. Ha a válasz hiba, semmi nem íródott be: a `message` mondatát add tovább, és kövesd a `nextStep` mondatát. Túl hosszú
   értéknél rövidítsd, és küldd újra. Ha a sikeres válaszban `warnings` van, mondd el a szerkesztőnek.
5. Ha a csatlakozó eszközei között nincs `studio_set_article_fields`, előbb nézd meg egy új beszélgetésben is. Ha ott sincs,
   az oldal Studiója még régebbi kiadáson fut: ezt mondd meg, kérd meg a szerkesztőt, hogy szóljon az oldal
   üzemeltetőjének a frissítésért, és ne kerüld meg: ne hozz létre új cikket, és ne írd a címet vagy az összefoglalót a törzs blokkjaiba.

### 7. A kész-jelentés

Írás után a nyitott cikk-nézet magától frissül. Ha fél perc múlva is a régi szöveget mutatja, kérd meg a szerkesztőt,
hogy töltse újra.

Publikálást később csak akkor javasolj, ha a `get_site_structure` cikk-sorában a `pendingDraft` igaz. `false` esetén
nincs közzétételre váró piszkozat, a szerkesztő már kitehette. Ha a Studio nem ad ilyen mezőt, a cikk-nézet
`allapot().cikk.draftVan` értéke mondja meg ugyanezt. Ha egyiket sem tudod elolvasni, ne javasolj későbbi publikálást,
hanem mondd meg, hogy nem látod, vár-e piszkozat. A `status` `draft` értéke mást jelent: a cikk nem látható, és a
láthatóvá tételéhez Élesítés kell.

`kesz-jelentes` skill. Cikknél a `cikk_audit` megállapításai a mért rész, ezek TANÁCSOK, nem
kapu. A 8. rovat („amit NEM ellenőriztem") ma **biztosan nem üres**: a tartalmi review nem
futtatható (`tartalmi-review`). Ezt ki kell írni, nem elhallgatni. És kimondod: a szöveg a
DRAFTBAN van, a látogató a Publikálás…-ig a régit látja.

## Amit NE tegyél

| kérés | miért nem | mit mondj |
|---|---|---|
| „publikáld" | 1. vasszabály | megmutatod a tervet a cikk-nézet ajtaján, igent kérsz, és a gomb nevét is mondod: Publikálás… |
| „tedd ki MCP-n" | nincs külön publikáló tool | „a Studio cikk-nézetének ajtaján megy: megmutatom a tervet, és a te igened után kiteszem; a Publikálás… gombot te is megnyomhatod” |
| „írd át a címet a felületen" | a cikk-nézeten a szöveg-írók `nem_tamogatott`-at adnak | a `studio_set_article_fields` írja a cikk piszkozatába, a szerkesztő a Publikálás… gombbal teszi ki (6. pont) |
| „nézd meg, átmegy-e az ellenőrzésen" | a `cikk_audit` tanács, nem kapu | a megállapításokat sorold; ⚠ **ne mondd, hogy átment** |

⚠ **Nincs sikerjelentés proxy-jelből.** Az, hogy nem jött hibaüzenet, nem mérés, a
nyilvános `/articles/<szlug>.html` státusza és szövege a mérés.
