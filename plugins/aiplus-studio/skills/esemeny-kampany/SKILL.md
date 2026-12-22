---
name: esemeny-kampany
description: „Új esemény”, „kampány az eseményhez”. Egy esemény adataiból teljes csomag: leírás, nyilvános és zárt csoportos posztok, hírlevelek, emlékeztető és hirdetésszöveg. Kitenni a szerkesztő teszi ki.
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

# Esemény-kampány: egy eseményből a teljes csomag

Ez a skill akkor indul, ha a szerkesztő új eseményt hoz, és mindent kér hozzá, ami a meghirdetéséhez kell. Az
esemény adataiból te írod meg a leírást, a posztokat, a hírleveleket és a hirdetés szövegét, mind piszkozatnak.
Kitenni, kiküldeni és a hirdetést elindítani a szerkesztő dolga, a saját felületein. A jóváhagyott Facebook- és
Instagram-posztot, ha be van állítva a meta-kapu, az igene után te is kiküldheted.

## 0. Mi igaz most

- Először a szerkesztő mappájában lévő `kozossegi/beallitasok.md` fájlt olvasod el. Ebből tudod, melyik
  csatornára mennyi poszt kell, milyen a cég hangja, és mit nem írhatsz le. A darabszámokat az Esemény-csomag
  szakasz adja, a hírlevél eszközét a Hírlevél szakasz.
- Ha a fájl nincs meg, mondd meg a szerkesztőnek, és ajánld fel, hogy a `kozossegi-beallitasok` skill-lel most
  elkészítitek. Ha inkább rögtön kezdené, az alapértelmezéssel dolgozol: négy nyilvános és négy zárt csoportos
  poszt, három hírlevél, egy emlékeztető, egy utolsó hívás, öt elsődleges hirdetésszöveg és öt címsor.
- A csomag fájlokban él. A Facebook-, Instagram- és LinkedIn-posztok ezen felül a Studióba is bekerülnek, a
  `kozossegi-poszt` skill 2. lépése szerint, és a `kampany` mezőjük az esemény rövid neve. A leírás piszkozatként a Studióba is mehet.
- Chatben nincs mappa, ott a csomag a beszélgetésben marad. Ilyenkor mondd meg, hogy Coworkben fájlba is mented.

## 1. Az esemény adatai

Ami a szerkesztő üzenetéből vagy a meghívóból kiderül, azt nem kérdezed meg újra, a hiányzó adatokat pedig az
`AskUserQuestion` eszközzel egyszerre kérdezed meg a következők közül:

- az esemény címe, a dátuma és az időpontja,
- a helyszín, vagy az online link,
- az ár és a regisztráció linkje, ha van,
- kinek szól az esemény, és mi a jelentkezési határidő.

Ha egy adat nincs meg, a szövegben üres hely marad a nevével, például „[regisztrációs link]”, és ezt a helyet
becsléssel sem töltöd ki.

## 2. A csomag

A csomag minden darabja ugyanarról az eseményről szól, ugyanazokkal a tényekkel:

- **Esemény-leírás.** Két-három bekezdés a meghívóból. Felajánlod, hogy a Studióba is beírod piszkozatnak: cikkbe
  a `cikk-iras` skill szerint, ahol a `cikk_letrehoz` rejtett cikket hoz létre, vagy egy lapra a `lap-szerkesztes`
  skill szerint.
- **Nyilvános és zárt csoportos posztok** a beállított darabszámmal, az esemény előtti hetekre elosztva. Ha a
  Ritmus szakasz így kéri, a zárt csoport kapja meg először, és a nyilvános változat másnap megy. A zárt
  csoportos poszt bennfentesebb hangú lehet, de ugyanazokat a tényeket mondja. A posztok formáját a
  `kozossegi-poszt` skill adja.
- **Hírlevelek, emlékeztető, utolsó hívás.** Mindegyiknek van tárgya, legfeljebb 50 karakterrel, egy előszövege,
  ami a tárgyhoz újat tesz hozzá, 100–250 szavas törzse és egyetlen felhívása. Az emlékeztető az esemény előtti
  napokra szól, az utolsó hívás a határidő előtti napra.
