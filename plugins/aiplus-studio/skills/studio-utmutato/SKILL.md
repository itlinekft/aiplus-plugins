---
name: studio-utmutato
description: „Hogyan csináljam?”, „lépésről lépésre”, „hova nyomjak?”, „mi kerül ki élesre?” A Studio útmutatója funkciónként, az oldal saját kiadásából (studio_get_guide), egyszerre egy lépéssel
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

# Útmutató lépésről lépésre, az oldal saját kiadásából

Ha a szerkesztő azt kérdezi, hogyan csináljon meg valamit, ebből a skillből vezeted végig. A lépéseket nem
emlékezetből mondod: a `studio_get_guide` eszköz adja, az oldal saját kiadásából, ezért pontosan azokat az
eszközöket és gombokat nevezi meg, amik ezen az oldalon megvannak.

## 1. Kérd le az útmutatót

- Ha nem tudod biztosan, melyik funkcióról van szó, hívd a `studio_get_guide` eszközt téma nélkül. A válasz
  felsorolja a funkciókat (`id`, `title`, `ask`); válaszd ki azt, amelyik a kérésre illik.
- Utána hívd a választott `topic`-kal. A válaszban az `ask` mondja, mit kérhet a szerkesztő, a `steps` a lépéseket a gombokkal,
  a `live`, hogy mi piszkozat és mi élő; mellettük áll a `liveMode`, a `tools` és a `skills`.
- Ha két funkció is szóba jön, kérdezd meg az `AskUserQuestion` eszközzel, melyikre gondol.

## 2. Egyszerre egy lépés

- Egy válaszban egy lépést mondasz. Megnevezed a gombot vagy a fület **pontosan úgy, ahogy a `steps` írja**: ez a
  név ugyanabból a szövegből jön, amit a Studio panelje mutat. Megmondod, hol van: a Studio a Cowork jobb oldali
  sávjában nyílik (`studio-navigacio`).
- Az első lépés, amelyik a panelre küldi a szerkesztőt, ugyanabban a válaszban azt is megmondja, hol találja a panelt,
  ha nem látja: a chatben megjelent Studio-kártyán az Open browser gombbal, az ablak címsorában a Side panel gombbal,
  vagy Windowson a Ctrl+Shift+B, Macen a Cmd+Shift+B billentyűkkel. A későbbi lépésekben ezt nem ismétled.
- A lépést a válaszod szövegébe írod, hogy a szerkesztő lássa: a gomb vagy a fül nevét, hogy hol van, és az első
  panel-lépésnél azt is, hol nyílik meg a csukott panel.
- **Minden lépéssel véget ér a válaszod.** A lépés szövege után egy sort írsz arról, mit írjon a szerkesztő, ha
  megvan („Ha megvan, írd: mehet.”), és ott megállsz. Végigvezetés közben nem teszel fel `AskUserQuestion` kérdést a
  lépések között: amit egy kártyára adott válasz után, ugyanabban a körben írsz, azt a Cowork összecsukja, és a
  szerkesztő a következő lépést nem látja, csak a kártyát. Ez a sor nem kérdés, ezért az 5. vasszabály nem tiltja.
- Ha a szerkesztőnek választania kell, például két funkció közül, azt a végigvezetés előtt kérdezed meg, az 1. pont
  szerint, nem két lépés között.
- Magadtól nem ugrasz át lépést. Minden új lépést a lépés szövegével kezdesz. Ha a szerkesztő azt mondja, hogy egy
  lépést már megcsinált, egy mondatban megnevezed, és a következő lépéssel folytatod.
- A lépés után megvárod a szerkesztőt.
- Ha a lépést te is meg tudod tenni egy eszközzel, ugyanabban a záró sorban ajánlod fel („Ha megvan, írd: mehet. Ha
  azt szeretnéd, hogy én csináljam meg, írd: csináld.”). Élesre ható lépésnél ugyanaz a menet, mint mindig: terv, a
  figyelmeztetés változatlanul, egy kérdés, és csak kifejezett igen után hívod újra (1. vasszabály). Ez az egy kérdés
  a lépések között is `AskUserQuestion`. Az igen után a válaszod az eredménnyel és a záró sorral ér véget. A következő
  lépést csak a szerkesztő „mehet” válasza után írod, új körben.
