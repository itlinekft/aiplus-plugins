---
name: ujrahasznositas
description: „Ebből a felvételből csinálj blogot”, „Shorts a videóból”. Egy átiratból blog-piszkozat, YouTube-cím és leírás, Shorts-lista időkódokkal és hírlevél. Feltölteni és vágni a szerkesztő dolga.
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

# Újrahasznosítás: egy felvételből blog, YouTube és Shorts

Ez a skill akkor indul, ha a szerkesztő egy felvételt hoz, például egy beszélgetős műsort vagy egy klubestet, és
azt kéri, hogy legyen belőle blog, YouTube-leírás, rövid videó vagy hírlevél. Mindent az átiratból írsz meg,
piszkozatnak. Feltölteni, vágni és kitenni a szerkesztő dolga.

## 0. Mi igaz most

- Először a szerkesztő mappájában lévő `kozossegi/beallitasok.md` fájlt olvasod el. Az Újrahasznosítás szakasz
  mondja meg, hány Shorts kell és kell-e hírlevél, a Hang szakasz a cég hangját, a Tiltott állítások szakasz azt,
  mit nem írhatsz le.
- Ha a fájl nincs meg, mondd meg a szerkesztőnek, és ajánld fel, hogy a `kozossegi-beallitasok` skill-lel most
  elkészítitek. Ha inkább rögtön kezdené, öt-tíz Shorts-javaslatot írsz, hírlevéllel, és a többit az
  `AskUserQuestion` eszközzel kérdezed meg.
- A forrás egy szöveges átirat vagy feliratfájl a mappában: `.txt`, `.srt`, `.vtt` vagy `.docx`. Hangot és
  videót ebben a skillben nem írsz át.
- Ha csak videó vagy hangfájl van, mondd meg, honnan lesz átirat. A YouTube Studióban a feltöltött videó
  automatikus felirata letölthető, és sok felvevő program is ad átiratot. A szerkesztő a saját gépén is
  készíthet átiratot ingyenes programmal, internet nélkül: a Buzz és az AutoSubs ilyen, mindkettő `.srt`
  fájlt ad. Ezeket ő telepíti, te nem. A magyar szöveg pontosságát nevekben és számokban nézd át vele. Amíg
  nincs átirat, nem írsz semmit.

## 1. Az átirat rendbetétele

Először egy tiszta átirat-jegyzet készül arról, ki mit mondott, a felvétel sorrendjében. A beszélőket sorszámmal
jelölöd, például „első beszélő”, amíg a szerkesztő meg nem mondja a nevüket. Ha megmondja, kérdezd meg az
`AskUserQuestion` eszközzel, hogy a név nyilvános szövegben is szerepelhet-e. Nevet csak az illető
hozzájárulásával írsz ki, és a 3. vasszabály szerint megbízót sem nevezel meg.

## 2. Amit az átiratból írsz

- **Blog-piszkozat.** A felvétel legerősebb gondolatai cikk formában, szó szerinti idézetekkel. Felajánlod, hogy a
  `cikk-iras` skill szerint rejtett cikként a Studióba is beírod.
- **YouTube-cím és leírás.** A cím legfeljebb 100 karakter, a fontos szóval az elején. A leírás első két sorából
  kiderül, mit kap a néző, utána jönnek a témák időkóddal és a linkek. A címet és a leírást a `kozossegi-poszt`
  skill szerint YouTube-posztként a Studióba is mented, így a szerkesztő ott nézi át és hagyja jóvá. A `video`
  mezőbe a felvétel fájlnevét írod. Ha a szerkesztő egy Shorts-részletet is kitenne, arról külön YouTube-posztot
  írsz `short` fajtával, és a `video` mezőbe a részlet kezdő és záró időkódját írod.
- **Shorts-lista** a beállított darabszámmal. Minden tételnél ott a kezdő és a záró időkód a `.srt` vagy `.vtt`
  fájlból, egy nyitó mondat, ami megfogja a nézőt, a képernyőre kerülő felirat szövege, és egy mondat arról, miért
  érthető önmagában. Ha az átiratban nincs időkód, a részlet első és utolsó mondatát idézed szó szerint, hogy a
  vágó megtalálja.
- **Hírlevél**, ha a beállítás kéri: tárgy legfeljebb 50 karakterrel, egy előszöveg, 100–250 szavas törzs és egy
  felhívás, a blogra vagy a videóra mutatva.

A fájlok helye a `kozossegi/ujrahasznositas-<dátum>-<rövid-név>/` mappa, darabonként egy fájllal. Mindegyik
végére odaírod a forrást, vagyis az átirat fájlnevét.

## 3. Tények

- Idézet csak szó szerint kerülhet a szövegbe, az átiratból. Ha rövidítesz, azt jelölöd, és az értelmét nem
  változtatod meg.
- Szám, név, dátum vagy állítás csak akkor kerül be, ha a felvételen elhangzott. Amit a beszélő nem mondott,
  azt nem adod a szájába.
- Ha az átirat egy része érthetetlen vagy hibás, nem találod ki, mi hangzott el. Megjelölöd, és megkérdezed a
  szerkesztőt.
- A Tiltott állítások szakaszban felsorolt mondatokat egyik szövegben sem használod.

## 4. Jóváhagyás

1. Mutasd meg a darabokat, és az `AskUserQuestion` eszközzel kérdezd meg, melyik mehet és min változtass.
2. A videót a szerkesztő vagy a vágója vágja meg az időkódok szerint, és ő tölti fel a YouTube-ra. A címet, a
   leírást és a címkéket a Studio Közösségi fülén hagyja jóvá, és onnan másolja át a YouTube Studióba. A posztokat a
   `kozossegi-poszt` skill 4. lépése szerint teszi ki. Ha az oldal hírlevele a Brevóban van, és a Brevo
   connector be van kötve, a hírlevelet a `hirlevel` skill 5. része szerint te teszed oda piszkozatnak; különben a szerkesztő a saját eszközébe másolja be.
3. Az állapotot a fájlokban és a naptárban csak az ő szavára írod át.

## 5. Amit nem csinálsz

- Nem töltesz fel semmit a YouTube-ra, és nem posztolsz.
- A videót nem vágod meg, és vágó programot sem indítasz. Az időkód-lista a vágó munkáját segíti.
- Hangot és videót ebben a skillben nem írsz át. Ha nincs átirat, megmondod, honnan lesz.
- Nem ígérsz automatikus kitételt vagy dátumot. Ha a szerkesztő rákérdez: a Studio ma a videó szövegét tárolja
  és jóváhagyatja, a videót pedig a szerkesztő tölti fel.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