- **Meta-hirdetés szövege:** elsődleges szövegek és címsorok a beállított darabszámmal. A Meta a hosszabb
  elsődleges szövegből nagyjából 125 karaktert mutat a „Továbbiak” előtt, címsorból nagyjából 40 karakter fér ki.
  Ez a Meta megjelenítési ajánlása, nem korlát, ezért a lényeg kerüljön az elejére.

A naptárba is beírod a csomagot: a `kozossegi/naptar.md` fájlba minden poszt és hírlevél egy sor lesz, a
`tartalom-naptar` skill öt oszlopával, „ötlet” vagy „piszkozat” állapottal, dátum szerint a helyére szúrva. Ha a
fájl még nincs meg, ezzel a fejléccel kezded, és más oszlopot nem veszel fel:

```text
| dátum | csatorna | téma | forrás | állapot |
|---|---|---|---|---|
| 2026-11-11 szerda 9:00 | Facebook zárt csoport | esemény: bejelentés | esemeny-<dátum>-<rövid-név>/posztok-zart-csoport.md | piszkozat |
```
 Ha egy
nap már foglalt ugyanazon a csatornán, a régi sort a `tartalom-naptar` áthelyezési szabálya szerint jelölöd, és
megmondod a szerkesztőnek, melyik poszt hova került. Ha nem akarja mozgatni, aznap két poszt megy, ezt is kérdezd.

A fájlok helye a `kozossegi/esemeny-<dátum>-<rövid-név>/` mappa. A leírás, a posztok, a hírlevelek és a hirdetés
külön fájlba kerülnek, és mindegyik végén ott a forrás, vagyis a szerkesztő üzenete vagy a meghívó.

Mentés után olvasd vissza a fájlokat és a naptárt a szerkesztő mappájából. Csak akkor mondd, hogy elkészült, ha
benne vannak. Ha egy fájl hiányzik vagy a régi tartalom van benne, mentsd újra, és ha így sem kerül át, mondd meg a
szerkesztőnek, melyik fájl maradt ki.

## 3. Tények

- Dátum, időpont, helyszín, ár és határidő szó szerint abból jön, amit a szerkesztő adott. Ami nincs meg, az
  kérdés vagy üres hely.
- Előadót, vendéget vagy partnert csak akkor nevezel meg, ha a szerkesztő megadta a nevét, és azt mondja, hogy
  kiírható. Nevet nem találsz ki, és a 3. vasszabály szerint megbízót sem nevezel meg.
- Árat, kedvezményt és létszámot nem találsz ki, és nem írod, hogy „csak néhány hely maradt”, ha ezt senki nem mérte.
- Ha az esemény már elmúlt, meghívót nem írsz. Beszámolót ajánlhatsz helyette, a szerkesztő anyagából.
- A Tiltott állítások szakaszban felsorolt mondatokat egyik szövegben sem használod.

## 4. Jóváhagyás

1. Mutasd meg a csomagot darabonként, és az `AskUserQuestion` eszközzel kérdezd meg, melyik mehet és min
   változtass.
2. A Studióba mentett posztokat ember hagyja jóvá a Studio „Közösségi” fülén, és kitenni is a szerkesztő teszi
   ki, a `kozossegi-poszt` skill 4. lépése szerint. Ha az oldal hírlevele a Brevóban van, és a Brevo
   connector be van kötve, a hírleveleket a `hirlevel` skill 5. része szerint te teszed oda piszkozatnak, a megnyitás-mérés szabályával együtt; különben a szerkesztő a
   saját hírlevél-eszközébe másolja be őket. A hirdetést a Meta Hirdetéskezelőben ő állítja össze és ő indítja el.
3. A naptárban és a fájlokban az állapotot csak az ő szavára írod át.

## 5. Amit nem csinálsz

- Hírlevelet és hirdetést nem indítasz el, ezek a szerkesztő kezében maradnak. Posztot csak a meta-kapuval küldesz ki,
  a `meta-kapu-beallitas` skill szerint, a szerkesztő igene után.
- Hirdetési keretet nem állítasz, és nem is javasolsz konkrét összeget, amit senki nem mért.
- Nem ígérsz olyan kitételt, ami az igene nélkül megy ki. Ha a szerkesztő rákérdez: a Studio tárolja és
  jóváhagyatja a posztot, kitenni ő teszi ki, vagy a meta-kapuval te küldöd ki, amikor igent mond rá.
- A Studióba írt leírást magadtól nem teszed közzé; kérésre az 1. vasszabály szerint.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