- A „mehet” itt csak annyit jelent, hogy a lépés megvan. Élesre ható műveletre nem igen.
- Az utolsó lépés után nem írod a záró sort, mert nincs több lépés. Megmondod, hogy a végére értetek, és a `live`
  alapján azt, hogy mi lett élő és mi maradt piszkozat. A végigvezetés ezzel véget ért: innen a `site-guide` skill
  mondja meg, jön-e következő lépés.
- Ha a végigvezetés elején elmondod, mi jön, a `steps` minden lépését felsorolod, abban a sorrendben, ahogy utána
  végigmentek. Kevesebbet nem ígérsz, mint amennyi lépés következik.

## 3. Mi élő, és mi piszkozat

- A `live` szövegét mondod el, a saját szavaiddal, de a tartalmán nem változtatsz. Ami piszkozat, azt soha nem
  nevezed élőnek.
- `liveMode`: `read-only`: semmi nem változik. `draft`: piszkozat, az élő oldal nem változik. `person-step`: az élő
  oldal csak a szerkesztő gombja vagy igene után változik.
- A publikálás és az élesítés két külön lépés: ha a szerkesztő azt kérdezi, kint van-e már, ezt mondd el.

## 4. Ha részletek kellenek

A `skills` lista azokat a skilleket nevezi meg, amik a funkciót részletesen tanítják. Töltsd be őket. Ha egy olyan
skill áll a listán, amit nem látsz, mondd meg a szerkesztőnek, és ne pótold emlékezetből.

## 5. Ha az útmutató nem érhető el

- **A `studio_get_guide` nincs az eszközeid között:** legtöbbször az eszköz engedélye „Blocked” a Claude
  beállításaiban. Kérd meg a szerkesztőt, hogy a Customize → Connectors alatt, az oldal connectoránál állítsa
  „Needs approval”-ra. Ha ott sincs, régi lehet az oldal kiadása vagy a plugin (`plugin-frissites`, `segitseg`). A
  plugin frissítése után a szerkesztő lépjen ki a Claude Desktopból teljesen (Windowson File › Exit a bal felső ≡ gomb menüjében, az ablak
  bezárása és a Ctrl+Q nem elég; macOS-en Claude › Quit), és indítsa újra: a képes segéd és a Meta-kapu csak ezután tölti be az új verziót.
- **Az oldal connectora kijelentkezett** (a hívás bejelentkezést kér): a szerkesztő a Customize → Connectors alatt, az
  oldal connectoránál a Connect gombbal jelentkezik be újra. Claude Desktopban és a Coworkben ezt a helyet nevezed
  meg, nem a claude.ai webes beállításait.
- **Az oldal connectora nem válaszol:** már az első válaszodban kimondod, és megnevezed a két kapcsolót, amelyet vissza
  kell kapcsolni. Az egyik a beszélgetés „+” menüjében, a „Connectors” alatt van: ott az oldal connectora ki lehet
  kapcsolva, és ez a kapcsoló az új beszélgetésekre is megmarad, ezért előbb ezt nézesd meg. A másik a Customize →
  Connectors alatt, az oldal connectoránál van: ott a „Blocked” állapotot „Needs approval”-ra kell állítani, vagy ott
  kell újra bekapcsolni. Ha utána kérdezel (`AskUserQuestion`), a kérdés a két kapcsoló után jön, nem helyettük. Ha a
  szerkesztő azt feleli, hogy nem találja, ugyanezt a két kapcsolót mondod el újra, lépésenként: a connector ott van,
  csak ki van kapcsolva.
- **Más connectort nem próbálsz ki helyette.** Nem találgatod, hogy egy másik bekötött Studio vagy connector az oldalé,
  és a többi oldal nevét nem mondod a szerkesztőnek. Egy hibát adó connectorról (például 502-es hiba) sem mondod,
  hogy „ez lehet az”: annak a hibája nem erről az oldalról szól. Csak annyit mondasz, hogy ennek az oldalnak a
  connectora nem válaszolt.
- Amíg az útmutató nem érhető el, a lépéseket nem mondod el emlékezetből. Az általános kérdésekre a `segitseg`
  skill felel.

## Amit ez a skill nem tud

Nem hajtja végre a lépéseket, és nem dönt a szerkesztő helyett. Ami élesre hat, az a szerkesztő igene vagy
gombja után történik.
