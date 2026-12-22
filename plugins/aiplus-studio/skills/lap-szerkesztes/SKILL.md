---
name: lap-szerkesztes
description: „Készítsd el az impresszumot / az adatkezelési tájékoztatót”, lapok szövege és blokkjai, a keret (felső sáv, lábléc, 404, átirányítás CSV-ből is), mentés az egész oldalról.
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

# Lap-szerkesztés: egy lap szövege és szerkezete

Ez a leggyakoribb munka: a szerkesztő néz egy lapot, és azt mondja, hogy „a nyitó bekezdés
legyen rövidebb". Ez a lap a menetről szól; a felület nyelvtana a `studio-ajto`.

⚠ **Ez a skill LAPRÓL szól, nem cikkről.** A lapok blokk-alapúak és az ajtón szerkeszthetők.
A cikkek ma **nem** azok, lásd `cikk-iras`.

## A menet a Studio ajtaján: négy lépés, és egyik sem ugorható

Ez a menet akkor kell, ha a szerkesztő a nyitott Studióban dolgozik veled, vagy blokkot is mozgatni kell. Ha csak
szöveget kell átírni, a következő rész egyszerűbb út.

1. **Állapot.** `window.itStudio.allapot()`, melyik lap, milyen blokkok, milyen mezők, van-e
   mentetlen munka. Innen minden.
2. **Terv.** Mondd el, MIT írnál át: blokk, mező-út, régi érték első pár szava → új érték.
   Egy mondatban, mezőnként. Ha a szerkesztő többet kért egyszerre, a terv mutatja meg, hogy
   jól értetted-e.
