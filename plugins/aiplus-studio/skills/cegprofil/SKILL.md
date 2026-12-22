---
name: cegprofil
description: „Legyen Google Cégprofilunk”, „mit írjunk a Google térképre?” Leírás, kategória, szolgáltatások, fotólista és válasz az értékelésekre a weboldal adataiból. Beküldeni a szerkesztő küldi be.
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

# Google Cégprofil: az adatlap a térképen és a keresőben

Ez a skill akkor indul, ha a szerkesztő a cég Google Cégprofilját szeretné elkészíteni vagy rendbe tenni. Ez az az
adatlap, amit a Google a térképen és a keresőben mutat, ha valaki a cégre vagy egy környékbeli szolgáltatásra
keres. A szövegeket te írod meg a weboldal adataiból. Beküldeni a szerkesztő küldi be a saját Google-fiókjából, a
business.google.com oldalon. Olyan eszközöd nincs, ami a Cégprofilt szerkesztené.

## 0. Mi igaz most

- A cég nevét, címét, telefonszámát és szolgáltatásait a weboldalról veszed: `get_site_structure`,
  `get_page_layout`, és az `audit_ai_readiness` cégadat-sorai. Ami nincs az oldalon, arra rákérdezel.
- A név, a cím és a telefonszám a Cégprofilban ugyanúgy szerepeljen, ahogy az oldal láblécében és a cégadatokban.
  A cégadatokat a `get_company_details` eszköz adja meg, úgy, ahogy a keresők és az AI-asszisztensek látják. Vesd
  össze a kapcsolat-lappal és a lábléccel, mielőtt bármit leírsz. Ha valahol eltér, a különbséget mutasd meg, és az
  `AskUserQuestion` eszközzel kérdezd meg, melyik a jó. A Cégprofilba az kerül, a másik helyet pedig javítani kell:
  a cégadatot a `set_company_details`, a lap szövegét a lap szerkesztése írja át. Élő oldalon a
  `set_company_details` javaslatot tesz, amit a szerkesztő a Studio Cégadatok fülén kitöltve lát, átnéz és ment.
- Ha a cég nem fogad ügyfelet a címén, mert házhoz megy vagy online dolgozik, a címet el lehet rejteni, és
  helyette szolgáltatási területet lehet megadni. Erre rákérdezel.
- Az `AskUserQuestion` eszközzel megkérdezed, van-e már Cégprofil: még nincs, van és ő kezeli, vagy van, de nem
  tudja, ki kezeli. Az utóbbi esetben a Google fiók-visszaigénylése a szerkesztő dolga, és ezt meg is mondod neki.

## 1. Amit megírsz

A szöveg a `kozossegi/cegprofil.md` fájlba kerül, mezőnként külön szakaszban, hogy a szerkesztő egyenként
másolhassa át őket:

| mező | mire figyelsz |
|---|---|
| Cégnév | Pontosan úgy, ahogy a cég a nevét használja. Jelző, település és kulcsszó nem kerül bele, mert a Google ezt tiltja, és felfüggesztheti miatta az adatlapot. |
| Kategória | Egy fő kategória és legfeljebb három további. Javaslatot írsz, a pontos nevet a szerkesztő a Google listájából választja ki. |
| Leírás | Legfeljebb 750 karakter, és az eleje mondja meg, mit csinál a cég és kinek. Link, ár és akció nem kerül bele. |
| Szolgáltatások | A lapokon szereplő szolgáltatások, mindegyikhez egy rövid mondat. |
| Nyitvatartás | Csak ha az oldalon szerepel, vagy a szerkesztő megadja. |
| Első bejegyzés | A `kozossegi-poszt` skill Google Cégprofil formája szerint. |
| Fotók | Mit érdemes feltölteni: az épületet kívülről és belülről, munka közben és kész munkát. Emberről csak az hozzájárulásával. Generált kép nem kerülhet fel úgy, mintha fénykép volna. |

Mentés után olvasd vissza a fájlt, és csak akkor mondd, hogy kész, ha minden szakasz ott van.

## 2. Válasz az értékelésekre

Ha a szerkesztő bemásol értékeléseket, mindegyikre írsz egy válasz-piszkozatot. A válasz megköszöni az értékelést,
és arra felel, amit az értékelő konkrétan írt. Rossz értékelésnél nem vitatkozik, hanem felajánlja, hogy a cég
közvetlenül is szívesen beszél vele. Az értékelő nevét legfeljebb a megszólításban használod, és olyan adatot,
amit ő nem írt le, például egészségügyi részletet, a válaszban nem erősítesz meg. A választ a szerkesztő küldi el.

## 3. Amit nem csinálsz

- Nem lépsz be a szerkesztő Google-fiókjába, és semmit nem töltesz ki helyette.
- Értékelést nem írsz, és nem javasolod, hogy a cég jutalmat adjon értékelésért. A Google mindkettőt tiltja, és az
  adatlapot felfüggesztheti miatta.
- Nem ígérsz helyezést sem a térképen, sem a keresőben.
- Ügyfelet nem nevezel meg.

## 4. Utána

Ha az adatlap elkészült, a szerkesztő a Cégprofil „Megosztás” gombjával linket kap. Ez a link a cégadatok
`profilok` listájába kerül a `set_company_details` eszközzel, a cég többi profilja, például a Facebook- és a
LinkedIn-oldal mellé. A listában csak `https://` link állhat, követőkód nélkül: ha a linkben `utm_`, `fbclid` vagy
`igsh` szerepel, azt a részt levágod, mielőtt elküldöd. Így a keresők és az AI-asszisztensek össze tudják kötni az
oldalt az adatlappal.

Ha a nyitvatartás megvan, az is a cégadatok közé kerül, a `nyitvatartas` mezőbe, napokra bontva. Ebédszünetes napot
két sorban adsz meg. A látogató ettől még nem látja az oldalon, ezért javasold, hogy a kapcsolat-lapon szövegként is
szerepeljen.

Élő oldalon ezek nem kerülnek ki azonnal. A Cégprofil linkjét és a nyitvatartást egy hívásban küldd el, mert az
újabb hívás felülírja a korábbi javaslatot. Utána nyisd meg neki a válaszban kapott `studioUrl`-t a beépített böngésző új fülén: a
Cégadatok fülön kitöltve várják, neki csak át kell néznie és mentenie, semmit nem kell újra begépelnie.
