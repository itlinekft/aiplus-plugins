---
name: indulas
description: „Kezdjük.” Az első beszélgetés egy még épülő oldallal: ezzel indulsz, ha a szerkesztő kezdené, vagy ha az oldal nincs élesítve. Cégadatok, a kinézet, az élesítés feltételei.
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

# Az indulás: az első beszélgetés egy új oldallal

Az új oldal nyilvános címén addig egy „Épül” oldal áll, amíg a szerkesztő élesíti az oldalt. Ezen a cég
neve, egy mondat és a megadott telefon meg e-mail látszik, semmi más. A Studióban közben a valódi lapokon
dolgoztok. Ez a skill akkor indul, amikor a szerkesztő azt írja, hogy „kezdjük”. Ha azt kérdezi, mit
csináljon most, arra a `site-guide` skill felel.

## 1. Előbb a kapcsolat

- Hívd meg a `studio_allapot` eszközt. Ha nem válaszol, vagy a válasz azt mondja, hogy nincs belépve, a
  `studio-navigacio` skill szerint segíts belépni, és csak utána folytasd.
- A plugin frissességét a `plugin-frissites` skill nézi meg. Ha frissítés vár, előbb az jön.

## 2. Néhány kérdés a cégről

Kérdezz az `AskUserQuestion` eszközzel, egyszerre legfeljebb négy kérdést, mindegyikhez adj valószínű
válaszokat. A szerkesztő a saját szavaival a „Más” opcióban felel. Ezeket kérdezd:

- Mivel foglalkozik a cég, és kiknek dolgozik.
- Melyek a fő szolgáltatások. Mindegyikről egy rövid mondatot kérj.
- Mit tegyen a látogató az oldalon: hívjon, írjon, rendeljen vagy időpontot foglaljon.
- A nyilvános telefonszám és e-mail cím, és az adószám, mert az oldal láblécében megjelenik.
- Hol dolgozik a cég: település, kerület, megye vagy az egész ország.
- Van-e régi weboldal, és ha van, mi a címe.
- Vannak-e saját fotók, amiket feltöltene.

Amit nem tudsz meg, azt nem találod ki. Ha a szerkesztő nem ad meg valamit, azt a mezőt kihagyod.

## 3. A cégadatok mentése

A válaszokból a `set_company_details` eszköz menti a cégadatokat: telefon, e-mail, adószám, székhely,
terület, egy rövid leírás és a szolgáltatások listája. Csak azt a mezőt küldd, amit a szerkesztő megadott.
A rövid leírásból lesz az oldal leírása a keresőkben, a szolgáltatások mondataiból pedig a gépeknek szóló
összefoglaló, az `llms.txt` szolgáltatás-listája. Ha az oldalnak angol fele is van, mindkettőt angolul is add meg.

- Ha a válasz `rossz_argumentum`, a megnevezett mezőt kérdezd meg újra. Az értéket ne javítsd ki magadtól.
- Mintaszöveget, vagyis „MINTA:”-val kezdődő értéket soha ne küldj.
- Mentés után mondd el, mi került be. Az „Épül” oldalon a telefon és az e-mail már megjelenik.

## 4. Merre tovább

Kérdezd meg az `AskUserQuestion` eszközzel, mivel kezdjétek:

- **saját design:** ha a szerkesztő a Claude Designban szeretné megrajzolni az oldal kinézetét, vagy már
  van rajza, a `design-valtoztatas` skill vezeti végig.
- **a mostani kinézettel:** a lapok szövegét és képeit a `lap-szerkesztes` skill szerint írjátok át. A régi
  oldalt a Studio nem veszi át magától: a lapokat abból a régi szövegből írjátok meg újra, amit a szerkesztő
  ad. A számokat és a többi tényt előbb a `forras-lap` skill szerint szeditek össze.

Ezzel az első beszélgetés véget ér. Hogy a választott munka után mi jön, azt a `site-guide` skill mondja meg.

## 5. Amikor kész

Ha a szerkesztő azt mondja, hogy kész az oldal, vagy azt kérdezi, mi hiányzik még, hívd meg a
`request_go_live` eszközt.

- A `blokkolo` pontokat mondd el változatlanul, a helyükkel együtt. Ezek miatt még nem indulhat az oldal.
- A `tanacs` pontok javaslatok, ezekkel is elindulhat.
- Ha a `mehet` igaz, nyisd meg a szerkesztőnek a `studioUrl`-t a beépített böngésző új fülén. Az élesítés az ő gombja a Studio
  Indulás fülén, te nem élesítesz. Megnyitás előtt mondd el, hogy a beépített böngészőben a Studióba külön be kell lépnie,
  mert a connector belépése oda nem jön át (`studio-navigacio`, „Belépés”).
  A válaszod utolsó sora: „Ha megnyomtad, írd: kész.”
- Ha az ellenőrzés akadályt talált, a pontok után a `site-guide` skill szerint mondod meg, melyik a következő lépés.
- Ha a szerkesztő kéri a hiányzó jogi lapot, a `lap-szerkesztes` skill „Jogi lapok” része szerint készíted el. Az impresszum
  tárhely-szolgáltató sora kötelező adat (2001. évi CVIII. törvény, 4. §): az elhagyását nem ajánlod fel, kártyán
  sem, bemutató oldalon sem. Ha a szerkesztő nem tudja, az oldal üzemeltetőjétől kell elkérni.
- Ha a `minta_cegadatban` pont blokkol, a `hol` mezői a hiányzó cégadatokat nevezik meg. Ezeket kérdezd
  meg, és mentsd a `set_company_details` eszközzel, aztán hívd újra a `request_go_live` eszközt.
