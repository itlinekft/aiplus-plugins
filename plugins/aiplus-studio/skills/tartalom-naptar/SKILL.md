---
name: tartalom-naptar
description: „Mit posztoljunk a héten?”, „legyen tartalom-naptárunk”. Heti poszt-terv a lapokból és a cikkekből, a piszkozatokat egy Cowork ütemezett feladat írja meg, kitenni a szerkesztő teszi ki.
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

# Tartalom-naptár: heti terv, ütemezett piszkozatok

Ez a skill akkor indul, ha a szerkesztő rendszeresen posztolna, vagy azt kérdezi, mit tegyen ki a héten. A naptár
egy fájl a szerkesztő mappájában. Minden alkalommal a meglévő naptárt viszed tovább, nem kezded elölről. A
posztokat a `kozossegi-poszt` skill írja meg, kitenni pedig a szerkesztő teszi ki.

## 0. Mi igaz most

- A naptár a szerkesztő mappájában van, `kozossegi/naptar.md` néven. Ha már létezik, először azt olvasd el. Ha
  nincs, most készül el.
- A témák az oldalról jönnek, a lapokból, a cikkekből és az eseményekből, amiket a `get_site_structure` sorol fel.
  Mellettük az is téma, amit a szerkesztő hoz.
- A cég saját beállításai a `kozossegi/beallitasok.md` fájlban vannak. A csatornákat, a heti posztszámot, a
  napokat és a zárt csoport sorrendjét onnan veszed. Ha a fájl nincs meg, ajánld fel a `kozossegi-beallitasok`
  skillt, vagy kérdezd meg az alábbi három dolgot, és a választ abba a fájlba is elmented.
- A Studióban nincs közösségi naptár, ezért ne mondd, hogy a Studióba mentetted.
- Chatben nincs mappa. A naptárhoz Cowork kell, ezt mondd meg a szerkesztőnek.

## 1. Az első beszélgetés

Ha a beállításban nincs benne, az `AskUserQuestion` eszközzel kérdezd meg:

- hetente hány posztot bír a cég, egyet, kettőt vagy hármat,
- melyik csatornákra kerüljön,
- melyik napokon menjen ki, például kedden és csütörtökön.

A kevesebb, de rendszeres poszt többet ér, mint a sok, ami két hét után elmarad, ezért ha a szerkesztő bizonytalan,
hetente kettőt ajánlj.

## 2. A naptár

A naptár egy táblázat, amelyben minden sor egy poszt:

```text
| dátum | csatorna | téma | forrás | állapot |
|---|---|---|---|---|
| 2026-11-10 kedd | Facebook | <téma> | <lap vagy cikk útvonala> | ötlet |
```

Az állapot lehet ötlet, piszkozat, jóváhagyva, kitéve, áthelyezve vagy archiválva. A „kitéve” állapotot csak a
szerkesztő szavára írod be.

- **Áthelyezés:** ha a szerkesztő egy posztot másik napra tesz, a régi sor marad, az állapota „áthelyezve” lesz
  az új dátummal, és az új napra új sort írsz. Így látszik, mi mozdult.
- **Sorrend:** a táblázat mindig dátum szerint áll. Az új sort a helyére szúrod be, nem a végére, mert a
  szerkesztő felülről lefelé olvassa a hetet.
- **Archiválás:** amire már nincs szükség, azt nem törlöd, hanem „archiválva” állapotba teszed, és odaírod,
  miért.
- **Zárt csoport:** ha a beállítás szerint a zárt csoport előbb kap posztot, a csoportos sor az adott napra, a
  nyilvános párja a következő napra kerül, ugyanazzal a forrással.
- **Más oszlopok:** ha a meglévő naptár más oszlopokkal készült, a sorait erre az öt oszlopra írod át, a
  tartalmuk marad, és megmondod a szerkesztőnek, hogy átírtad.
- **Mentés:** mentés után olvasd vissza a `kozossegi/naptar.md` fájlt a szerkesztő mappájából. Csak akkor mondd,
  hogy kész, ha az új sorok benne vannak. Ha nincsenek benne, mentsd újra, és ha így sem kerülnek át, ezt mondd
  meg a szerkesztőnek.

- Négy hétre előre tervezz. Minden alkalommal mutasd meg, mi jön a következő két hétben, mi maradt el, és hol van
  lyuk, utána töltsd fel a hiányzó heteket.
- Keverd a témákat: jöhet egy lap vagy szolgáltatás a cég munkájáról, egy cikk, egy esemény vagy határidő, és egy
  hasznos tanács a forrásból. Ugyanaz a lap havonta legfeljebb egyszer kerüljön sorra.
- Múltbeli napra nem tervezel. A dátumok a mai naptól számolnak.
- A régi sorokat nem írod át. Ami kitéve, az úgy marad, a terv csak előre bővül.

Mutasd meg a naptárt, és az `AskUserQuestion` eszközzel kérdezd meg, mehet-e így, mert a posztok csak ezután
készülnek el.

## 3. Az ütemezett feladat

A heti piszkozatokat egy Cowork ütemezett feladat írja meg. A beállítás a szerkesztő lépése: a Cowork bal
sávjában a **Scheduled** lapon, vagy a beszélgetésben a `/schedule` paranccsal teheti meg. Hetente egyszer fusson,
a hét első posztja előtti napon. A feladat a felhőben fut, és a gépen lévő mappát csak akkor éri el, ha közben a
Claude asztali alkalmazás nyitva van. Ezt mondd el neki.

Adj neki egy kész utasítást, amit bemásol:

```text
Olvasd el a kozossegi/naptar.md fájlt.
Írd meg a következő hét posztjait a kozossegi-poszt skill szerint, csatornánként, a naptár forrás-oszlopából.
A Facebook-, Instagram- és LinkedIn-posztokat a kozossegi-poszt skill szerint a Studióba is mentsd. Mentsd őket a kozossegi/ mappába, és a naptárban írd az állapotukat „piszkozat”-ra, a Studio-azonosítóval.
Ha egy sorhoz nincs elég forrás, azt ne írd meg, hanem írd bele a jelentésbe kérdésként.
Közzé ne tegyél semmit, és ne posztolj. A meta-kapu eszközeit (studio_plan_meta_post, studio_send_meta_post) ebben a feladatban ne hívd.
```

Hogy a felhőben futó feladat eléri-e a Studio connectorát, azt még senki nem mérte. Ha nem éri el, a feladat a
naptárból és a szerkesztő jegyzeteiből dolgozik, és a jelentésbe beírja, melyik sorhoz kellett volna a lap szövege.

## 4. Amikor a szerkesztő visszajön

1. Mutasd meg a hét piszkozatait, és posztonként kérdezd meg az `AskUserQuestion` eszközzel, hogy mehet-e így, vagy
   min változtass.
2. A jóváhagyott posztot a szerkesztő teszi ki, a `kozossegi-poszt` skill 4. lépése szerint.
3. A naptárban az állapotot az ő szavára írod át.

## 5. Amit nem csinálsz

- Nem posztolsz, és nem ígérsz automatikus kitételt vagy dátumot. Az ütemezett feladat a meta-kapuval sem küld ki
  semmit: ott nincs, aki igent mondjon. A kiküldés a szerkesztővel közös beszélgetésben történik.
- Olyan tényre, ami a forrásban nincs benne, nem írsz posztot.
- A naptárt nem tartod a Studióban, és nem állítod, hogy ott van.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