3. **Írás.** `mezoIr(blokkId, ut, ertek)` mezőnként. Egy mező egy hívás.
4. **Mentés, CSAK kérésre.** `ment()`. A lap DRAFTJÁBA ír; a látogató lapja nem változik.
   A kérés lehet kimondott („mentsd el"), vagy maga a feladat: ha a szerkesztő új lapot kért
   (`uj-layout`), a klón átírása nyelvenként a draftba mentéssel ér véget, ezt nem kell külön
   megkérdezni. A mentés sosem publikál.

⚠ **A 2. lépést ne hagyd ki azért, mert „egyértelmű".** A mezőnév és a felirat gyakran nem
ugyanaz, és a tévedés csak mentés után derül ki.

## Szövegmezők a connectorból

Ha a szerkesztő egy meglévő lap szövegét akarja átíratni („írd át a főoldal címét”, „töltsd ki a minta-lap szövegeit
a cégadatokból”, „legyen más a lap SEO-címe és leírása”), a `studio_set_page_fields` eszköz egy hívásban beírja a
lap piszkozatába. Ehhez a Studiót nem kell megnyitni.

1. **Olvasd be a lapot** a `get_page_layout` hívással. A kulcsok onnan jönnek: `editableFields[].path`
   (`blokkId/mező`), a fejléc szövegei a `fej[].path` (`header/title`), a SEO a `seoFields[].path` (`seo/title`,
   `seo/description`). Listaelem mezőjéhez az `include: "elements"` is kell. Kulcsot nem találsz ki. A kép mezőit hagyd ki
   a hívásból, mert egyetlen elutasított kulcs miatt az egész hívás elmarad. A lapon álló kép alt szövegét a
   `set_block_image` írja át, a `kep` skill szerint. A `studio_set_image_alt` csak a kép saját szövegét menti, attól a
   lapok nem változnak.
   A lap nyitó szövegeinél a `shownAs` mondja meg, minek látja a látogató a mezőt: `headline` a nagy cím, `eyebrow` a
   fölötte álló kis sor, `lead` az alatta álló bevezető. „A lap címe” kérésnél a `headline` jelű mezőket írod át, és ha
   több ilyen van, együtt adják a címet. A mező nevéből erre ne következtess: a főoldal nyitó blokkjában (`landing-hero`) például a `h1` a kis sor. Ha a Studio
   nem ad `shownAs` mezőt, nézd meg a lapon, melyik szöveg a nagy cím, vagy kérdezd meg a szerkesztőt.
2. **Mondd el, mit írsz át**, mezőnként. Ha a szöveget te fogalmaztad meg, csak a szerkesztő igene után írod be. Ha ő
   adta meg a pontos szöveget, azt változtatás nélkül írod be, külön kérdés nélkül.
3. **Egy hívás, egy nyelv.** A `fields` kulcs–szöveg párokat kap, egyszerre legfeljebb 60-at. A minta-lap összes
   mintaszövege mehet egy hívásban, ha elfér 60 mezőben, különben több hívásra osztod. A másik nyelvhez külön hívás kell, és magadtól nem fordítasz.
4. **A válasz után** mondd el közérthetően, mi került a piszkozatba (`written`), és nyisd meg a lap előnézetét a válasz `studioUrl` címén a Claude Desktop beépített böngészőjében, hogy a szerkesztő azonnal lássa a módosítást a jelenlegi élő oldal helyett. A szöveg a piszkozatban van, a látogató még nem látja: a szerkesztő a Studióban a „Publikálás…” gombbal teszi közzé, miután átnézte.
   Ha a gombhoz küldöd, a válaszod utolsó sora: „Ha megnyomtad, írd: kész.” A
   `warnings`, `guidelineWarnings` és `linkWarnings` sorait, a `saveMessage` mondatát és az `embedNormalized`
   jelzését add tovább.

Ha a válasz hiba, semmi nem íródott be. `nem_szerkesztheto_mezo` esetén a `rejected` megmondja, melyik kulcs és
miért, az `editableFields` pedig a közelükben írható kulcsokat: javítsd, és küldd újra a teljes hívást. Ha ez a lista
üres vagy nem segít, olvasd be újra a lapot. `draft_conflict` esetén is olvasd be újra. Ha egy átírandó mezőben
közben más szöveg lett, előbb kérdezd meg a szerkesztőt, felülírhatod-e. Más kódnál a válasz `message` mondatát add tovább, és kövesd a `nextStep` mondatát.

Amit ezzel az eszközzel nem csinálsz:

- nem publikálsz vele, mert csak a piszkozatba ír;
- blokkot vagy listaelemet nem veszel fel és nem törölsz, és hiányzó mezőt sem hozol létre vele;
- képet a `set_block_image` tesz be, a felső sávot és a láblécet a `set_site_frame_field` írja, cikket a `cikk-iras`
  szerint írsz.

Ha ugyanez a lap épp nyitva van a Studio szerkesztőjében, a hívás után a nyitott példány elavul: az ajtón
`reloadDraft({ discard: true })` tölti újra. Előtte nézd meg, van-e benne mentetlen munka. Ha van, az
`AskUserQuestion` eszközzel kérdezd meg a szerkesztőt, eldobhatod-e, és igen nélkül nem hívod. Ha az eszköz
nincs a listádban, a `segitseg` hibatérképe szerint nézd meg az engedélyét; régebbi Studiónál a szöveg az ajtón
írható, a fenti menetben.

## Ami a lapon áll: blokkok, mezők, props

- A lap **rendezett blokk-lista**; minden blokknak van `id`-ja és `tipus`-a.
- A blokk tartalma a **props**-ában él, és a szerkeszthető szöveg-mezőket az `allapot()`
  lapos `mezok` listája adja: `{ ut, ertek }`.
- Az **`ut` a props-fában vezető út**, `/`-elválasztva. A csupa számjegyből álló szegmens
  index (tömb-elem), a többi kulcs.

⚠ **A mező-utat SOHA ne találd ki, és ne következtesd ki a felirat alapján.** Az `allapot()`
adja; ha nincs ott, akkor ma nem szerkeszthető innen.

## Blokk felvétele, mozgatása, törlése

| kérés | hívás | amit tudnod kell |
|---|---|---|
| „vegyél fel egy GYIK-et" | `blokkFelvesz(tipus)` | csak a `felvehetoTipusok` elemei; az új blokk a lap **végére** kerül, **üres** szövegekkel és kép nélkül: töltsd ki, vagy élesítés előtt töröld |
| „vidd feljebb" | `blokkMozgat(id, "fel")` | egy lépés, nem tetszőleges pozíció |
| „ezt vedd ki" | `blokkTorol(id)` | ⚠ a blokk szövege ELVÉSZ, mentés előtt mutasd meg, mi tűnik el |

⚠ **A `felvehetoTipusok` NEM a katalógus.** A lap `allow` listája metszve azzal, amihez van
minta. Egy típus létezhet a rendszerben úgy, hogy ezen a lapon nem vehető fel, ez nem hiba,
hanem a lap szerkezete. Ha a szerkesztő olyat kér, ami nincs a listán, **mondd meg**, és ne
helyettesítsd „hasonlóval".

⚠ **Ha a kért vizuális szerkezethez nincs blokktípus, az fejlesztői munka.** Ne rakd ki
közelítéssel, a közelítés rosszabb, mint a nemleges válasz, mert úgy néz ki, mintha kész
lenne.

## Ha egy szöveg nem írható

Az oldalon kétféle szöveg van. Amit a `get_page_layout` (vagy a `lapSzerkezet`) mezőként felsorol, azt te
írod. Ami nincs a mezők között, például egy címke vagy jelvény egy design-elemen belül vagy a fejléc egy
felirata, az az oldal design-kódjában van, és a Studióból nem írható át. Egy blokk linkje (`href` mező) ma már
mező: lásd a „Link célja” részt.

Ha a szerkesztő ilyet kér, ne próbálkozz vele újra és újra. Mondd meg egy mondatban, miért nem megy: „ez a
szöveg az oldal kódjában van, nem a tartalomban, ezért a Studióból nem tudom átírni”. Ha a szerver utasította
el, az elutasítás mondatát add tovább változatlanul. Utána AskUserQuestion-nel kérdezd meg, melyik úton
menjen tovább:

- ha csak a szöveg vagy a link más, az fejlesztői munka, és a kérést az `uj-layout` skill „A fejlesztői munka
  átadása” része szerint írod meg;
- ha a kinézet is változna, akkor a design-kör jön (`design-valtoztatas`).

## Link célja: „a második kártya rossz adatlapra mutat”

1. Keresd meg a linket. Az `audit_links` megnevezi a hibás linkeket blokkal és mezővel, a `get_page_layout` pedig
   a lap összes `href` mezőjét az útjával együtt.
2. Az új célt ugyanúgy írod be, mint egy szöveget, az `href` mezőbe (`mezoIr`). Jó cél: oldalon belüli út
   nyelvi előtag nélkül („/termekek/adatlap-b”, nem „/hu/termekek/adatlap-b”, mert a nyelvet az oldal teszi elé),
   ugyanazon a lapon egy blokk azonosítója („#ajanlat”), teljes https:// cím, „mailto:” vagy „tel:”. A http://
   cím és más címfajta nem írható be.
3. A mentés minden megváltozott linket ellenőriz. Ha a cél lap, cikk vagy fájl nem létezik, vagy a lapot
   archiválták, a mentés `link_ervenytelen` választ ad, és semmi nem íródik: a mondatát add tovább, és kérdezd
   meg a szerkesztőt, melyik lapra mutasson, vagy hozzátok előbb létre a lapot. Ha a cél lap még nem látható, a
   mentés megtörténik, de a válasz figyelmeztet, hogy a látogató addig nem éri el: ezt mondd meg neki.
4. Amit a mentés nem néz: egy másik lapra mutató link `#` utáni részét, és a régi, már tárolt linkeket. Egy
   korábbi változat visszaállítása sem akad el egy rossz linken, csak figyelmeztet. Egy kártya klónja a forrás
   linkjét viszi, és ezt a mentés újra megnézi.
5. Új lap létrehozásakor (`create_page`) a linket nem töltheted ki: a lap a forrás linkjével készül, és utána
   írod át ezzel a lépéssel.

## A tartalom, amit írsz

- Előtte a `hangnem` skill. Mindig, a rövid mezőknél is, mert ott dől el, hogy jelző lesz-e
  vagy konkrétum.
- Előtte a `forras-lap`, ha szám, dátum vagy megbízóra utalás kerül a szövegbe.
- ⚠ **Egy hero-cím is állítás.** A rövidség nem mentesít a 2. és 4. vasszabály alól.

## Nyelvi változatok

A lapok két nyelven élnek, külön dokumentumban. **Az ajtó EGY megnyitott lapot lát**, ha a
másik nyelvet is át kell írni, azt külön nyisd meg, és a `kesz-jelentes`-ben mondd ki, hogy
melyik nyelven jártál.

⚠ **Ne fordíts automatikusan.** Ha csak a magyart írtad át, az angol elcsúszott, ezt
jelentsd, ne pótold magadtól, és idézetet soha ne fordíts.

## Mentés után

1. A válasz `uzenet`-ét add tovább **szó szerint**.
2. `kesz-jelentes`: az 1. rovat a hívások válaszaiból készül, nem emlékezetből.
3. ⚠ **A mentés nem publikálás.** A mentett változás a draftban vár; a látogató a
   publikáltat látja, amíg a szerkesztő a Studióban a **Publikálás** gombot meg nem nyomja (a
   változáslista után). Ne mondd, hogy „kint van", mondd, hogy a draftban vár, és hol látja: a
   Studio előnézete a draftot mutatja. A jelentés utolsó sora: „Ha megnyomtad, írd: kész.”
4. Ha megmutatnád, hová írtál: `mezoMutat(blokkId, ut)` (`studio-ajto`), görget és keretez, nem ír. A
   válasza MÉRT: `elonezet: false` azt jelenti, hogy a mező nem látszik, mondd ki így.

## ⚠ A SZERKEZETI művelet magától mentődik (draftba)

**Mérve 2026-09-26.** A blokk- és elem-szintű SZERKEZETI műveletek, `blokkFelvesz`,
`blokkTorol`, `blokkMozgat`, `elemFelvesz`, `elemTorol`, `elemMozgat`, kb. **1–2 másodperc
múlva maguktól a DRAFTBA mentődnek**, és az előnézet ettől frissül. Nem kell külön mentést
kérni ahhoz, hogy a szerkezeti változás LÁTSZÓDJON.

⚠ **A MEZŐ-írás (`mezoIr`) NEM mentődik magától.** Az a böngészőben él a kimondott mentésig,
és az előnézetben élőben látszik. Ha szöveget írtál, a mentést KÉRNI kell.

⚠⚠ **Ez nem publikálás, és a négy vasszabály áll.** A draft a látogatónak láthatatlan; a
publikálás külön lépés: a Studio Publikálás… gombja, vagy az ajtón a KÉTFÁZISÚ `kozzetetel()`
(terv → a szerkesztő igene → végrehajtás, lásd `studio-ajto`). Amit mondhatsz: „a szerkezeti változás a
draftban van, az előnézet már mutatja". Amit NEM mondhatsz: hogy kint van.

⚠ **Miért jó ezt tudni:** korábban a szerkesztő felvett egy blokkot, nem látta az
előnézetben, és azt hitte, a művelet nem futott le, kétszer vette fel ugyanazt. Ha most
1–2 másodpercen belül nem jelenik meg, az VALÓDI hiba, és jelentsd; ne tanácsold az
„Előnézet frissítése" gombot, mert nem az a hiányzó lépés.

## Időzített élesítés: „tedd ki holnap 9-kor”

Egy rejtett lap egy későbbi időpontban magától válik láthatóvá, újabb kattintás nélkül.

1. Az időpontot a szerkesztő mondja meg, budapesti időben. Ha a nap vagy az óra nem egyértelmű, kérdezd meg az
   `AskUserQuestion` eszközzel.
2. Tervet kérsz az ajtón: `lathatova(undefined, { idopont: "2026-12-01T09:00:00+01:00" })`. Az idő ISO-alakú, időzónával
   (télen `+01:00`, nyáron `+02:00`), legalább egy perccel és legfeljebb 366 nappal előre.
3. A terv `figyelmeztetes` szövege kimondja az időt (`2026-12-01 09:00 (Europe/Budapest)`). Az 1. vasszabály szerint
   változatlanul mutatod meg, és az igent kérő kérdésben az időpontot is megnevezed.
4. Igen után UGYANAZZAL az `idopont`-tal és a terv-azonosítóval hívod újra. Más idővel a válasz `elavult`.
5. A szerkesztő maga is megteheti: a Studio sávjában az „Időzítve…” gombbal. Ha a Studio-linket adod neki, tedd rá a
   tervezett időt: `…/studio/?lap=<út>&mod=agent&idopont=2026-12-01T09:00:00%2B01:00` (a `+` jele `%2B`). Az „Időzítve…”
   ablak akkor ezzel az idővel nyílik, nem holnappal; az „Időzítés” gombot a szerkesztő nyomja meg.
   Ilyenkor a válaszod utolsó sora: „Ha megnyomtad, írd: kész.”

- Élő lapra időpont nem adható, mert addig elrejtené. Ha a szerkesztő mégis ezt kéri, kérdezd meg, elrejtsd-e előbb.
- Átütemezés: új időponttal új terv (a sávban „Átütemezés…”). Az időzítést az Elrejtés vonja vissza.
- „Mi van időzítve?”: `get_site_structure`, az `utemezett` lapok és cikkek `scheduledForLocal` mezője a budapesti idő.
- `idopont_mult` vagy `idopont_tul_messze`: az idő elmúlt, túl közel van vagy túl messze esik. Az `uzenet` mondatát add
  tovább, és kérj új időpontot.
- Ne ígérd, hogy a kereső azonnal látja: a lap a megadott időtől kerül be a sitemapbe.
- Ütemezett Cowork-feladat nem élesít helyetted, az élesítés a szerkesztő igene. Ha kéri, egy ütemezett feladat utána
  megnézheti, kint van-e a lap.

## Korábbi változat: „mi változott?”, „hozd vissza a tegnapit”

A lap minden mentése és közzététele megmarad a tartalom-tár előzményében. Ebből olvasol, és egy korábbi változatot a
piszkozatba hozol vissza.

1. „Mi változott a lapon?”: `studio_get_page_history` a lap útjával és nyelvével. A változatok a legújabbal kezdődnek: az `at`
   az idő (budapesti időben mondd), a `kind` megmutatja, hogy piszkozat (`draft`) vagy közzétett lap (`published`) volt,
   a `message` a művelet.
2. Egy változat eltérései: ugyanez a tool a változat `oid` és `kind` mezőjével. A `changes` soraiban a `today` a mai
   érték, a `version` a régi. A saját szavaiddal mondd el, mi más benne, nyers JSON-t ne mutass.
3. Visszahozás: nevezd meg a változatot az idejével, és kérdezz rá az `AskUserQuestion` eszközzel. Csak az igen után
   hívd a `studio_restore_page_version`-t, ugyanazzal az `oid` és `kind` értékkel.
4. A változat a lap piszkozata lesz, az élő oldal nem változik. Mondd meg, hogy közzétenni a sáv „Publikálás…”
   gombjával lehet. Ha a válaszban `replacedDraft: true` áll, mondd ki azt is, hogy a korábbi piszkozat sem veszett el,
   ott van a változatok között. A válaszod utolsó sora: „Ha megnyomtad, írd: kész.”

- Több nyelvű lapnál előbb az alapnyelvet állítsd vissza, mert a többi nyelv szerkezete ahhoz igazodik. Egy másik nyelv
  régi, eltérő szerkezetű változatára a válasz `szerkezet_zarolva`.
- `regi_valtozat_ervenytelen`: a változatban olyan blokk vagy beállítás van, ami ma már nincs. A `message` mondatát add
  tovább, és ajánlj egy újabb változatot, vagy a régi szöveg átírását a mai blokkokba.
- `nincs_elozmeny_tar`: ennek az oldalnak nincs előzménye. Mondd ki, és ne találj ki változatot.
- A lap láthatósága, menühelye és szerzője a mai marad, ezek nem jönnek vissza a régi változattal.

## Mentés az egész oldalról: „mentsd el az oldalt”, „állítsd vissza a karácsony előttire”

Egy mentés az egész oldal mostani tartalmát rögzíti egy névvel: a lapokat és a cikkeket a piszkozataikkal, a menüt, a
cégadatokat, a keretet, a sarokkártyákat és a képek saját alt szövegét. Az oldal a mentéstől nem változik. Nincs benne a
kinézet és a téma, a szerkesztők, az integrációk, a beállítások, a közösségimédia-posztok és a képfájlok.

1. **Ajánld fel:** nagyobb átalakítás előtt (több lap átírása, a menü átrendezése) és a `design-valtoztatas`
   design-munkája előtt kérdezd meg, készíts-e mentést. A kinézetet a mentés nem őrzi meg, mert az új kinézetet az
   elvetés viszi le a `design-valtoztatas` 9. lépése szerint.
2. **Mentés:** `studio_create_site_snapshot` a szerkesztő szavaival adott névvel (1–80 karakter, egy sor), például
   „karácsony előtt”. Mondd meg a nevét és az idejét budapesti időben.
3. **Lista:** `studio_list_site_snapshots`, a legújabb elöl. A „Visszaállítás előtt: …” nevűeket a Studio maga
   készítette egy visszaállítás előtt.
4. **A terv:** `studio_restore_site_snapshot` a mentés `id` mezőjével, `planId` nélkül. Ez csak tervet ad, semmit nem
   ír. A `warning` szövegét mutasd meg változatlanul: ne fogalmazd át és ne rövidítsd. Utána a `changes`
   alapján sorold fel röviden a változó lapokat.
5. **A kérdés:** az `AskUserQuestion` eszközzel, egy kérdésben, a mentés nevével és idejével kérdezd meg, visszaállítsd-e
   az oldalt. Ha a válasz nem kifejezett igen, nem állítod vissza, és a toolt nem hívod újra.
6. **A visszaállítás:** csak az igen után hívd újra ugyanazzal az `id`-val és a terv `planId` mezőjével. Az élő oldal
   azonnal megváltozik. Mondd meg, hogy a Studio előtte mentést készített a korábbi állapotról (`beforeRestore`), és
   arra visszaállítva a változás visszavonható.

- `elavult-terv`: az oldal közben változott. Mutasd meg az új tervet és a figyelmeztetést, és kérdezz újra.
- `draft_conflict`: közben más is írt az oldalra, semmi nem íródott. Kérd le újra a tervet `planId` nélkül.
- `snapshot_invalid_document`: a mentés egyik dokumentuma ma már nem érvényes. A `message` mondatát add tovább, és
  ajánlj egy újabb mentést vagy a lap korábbi változatát.
- `snapshot_too_large`: egyszerre legfeljebb 100 dokumentum állítható vissza. A nagyobbat az oldal üzemeltetője végzi el.
- `nincs_elozmeny_tar`: ennek az oldalnak nincs előzménye, mentés sem készíthető. Mondd ki, és ne ígérj mentést.
- A visszaállításhoz publikálási jog kell. Ha a szerkesztőnek nincs, már a terv ezt mondja.
- Egyetlen lapot ne az egész oldal mentéséből hozz vissza: arra a lap korábbi változata való, és az a piszkozatba kerül.

## Az oldal kerete: felső sáv, lábléc, 404 oldal, átirányítások

A keret az, ami minden lapon ugyanaz: a felső sáv, a lábléc szövege és linkjei, a kapcsolat-bevezető, a fejléc
kapcsolat-gombjának felirata és a 404 oldal. Nyelvenként külön van, és ugyanúgy piszkozatba írsz, mint a lapokra.

- Olvasás: `get_site_frame` (a piszkozat és az élő változat). Írás: `set_site_frame_field`, egyszerre egy mező
  (`field`), egy nyelvre. A `null` törli a mezőt.
- **A 404 oldal** („mit lát, aki rossz linkre kattint?”): `notFound.title` a cím (legfeljebb 80 karakter),
  `notFound.text` a szöveg (legfeljebb 400), `notFound.links` legfeljebb 4 link (`cimke`, `href`). Amit nem állítasz
  be, ott az alapszöveg marad, és a főoldalra vivő gomb mindig ott van. Jó link az, amit egy eltévedt látogató
  valószínűleg keres: a szolgáltatások, a kapcsolat.
- **Átirányítás régi címről** („átneveztük az árak lapot, a régi cím vigyen az újra”, „a régi oldal linkjei
  működjenek”): `redirects.list`, a teljes lista egyszerre, egy nyelvre, legfeljebb 200 sor `{from, to}`. A `from` a
  régi cím a nyelvi előtag nélkül („/arak”), a `to` az oldal egy élő lapjának útja, szintén előtag nélkül („/arlista”,
  `#blokk` is lehet). Külső címre nem lehet átirányítani. A látogató a régi címről állandó átirányítással jut az újra,
  a keresők is így veszik át.
  - Előbb olvasd be a mostani listát (`get_site_frame`), mutasd meg a szerkesztőnek a tervezett teljes átirányítási listát magyarul, és csak az igene után hívd a `set_site_frame_field` eszközt. Amit kihagysz a listából, az törlődik. A köztes mondatokban se írj angol jegyzetet.
  - A régi címen nem lehet élő lap. Ha még van, előbb a szerkesztő rejtse el vagy archiválja, utána jöhet a sor.
  - Ha a szerkesztő egy lapot átnevez vagy áthelyez, ugyanabban a feladatban ajánld fel a régi cím átirányítását is.
  - Láncot ne írj (`/a → /b` és `/b → /c`): a mentés elutasítja. Írd be egyenesen a végső címet.
  - Pontot tartalmazó régi cím („/arak.html”) nem írható be: ha a régi oldal a végződés nélkül is kiszolgálta, azt
    írd, különben ezt a címet itt nem lehet átirányítani. Ezt mondd is meg a szerkesztőnek.
  - Ha a `get_site_frame` egy nyelvnél `redirectsShadowed` sorokat sorol, azok régi címén ma élő lap van, ezért sosem
    lépnek működésbe: mondd meg a szerkesztőnek, és ajánld fel, hogy kiveszed őket a listából.
  - `redirect_from_unservable`: a válasz megnevezi a sort és az okát (élő lap, az oldal saját címe, nyelvkód).
    Mondd el a szerkesztőnek, és a javított teljes listával hívd újra.
  - Ha a szerkesztő listát ad (táblázat, CSV, a régi oldaltérkép), te olvasod be, te párosítod a címeket, és a tervet
    megmutatod, mielőtt írsz. Ha a listát kéri, te írod ki neki CSV-be.
- A keret piszkozata a keret közzétételével kerül ki, a szerkesztő igene után. A Studio „Keret” nézete ugyanezeket a
  mezőket mutatja, kézzel is szerkeszthetők; az átirányítások listáját ott csak látja, írni te írod.

## Térkép a lapon: „tegyél be egy térképet a kapcsolat oldalra”

A térkép egy kép-blokk `embed` mezőjébe kerül. A mező ott van, ahol a téma térkép-helyet adott, az `allapot()` a
blokk mezői között `embed` néven mutatja. Csak Google Térkép és OpenStreetMap térkép tehető be.

1. Kérd el a szerkesztőtől a beágyazó kódot. A Google Térképen a hely megnyitása után Megosztás, majd Térkép
   beágyazása, majd HTML másolása. Az OpenStreetMapen Megosztás, majd HTML. A teljes kódot másolja be ide.
2. Írd be a kódot változtatás nélkül az `embed` mezőbe (`mezoIr`), és ments. A mentés a kódból csak a térkép címét
   tartja meg. A válasz `embedNormalizalva` sora mutatja, melyik mezőnél történt ez, és ezt mondd el a szerkesztőnek.
3. `embed_ervenytelen`: a kód nem a két szolgáltató egyikéé, hiányos, vagy nincs benne cím. A válasz megnevezi a
   mezőt és az okát. Kérd el újra a teljes kódot, és ne írj át rajta semmit.

A látogató eleinte egy gombot lát („Térkép betöltése”) és egy mondatot arról, ki szolgáltatja a térképet. A térkép
csak a gombra kattintva töltődik be, addig a lap nem kér semmit a szolgáltatótól. A blokk képe a gomb mögött marad,
és a szokott módon cserélhető. Emlékeztesd a szerkesztőt, hogy az adatkezelési tájékoztatója nevezze meg a térkép
szolgáltatóját is. A tájékoztató szövege az övé, te nem állítasz róla semmit.

Ha egyik blokknak sincs `embed` mezője, mondd ki, hogy ez a téma még nem ad térkép-helyet, de egy új dizájn vagy
egy kódkérés hozhat ilyet. Térkép-kódot szöveg-mezőbe ne írj.

## Jogi lapok: impresszum és adatkezelési tájékoztató

- Új jogi lapot a `create_legal_page` eszköz készít a cégadatokból, rejtve (`kind`: `imprint` az impresszum,
  `privacy` az adatkezelési tájékoztató). A válasz `message` mezőjében a szerkesztőnek szóló tudnivalót a saját
  mondataiddal add tovább, eszköz- és mezőnév nélkül. A szöveg sablon, nem jogi tanácsadás, ezért a szerkesztő nézze át.
- Ha a lapon `[KITÖLTENDŐ` sor maradt, előbb az adatot kéred el, és közzétételhez még nem küldöd a szerkesztőt.
- Ha a válasz `footerLink` értéke `not_written`, a lábléc linkjét előbb a `message` szerint pótolod, mert nélküle a
  lap nem tehető közzé.
- A kész lapot a szerkesztő teszi ki a Studióban. Akkor is megnevezed a gombokat, ha azt kérte, hogy még ne tedd
  közzé: a lapon „Élesítés”, és ha a lábléc linkje a keret piszkozatában vár, a keret közzététele a Keret fülön. Ha a
  lapon mentett piszkozat vár (például mert utólag töltöttél ki rajta egy sort), a lapon előbb „Publikálás…”, utána
  „Élesítés”. Élő oldalon a keret az első, utána a lap. A válaszod utolsó sora: „Ha megnyomtad, írd: kész.”
- Ha a Studio azzal utasítja el a lapot, hogy az új design blokkjait használja, előbb az új designt kell élesíteni
  (`design-valtoztatas`).
- **A tárhely-szolgáltató adata az impresszum kötelező része** (2001. évi CVIII. törvény, 4. §): a neve, címe és
  e-mail címe. A „Tárhely” rész vagy a sor elhagyását, törlését nem ajánlod fel, kártyán sem, bemutató oldalon sem.
  Ha a szerkesztő nem tudja az adatokat, az oldal üzemeltetőjétől kell elkérni, addig a `[KITÖLTENDŐ` sor marad. Ha ő
  maga kéri a törlést, előbb megmondod, hogy ez kötelező adat; ha ezután is kéri, a döntés az övé.

## Amit ez a skill NEM tud

- **Új lapot létrehozni** (a fenti jogi lapokat kivéve): `uj-layout`, és ott áll, hogy ez ma milyen úton megy.
- **Menüt írni**: a `studio-ajto` `menuSzerkeszt`-je (MCP-n `edit_menu`) TERVET ad; a szerkesztő kifejezett igene után te alkalmazod ugyanazzal az azonosítóval. Ha ő maga mentené, a terv `kovetkezoLepes`-ében kapott linket a böngésző-paneleden nyitod meg (agent módban), és ott menti; ilyenkor a válaszod utolsó sora: „Ha megnyomtad, írd: kész.”
- **A draftot elvetni**: a Studio „Elvetés…" gombja, ember nyomja; az ajtón nincs rá metódus. A Claude
  oldalpaneljében ez a gomb a sáv „Továbbiak ▾” menüje alatt van, a teljes Studióban magán a sávon. Így nevezd meg.
  A válaszod utolsó sora itt is: „Ha megnyomtad, írd: kész.”
  A **publikálás** nem itt van: `studio-ajto` (kétfázisú `kozzetetel()`, a szerkesztő igenjével).
- **Cikket szerkeszteni**: `cikk-iras`.
