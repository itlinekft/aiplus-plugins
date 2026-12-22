---
name: studio-ajto
description: A Studio vezérlése a Cowork-panelen JavaScriptből, `window.itStudio`: állapot, mező-írás, blokk felvétele, mozgatása, törlése, mentés. Ezt használd, ha LAPOT szerkesztesz a felületen.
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

# A Studio ajtaja: `window.itStudio`

Az ajtó **nevesített, verziózott felület** a lap-szerkesztő állapotához. Nem kényelmi
eszköz: a Studio a gépi eredetet a BELÉPÉSI PONTBÓL származtatja, és ha a gép kattintásként
jelenne meg, az audit-napló hazudna. Ezért írsz állapotot, nevesített műveleteken át.

```
window.itStudio.mezoIr(...)  →  a szerkesztő SZINKRON állapota
                             →  a React újrarenderel
                             →  a DOM magától helyes lesz
```

## ⚠ Amit NE csinálj: DOM-írás

A szerkesztő React. Amit a DOM-ba írsz, azt a **következő render felülírja**, a szöveg egy
pillanatra megjelenik, tehát **működőnek LÁTSZIK**, közben az állapotba semmi nem került.
Látszólagos siker, néma veszteség. Ugyanígy tilos a gombnyomás-koreográfia: minden
felület-változásnál eltörik, és szerkezetileg nem különböztethető meg az embertől.

## Először: melyik verzió?

```js
window.itStudio.verzio          // a felület verziója, stringként
window.itStudio.sugo()          // a műveletek és egy-egy mondat, gépileg olvasható
```

⚠ **A verziószám ebbe a lapba szándékosan nincs beírva.** Kérdezd meg a felülettől, és ha a
szerkesztő verziót kérdez, azt mondd, amit kaptál. Ha egy művelet, amit itt olvasol, nincs
meg (`typeof window.itStudio.<név> !== "function"`), az az ajtó **régebbi** ezen a gépen,
**mondd ki**, ne pótold kerülőúttal.

## Kezdd mindig az állapottal

```js
const v = window.itStudio.allapot();
```

A válasz `{ ok: true, allapot: { … } }`, és az `allapot` ezt viszi:

| mező | mit mond |
|---|---|
| `verzio` | az ajtó verziója, ugyanaz, amit a `verzio` mező ad |
| `lap` | a megnyitott lap útvonala |
| `mentetlen` | van-e mentetlen munka a szerkesztőben |
| `eredet` | nyúlt-e már gép ehhez az állapothoz ebben a munkamenetben |
| `fej` | `[{ mezo, ertek }]`, a lap FEJLÉCÉNEK (hero) szöveg-mezői, csak a meglévők. A `title` a lap **főcíme** |
| `blokkok` | `{ id, tipus, nev?, mezok: [{ ut, ertek }], tombok: [{ ut, fajta, darab, felveheto }], kepek: [{ ut, van, url?, alt? }] }`, a lap, ebben a sorrendben; a `kepek` a blokk KÉP-SLOTJAI (a `kepBeallit` `ut`-ja) |
| `felvehetoTipusok` | mely blokktípusok vehetők fel EZEN a lapon |
| `sarokkartya` | `{ valasztas, forras, kulcs, megjelenik, ok?, valaszthato }`, a lap SAROKKÁRTYÁJA: a lap saját választása (kulcs · `"none"` · `"default"`), amit a látogató TÉNYLEG lát (`kulcs`, `forras`: `lap` · `alap` · `kikapcsolva`), és ha semmit, az `ok` mondja meg, miért (`rejtett-cel`: a kártya célja nincs publikálva · `sajat-cel` · `nincs-alap` · `kikapcsolva`). Csak lap-nézeten |

⚠ **Az `eredet` RAGADÓS, és ez szándékos.** Ha egyszer hozzányúltál, a belőle született
mentés akkor is gépi eredetű, ha a gombot végül ember nyomta meg. Ne próbáld „visszaállítani".
A ragadósság a SZERKESZTÉSRE szól, nem a lapra: a lap újranyitásakor az `eredet` `human`-ról
indul (mérve 2026-09-27), ez nem hiba, a korábbi gépi mentés nyoma a mentésnél marad.

⚠ **A mezők `ut`-ját NE találd ki.** Az `ut` a blokk props-fájában vezető, `/`-elválasztott
út, és az `allapot()` adja. A tisztán számjegyből álló szegmens INDEX, a többi kulcs.

## A műveletek

| hívás | mit tesz | mit ad vissza |
|---|---|---|
| `allapot()` | olvasás, nem ír | `{ ok, allapot }` |
| `mezoIr(blokkId, ut, ertek)` | egy **szöveg**-mező átírása, vagy egy **választható** mezőé (`ertekek`, l. lent), vagy egy **link** célja (`href`: „/út”, „#azonosító”, https://, mailto:, tel:) | `{ ok: true }` vagy hiba |
| `seoIr(mezo, ertek)` | a **lap** SEO-mezője, `title`, `description`, `ogImage`, `canonical` (szöveg), `noindex` (logikai) | `{ ok: true }` vagy hiba |
| `fejIr(mezo, ertek)` | a lap **fejlécének** (hero) szöveg-mezője, a `title` a **főcím** | `{ ok: true }` vagy hiba |
| `blokkMozgat(blokkId, "fel" \| "le")` | a blokk eggyel arrébb | `{ ok: true }` vagy hiba |
| `blokkFelvesz(tipus)` | új blokk a lap **végére** | `{ ok: true, blokkId }` |
| `blokkTorol(blokkId)` | a blokk eltávolítása | `{ ok: true }` vagy hiba |
| `elemFelvesz(blokkId, ut)` | új elem egy tömb **végére**, az `ut` a blokk `tombok` listájából | `{ ok: true, index, darab }` |
| `elemTorol(blokkId, ut, index)` | egy tömb-elem törlése | `{ ok: true, darab }` vagy hiba |
| `elemMozgat(blokkId, ut, index, "fel" \| "le")` | egy tömb-elem eggyel arrébb | `{ ok: true, index }` vagy hiba |
| `ment()` | a hívás pillanatának állapotát menti, a **DRAFTBA** | `Promise<{ ok, uzenet?, draft? }>` |
| `reloadDraft({ discard })` | a megnyitott lapot és a mentés horgonyát újraolvassa a szerverről (a draftot, különben a publikáltat). Mentetlen munkával csak `{ discard: true }`-val fut, és azt eldobja. A tárba nem ír | `Promise<{ ok, forras, uzenet }>` vagy `rossz_argumentum` |
| `lapKlonoz(ut)` | a megnyitott lapból **új, NEM PUBLIKÁLT** lap az `ut`-on (szerkezet + szöveg) | `Promise<{ ok, lap, uzenet? }>` vagy hiba |
| `lapArchival(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a megnyitott lap ARCHIVÁLÁSA | `Promise<{ ok, fazis, terv? … }>` |
| `lathatova(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lap láthatóvá tétele a látogatónak | `Promise<{ ok, fazis, terv? … }>` |
| `kozzetetel(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a mentett draft a publikált szöveg helyére | `Promise<{ ok, fazis, terv? … }>` |
| `visszavonas(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lap elrejtése a látogató elől | `Promise<{ ok, fazis, terv? … }>` |
| `kozzetetelEsElesites(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, Publikálás ÉS Élesítés egy tervvel, egy lépésben | `Promise<{ ok, fazis, terv? … }>` |
| `menuKivetel(tervAzonosito?)` | Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a megnyitott lap „menü nélkül: kampány-lap" kivétele (CSAK a szerkesztő kifejezett választására. A lapsávban nincs rá gomb.) | `Promise<{ ok, fazis, terv? … }>` |
| `menuKivetelVissza(tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a menü-kivétel visszavonása; az élő lapot nem rejti el | `Promise<{ ok, fazis, terv? … }>` |
| `lapVisszaallit(ut, tervAzonosito?)` | ⚠ Kétfázisú: terv, majd a szerkesztő kifejezett igene után te alkalmazod, egy ARCHIVÁLT lap visszaállítása, az ÚTTAL | `Promise<{ ok, fazis, terv? … }>` |
| `archivum()` | olvasás: az archivált lapok útja és nyelvei | `Promise<{ ok, lapok }>` |
| `lapSzerkezet(ut, nyelv?)` | olvasás: BÁRMELY lap blokkjai, sablonja, **NAVIGÁLÁS NÉLKÜL**, draft-first (`forras`) | `Promise<{ ok, ut, nyelv, sablon, forras, allow, blokkok }>` |
| `lapLetrehoz(forras, ujUt, opciok?)` | **új, REJTETT** lap a `forras` szerkezetéből, minden nyelven, alapból ÜRES szöveggel; a menüpontot TERVKÉNT adja (`menu`) | `Promise<{ ok, ut, nyelvek, irtMezok, elutasitottMezok, menu?, kovetkezoLepes }>` |
| `sablonLetrehoz(forras, ujUt, sablon, opciok?)` | **új, REJTETT** lap más összeállítással (`eltres`), LÉTEZŐ sablonon, alapból ÜRES szöveggel (`opciok.uresSzovegekkel: false`: a forrás szövegével); a lap saját szövegét utána írod meg | `Promise<{ ok, ut, blokkok, diff, kovetkezoLepes }>` vagy `template_create_failed` |
| `nyelviValtozat(utak, {nyelvek, tervAzonosito?})` | ⚠ **KÉTFÁZISÚ**, hiányzó nyelvi változat, rejtetten, az alapnyelv szövegével | `Promise<{ ok, fazis, terv?, tervAzonosito, kovetkezoLepes }>` |
| `lapLathatova(utak, {tervAzonosito?})` | ⚠ Kétfázisú, KÖTEGES: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lapok láthatóvá tétele TÖBB lapra, EGY tervvel, EGY commitban | `Promise<{ ok, fazis, terv? … }>` |
| `lapVisszavon(utak, {tervAzonosito?})` | ⚠ Kétfázisú, KÖTEGES: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lapok elrejtése TÖBB lapra, EGY tervvel, EGY commitban | `Promise<{ ok, fazis, terv? … }>` |
| `draftPublikal(utak, {tervAzonosito?})` | ⚠ Kétfázisú, KÖTEGES: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lapok draftjának publikálása TÖBB lapra, EGY tervvel, EGY commitban | `Promise<{ ok, fazis, terv? … }>` |
| `draftPublikalEsElesit(utak, {tervAzonosito?})` | ⚠ Kétfázisú, KÖTEGES: terv, majd a szerkesztő kifejezett igene után te alkalmazod, Publikálás ÉS Élesítés TÖBB lapra, EGY tervvel, EGY commitban | `Promise<{ ok, fazis, terv? … }>` |
| `lapokArchival(utak, {tervAzonosito?})` | ⚠ Kétfázisú, KÖTEGES: terv, majd a szerkesztő kifejezett igene után te alkalmazod, a lapok archiválása TÖBB lapra, EGY tervvel, EGY commitban | `Promise<{ ok, fazis, terv? … }>` |
| `mezoMutat(blokkId, ut, hol?)` | a mezőt a szerkesztő elé görgeti és 4 mp-re keretezi, **NEM ír** | `Promise<{ ok, szerkeszto, elonezet }>`, MÉRT (l. lent) |
| `kepBeallit(blokkId, ut, assetUrl, alt)` | kép egy KÉP-SLOTBA (`kepek[].ut`), a szerver MÉRI a bájtokból; MENTETLEN a `ment()`-ig | `Promise<{ ok, szelesseg, magassag, csere }>` vagy hiba |
| `sarokkartyaBeallit(kartya)` | a lap SAROKKÁRTYÁJA: kulcs (`allapot().sarokkartya.valaszthato`), `"none"` (ezen a lapon nincs) vagy `"default"` (az oldal-alapértelmezés). NYELVENKÉNT; AZONNAL a DRAFTBA megy; nem publikál. A lebegő kártyát a Studio előnézete NEM rajzolja, amit a látogató látna, azt a válasz mondja | `{ ok, sarokkartya }` vagy `ismeretlen_kartya` |

⚠ **A `ment()`, a `lapKlonoz()` és a szerver-oldali műveletek (a kétfázisúak, a köteges műveletek, a `menuSzerkeszt`, a `lapSzerkezet`, a `lapLetrehoz`, a `sablonLetrehoz`, a `nyelviValtozat`, a `mezoMutat`, a `kepBeallit`, a `reloadDraft`) aszinkron** (hálózatot látnak); a többi szinkron. Ha
`await`-elsz egy szinkron hívást, működni fog, de ne ebből következtess.

⚠ **A `lapKlonoz` a PUBLIKÁLT forrásból klónoz**, a megnyitott lap mentetlen vagy csak
draftban álló módosítása nem kerül bele. Az új lap a látogatónak 404, a sitemapben nincs; a
szövegét utána a `/studio/?lap=<ut>` lapon töltöd. Foglalt, kódbeli lappal ütköző vagy már
létező útra `ervenytelen_ut`; publikáló vagy admin szerep kell hozzá (különben
`nincs_jogosultsag`).

⚠ **Korábban itt az állt, hogy „láthatóvá tenni, közzétenni, törölni az ajtón nem lehet".
LEHET, de KÉTFÁZISÚAN**, l. lentebb *A négy destruktív művelet* szakaszt. A korlát nem szűnt
meg, hanem a megerősítésre költözött. Hogy ezen a példányon megvan-e, a `sugo()` mondja meg.

⚠⚠ **A `seoIr` NEM blokk-művelet: nincs `blokkId`.** A lap egészéről szól.

**A `title` és a `description` KÖTELEZŐ ahhoz, hogy a lapot láthatóvá lehessen tenni.**
Nélkülük a Studio elutasítja az „Élesítés"-t, mert a nyilvános lap HTTP 500-at adna,
a `<head>` ezekből épül. A klón SZÁNDÉKOSAN SEO nélkül születik (egy örökölt SEO-cím két
lapot tenne azonos cíművé, ami mérhető kár), tehát **`lapKlonoz` után a SEO a te dolgod**,
ugyanúgy, ahogy a lap szövege:

```js
await window.itStudio.lapKlonoz('megoldasok/becsles')
// … megnyitod a /studio/?lap=megoldasok/becsles lapot, megírod a szöveget, majd:
window.itStudio.seoIr('title', 'Becslés | Cégnév')
window.itStudio.seoIr('description', 'Egy mondat arról, mit ad a lap az olvasónak.')
await window.itStudio.ment()
```

Az üres szöveg (`''`) és a `false` **TÖRLI** a mezőt. Ismeretlen mezőnévre `ismeretlen_mezo`,
rossz típusra `rossz_argumentum`, egyik sem ír. ⚠ A SEO a `ment()`-tel megy a draftba, mint
minden más; külön mentése nincs.

⚠⚠ **A lap FŐCÍME (a nagy nyitó sor) ott, ahol a lapnak fejléc-címe van, NEM blokk-mező**: a
`fejIr('title', …)` írja, és az `allapot().fej` mutatja. A főoldalon és más nyitó blokkoknál a cím blokk-mezőkben
van, ezeket a `shownAs: headline` jelöli (`lap-szerkesztes`). ⚠ **A
`solution-definition` blokk `def/serviceName`-je NEM a főcím**: a lapon sehol nem látszik, csak
a keresőknek szóló JSON-LD-ben. Aki a főcímet a `mezoIr`-ral keresi, azt fogja átírni, és a H1
nem változik, mérve 2026-09-26, három klónon pontosan így maradt a minta főcíme.

```js
window.itStudio.allapot().allapot.fej   // [{ mezo: 'title', ertek: '…' }, …]
window.itStudio.fejIr('title', '<a lap saját főcíme>')
await window.itStudio.ment()
```

A `fejIr` csak a lapon **meglévő** fejléc-mezőt írja (a mezők a hero ALAKJÁT döntik el, egy
felvett `eyebrow` linket, egy `branchName` címkét tesz ki), és **üreset nem fogad** (a főcím
nem tűnhet el). Hiányzó vagy ismeretlen mezőre `ismeretlen_mezo`, üres vagy nem-szöveg
értékre `rossz_argumentum`, egyik sem ír. A `ment()`-tel megy a draftba, mint minden más.

**A hero felhívása:** a megoldás-lapokon a fejlécben állhat egy `cta` mező, a
hero-ban, a definíció alatt megjelenő link a kapcsolat-űrlapra. Ugyanúgy `fejIr('cta', …)`-val
írod, és ugyanúgy csak ott, ahol a lapon **már van** (az `allapot().fej` mutatja). Felvenni az
ajtón nem lehet, az szerkezeti változás, a lap-dokumentumé.

⚠ **`blokkFelvesz` csak a `felvehetoTipusok` elemeit fogadja.** Ez a lap `allow` listája
metszve azzal, amihez van minta: a webhely egy meglévő blokkja, vagy a téma blokk-készletének
saját mintája. A katalógusban létező típus tehát **nem** ugyanaz, mint az ezen a lapon engedett
típus. Ha elutasít, ne próbálj „hasonlót". Az új blokk üres szövegekkel és kép nélkül érkezik,
egy másik lap szövege sosem jön át vele. Kivétel az oldal saját blokktípusa, ha a kódja mintát ad
(`samples`): az a minta szövegeivel érkezik, és azokat írod át a szerkesztő kérése szerint.

⚠ **A tömbök két fajtája.** `lista` = szöveg-sorok (bekezdések): az új elem **üres szöveg**.
`kartyak` = objektumok (GYIK-tétel, eset, szám-kártya): az új elem az **első kártya üresített
klónja**, saját kulccsal, utána a szövegét `mezoIr`-ral töltöd, az `index`-ből képzett úton
(`items/<index>/q`). Üres kártya-listához nincs felvétel, és az utolsó kártya nem törölhető
(`nem_tamogatott`): üres listából nem klónozható kártya, és az ajtó nem talál ki mezőt.

⚠ **Kényszerített sortörés = U+2028 az értékben** (JSON-ban `\u2028`), NEM `\n`. A lap
`<br>`-t renderel a helyén; a mező-fa `↵`-t mutat; gépnek (JSON-LD) szóköz. A szerkesztő az
előnézetben Shift+Enterrel teszi ugyanezt. Csak akkor törj, ha a szerkesztő kéri.

⚠ **Az ábra (`figure`) szerkezete rögzített.** A nyilai a csomópontok KÖZÉ esnek, ezért a
tömbjei nem szerepelnek a `tombok` között; a feliratok `mezoIr`-ral írhatók.

⚠ **Nem-alapnyelvű lapon (`/en/studio`) a szerkezet zárva.** Blokk és kártya felvétele,
törlése, mozgatása `szerkezet_zarolva`-t ad; szöveg és szöveg-sor itt is írható. A szerkezetet
a magyar lapon változtasd, a mentése az angol változatot **ugyanabban a commitban** igazítja
(az új elemek ott üresen, fordításra várva jelennek meg; a `ment()` `uzenet`-je megnevezi).

## A válasz alakja: minden hívásra ugyanaz

Siker: `{ ok: true, … }`. Hiba: `{ ok: false, hiba: "<kód>", uzenet: "<mondat>" }`.

**Az ajtó SOSEM dob kivételt, és sosem ad `undefined`-ot.** Ha hibát kapsz, az `uzenet`
mezőt add tovább a szerkesztőnek **szó szerint**, ne fogalmazd át, és ne értelmezd.

| hibakód | mit jelent | a következő lépésed |
|---|---|---|
| `nincs_szerkeszto` | nincs megnyitott lap-szerkesztő | nyisd meg a lapot, várd meg a betöltést |
| `ismeretlen_blokk` | a blokk-id nincs a lapon | `allapot()` újra, a friss listából dolgozz |
| `ismeretlen_mezo` | az út nem oldódik fel | `allapot()`, az `ut`-akat onnan vedd |
| `nem_szerkesztheto_mezo` | nem szöveg, vagy tiltólistás (út-jellegű) mező | ez nem a te dolgod, szólj |
| `nem_engedett_blokktipus` | nincs a lap `allow`-ján, vagy nincs hozzá minta | `felvehetoTipusok`, ne helyettesítsd |
| `rossz_argumentum` | az alak rossz | nézd meg a `sugo()`-t |
| `nem_tamogatott` | a művelet EBBEN a helyzetben nem megy | az `uzenet` megnevezi, miért, mondd tovább |
| `szerkezet_zarolva` | nem-alapnyelvű lapon szerkezeti művelet | a magyar lapon csináld; a mentése igazítja ezt a nyelvet |
| `mentes_sikertelen` | a mentés elbukott | az `uzenet` a szerver mondata, **ne mentsd újra vakon** |
| `nincs_draft` | a lapnak nincs mentett, nem publikált változata | nincs mit publikálni vagy elvetni, mondd ki |
| `nincs_jogosultsag` | a belépett szerkesztőnek nincs meg a képesség | ⚠ **NE próbáld újra**, más alany vagy más művelet kell |
| `szemely_teszi_elesre` | ezt a műveletet (márka, design, cégadatok élesítése) a szerkesztő a Studio gombjával végzi | ne próbáld újra: mutasd a tervet, és nevezd meg a Studio-gombot |
| `konfliktus` | közben más is módosította a dokumentumot, gyakran épp egy MCP-tool (`set_block_image`, `set_page_corner_card`) a megnyitott lapon | ⚠ **ÚJRAOLVASÁS**, nem újraküldés: `reloadDraft({ discard: true })`, aztán végezd el újra a saját módosításodat, és ments. Ha az ajtón nincs `reloadDraft` (régebbi Studio), kérd meg a szerkesztőt, hogy töltse újra a Studio panelt, és mondd meg neki, hogy a mentetlen módosítás elveszik |
| `ismeretlen_kartya` | a `sarokkartyaBeallit` kulcsa nem létező kártya ezen a nyelven | az `uzenet` sorolja a választhatókat, kártyát a tool NEM hoz létre |
| `nem_szerializalhato` | a válasz nem ment át JSON-on | ez fejlesztői hiba, jelentsd, ne kerüld meg |
| `idopont_mult` / `idopont_tul_messze` | az időzített élesítés ideje (`lathatova(…, { idopont })`) elmúlt, egy percen belül van, vagy egy évnél messzebb | az `uzenet` mondatát add tovább, kérj új időpontot (`lap-szerkesztes`, „Időzített élesítés”) |
| `link_ervenytelen` | a link célja nem engedett alakú (az ajtó), vagy a mentéskor kiderül, hogy a cél lap, cikk vagy fájl nem létezik, illetve archivált | az `uzenet` mondatát add tovább, kérdezd meg, melyik lapra mutasson (`lap-szerkesztes` „Link célja”) |
| `embed_ervenytelen` | a mentéskor egy térkép `embed` mezője nem Google Térkép vagy OpenStreetMap beágyazó kód, hiányos, vagy nincs benne cím; semmi nem íródott | az `uzenet` mondatát add tovább, és kérd el újra a teljes beágyazó kódot (`lap-szerkesztes` „Térkép a lapon”) |
| `menu_hely_kell` | a lap nincs a menüben, és kivételt sem visel, az Élesítés NEM futott le | a lent leírt elhelyezési menet: kérdezz, helyezd el, kérj ÚJ tervet |

## ⚠⚠ Az élesre ható műveletek: terv, megnevező kérdés, kifejezett igen, aztán te alkalmazod

`lapArchival` · `lathatova` · `kozzetetel` · `visszavonas` · `kozzetetelEsElesites` · `menuKivetel` ·
`menuKivetelVissza` a MEGNYITOTT lapra hat; a `lapVisszaallit(ut, …)` az ÚTTAL hívódik (archivált lapot nem lehet megnyitni, az
`archivum()` sorolja, mi állítható vissza). Mind ugyanígy megy: azonosító nélkül TERVET ad, a szerkesztő igene
után az azonosítóval alkalmazza.

```js
// 1. FÁZIS, azonosító NÉLKÜL. TERVET ad, és a tárat NEM ÍRJA.
const v = await window.itStudio.lathatova()
// v = { ok: true, fazis: 'terv', terv: { tervAzonosito, fajta, lap, figyelmeztetes,
//        nyelvek, menupontok, erintettUtak, visszafordithato } }

// 2. FÁZIS, CSAK a szerkesztő kifejezett igene után, UGYANAZZAL az azonosítóval.
const a = await window.itStudio.lathatova(v.terv.tervAzonosito)
// a = { ok: true, fazis: 'alkalmazva', … }, vagy elavult-terv: akkor ÚJ tervet kérsz és mutatsz.
// A Studio gombjai ugyanezt teszik (Publikálás…, Élesítés, Visszavonás, Archiválás…, Archívum →
// „Visszaállítás…"): ha a szerkesztő maga nyomja meg, az is jó.
```

### Amit KÖTELEZŐ megtenned a terv után

Régebbi Studio súgója, eszköz-leírása és megjegyzése még azt mondhatja, hogy az alkalmazás a szerkesztő gombja.
Kifejezett igen után a második hívás az azonosítóval ott is alkalmaz.

1. **Mutasd meg a `terv.figyelmeztetes`-t VÁLTOZATLANUL.** Ez a SZERVER szövege, és megmondja,
   MI vész el vagy MI lesz látható. Ne fogalmazd át, ne tompítsd, ne rövidítsd, ne fordítsd le.
   Egy „biztos?", ami nem mondja meg, mi történik, nem megerősítés, beleegyezés vaktában.
2. **Sorold a hatókört** a terv mért adataiból: `nyelvek`, `menupontok`, `erintettUtak`,
   `visszafordithato`.
3. **EGY kérdéssel kérj igent, ami megnevezi, mit erősít meg**: a műveletet, a lapo(ka)t és a nyelve(ke)t, és hogy mit
   írjon („Élesítsem a teli-faultetes lapot (hu)? Írd: igen”). Puszta „Alkalmazzam?” nem jó: arra homályos válasz jön
   („jó lesz”), és egy második kérdés. Ha a válasz nem kifejezett igen, ugyanazt a kérdést teszed fel még egyszer.
   A panel MINDIG agent módban marad (`mod=agent`; teljes nézetet, `mod=teljes`-t soha ne nyiss): a lapot
   `/studio/?lap=<ut>&mod=agent` mutatja, a közösségi posztot a válasz `studioUrl`-je.
4. **Kifejezett igen után alkalmazd UGYANAZZAL a `tervAzonosito`-val**, és jelentsd, mi történt. A szerver nem
   ellenőrzi, hogy igent kaptál: ez a te kötelességed. Közzétételnél egy lépés is elég: ha a szerkesztő a
   kész-jelentés után kifejezetten közzétételt kér („publikáld”, „mehet élesbe”), és a terv pontosan a jelentésben
   felsorolt lapokat és nyelveket tartalmazza, ugyanabban a körben alkalmazod, a tervet utólag megmutatva. Bármilyen
   eltérésnél (más lap, más nyelv, `elavult-terv`) megmutatod, és igent kérsz.

### A fázisok, amiket kaphatsz

| `fazis` | mi történt | mit tegyél |
|---|---|---|
| `terv` | SEMMI nem íródott | mutasd meg a figyelmeztetést, és kérj megnevező igent |
| `elavult` | az érintett dokumentumok megváltoztak a terv kiadása óta, a régi azonosítóval SEMMI nem történt | mutasd meg az **ÚJ** tervet, és kérdezz ÚJRA. A régi igen nem érvényes rá |
| `alkalmazva` | lefutott. Ha a `verzio` `null`, semmi nem íródott, mert a kérés semmin nem változtat. A menünél ez már az első hívásra jöhet. | add tovább az `uzenet`-et szó szerint. Ha a `verzio` `null`, csak az `uzenet` mondatát mondd, mező- és eszköznév nélkül. Igent ne kérj, és ugyanezzel a kéréssel ne hívd újra. |
| `ok: false` | nevesített hiba (`hiba`, `uzenet`) | mondd el a saját szavaiddal, mit jelent az üzenet; ne próbáld újra vakon |

### ⚠ Amit ezek a műveletek JELENTENEK: a három szó nem ugyanaz

- **`kozzetetel`**: a mentett DRAFT lép a publikált szöveg helyére. **NEM tesz láthatóvá:** ha a
  lap rejtett, a csere is rejtve marad. ⚠ **NEM visszafordítható a felületről**: a draft
  megszűnik, és a korábbi publikált szöveget csak a tár git-története őrzi.
- **`lathatova`**: ez a VALÓDI publikálás: a lap bekerül a sitemapbe és az `llms.txt`-be, és a
  kereső indexelheti. A `seo.title` és `seo.description` KÖTELEZŐ hozzá, **minden nyelven**.
- **`terv.elhelyezes`, A MENÜ-KAPU (lapra).** Élő lap csak ELHELYEZVE lehet: fejléc-menüpont
  mutat rá, vagy a kódbeli lap-tábla viszi (lábléc-, fanout-lap), vagy kimondott kampány-kivételt
  visel. Ha a `lathatova` / `kozzetetelEsElesites` (és a köteges `lapLathatova` /
  `draftPublikalEsElesit` lapjainak) terve `elhelyezes`-t ad (nem `null`), a terv **így NEM
  alkalmazható**, az Élesítés gombra is `menu_hely_kell` jönne. Ilyenkor:
  1. **Kérdezz az `AskUserQuestion`-nel, hová kerüljön a lap.** Opciók: az `elhelyezes.szulok` közül
     a lap témájához illők (a `label`-jükkel; a „Fő menüsor" a legfelső szint), ÉS mindig egy
     „Menü nélkül: kampány-lap" opció. Az ajánlottat jelöld (pl. ha a lap útja egy szülő útja alá
     esik). Ne dönts helyette, és a kivételt SOSEM választod magadtól, hogy egy élesítés átmenjen.
  2. **Menüpont** választásakor: `menuSzerkeszt([{ fajta: 'beszur', szulo: <a választott szülő
     href-je, vagy null a fő menüsorhoz>, label: { hu, en }, href: '/<lap útja>' }])`, a feliratot
     a lap címéből javasold, és a menü-terv `figyelmeztetes`-ét mutasd meg. A terv `kovetkezoLepes`-ében
     kapott linket nyisd meg a böngésző-paneleden: a menü a terveddel kitöltve nyílik. A szerkesztő kifejezett
     igene után te mented ugyanazzal a listával és azonosítóval, vagy ő a „Menü mentése” gombbal. **Kampány-lap** választásakor: `menuKivetel()` → a terv `figyelmeztetes`-ét mutasd meg →
     a szerkesztő igene után te alkalmazod ugyanazzal a `tervAzonosito`-val. A lap alatti sávon NINCS
     kivétel-gomb; a Menü panel „Menü nélkül élesítem (kampány-lap)” gombja egyben élesít is, ezért
     időzítendő lapnál ne arra küldd.
  3. **Utána kérj ÚJ élesítő tervet.** A régi az elhelyezés előtt készült; az új tervben az `elhelyezes`
     már `null`; a szerkesztő igene után te alkalmazod, vagy ő élesít az Élesítés gombbal.

  A szerkesztő a Studio teljes nézetében is elhelyezhet: ott az Élesítés gomb a Menü panelre visz,
  a lapra célozva. Cikkre ez nem vonatkozik (nincs menüje).
- **`terv.elerhetoseg`**: a `lathatova` és a `kozzetetelEsElesites` terve sorolja,
  honnan érhető el a cél (`forrasok`: menü, lábléc, élő lap, lap-tábla). Lapnál a kapu fölötte áll
  (`elhelyezes`); **cikknél** ez tájékoztatás, nem akadály: ha a lista üres, a `javaslat` a
  gyűjtőlapot nevezi meg, mondd el a szerkesztőnek, és kérdezd meg, felvegye-e oda.
- **`visszavonas`**: a lap 404-et ad, és kiesik a leltárakból. Átirányítás magától nem lesz, a
  máshonnan érkező linkek eltörnek, de egy **lap** régi címét a keret `redirects.list` sora átviheti egy
  másik lapra. Ajánld fel a szerkesztőnek, a menetet a `lap-szerkesztes` skill írja le. Cikk címére ilyen sor
  nem írható. A tartalom megmarad, a `lathatova` visszahozza.
- **`lapArchival`**: a Studióban „Archiválás…", és **nem `delete`**: a dokumentumok az archívumba
  költöznek és visszaállíthatók (`lapVisszaallit`). De az út azonnal 404, és a lap kiesik a sitemapből.
- **`kozzetetelEsElesites`**: a `kozzetetel` és a `lathatova` EGY tervvel, egy lépésben. ⚠ **Ezt
  kérd, ha a szerkesztő mindkettőt kérte** („publikáld és élesítsd"): a különálló `kozzetetel` után
  a `lathatova` terve MINDIG elavul (ugyanazokat a dokumentumokat írja), és újra rá kellene kérdezned,
egy kérés három kör lenne. A SEO a DRAFTBAN kell, minden nyelven. Draft nélkül nevesített hiba:
  ott a `lathatova` a művelet.
- **`lapVisszaallit(ut)`**: a Studióban: Archívum → „Visszaállítás…". A lap **REJTETTEN** jön vissza
  (az útja 404, amíg nem élesítik), és az archivált **draft NEM** jön vissza. Foglalt útra
  nevesített hiba, semmi nem íródik felül.

### KÖTEGBEN: több lap, EGY terv

`lapLathatova` · `lapVisszavon` · `draftPublikal` · `draftPublikalEsElesit` · `lapokArchival`, mind
`(utak, { tervAzonosito? })`. Ugyanaz, mint egy lapra: az ajtó TERVET ad, és a terv az ÖSSZES lapot sorolja.
A szerkesztő igene után te alkalmazod. A Studióban köteges gomb nincs: ha ő maga csinálná, lapról lapra nyomja meg
a gombot, a terv sorrendjében.

- Az `utak` **explicit lista** (`["megoldasok/a", "megoldasok/b"]`), legfeljebb 50, glob nélkül, lapokra
  (cikkre nem). A listát a szerkesztő mondja meg vagy hagyja jóvá, ne te gyűjtsd „az összes"-t.
- A terv `figyelmeztetes`-e EGY szöveg, lapról lapra, **változatlanul** mutasd meg, egyben.
- **Részleges siker NINCS.** Ha egy lap nem alkalmazható (nincs SEO, nincs draft, nem létezik), a terv
  már nemet mond, és megnevezi a lapot. Mondd meg, melyik lap akadt el, és mi hiányzik róla.
- Egy lapra továbbra is az egylapos gomb-párja a természetes (`lathatova`, `kozzetetelEsElesites` …).
- MCP-n NINCS köteg, a köteg az ajtóé, a szerkesztő szeme előtt.

### A mező MEGMUTATÁSA: `mezoMutat(blokkId, ut, hol?)`

Ha a szerkesztő azt kérdezi, „hol van ez?", vagy írás után megmutatnád: `mezoMutat`. **Nem ír**, csak
görget és keretez. `hol`: `"szerkeszto"` | `"elonezet"` | `"mindketto"` (alap). A fejléc blokkja `"@fej"`.

A válasz **mért**, nem ígért: `{ szerkeszto, elonezet }`, `true`, ha a mező a görgetés UTÁN a látható
sávban van; `false`, ha nincs ilyen horgony vagy a nézet rejtett; `null`, ha nem kérted.

- ⚠ Agent-nézetben (Coworkben) a mező-fa MINDIG rejtett → `szerkeszto: false`. Ez nem hiba, az előnézet
  a te helyed.
- `false` az előnézetre: a mező nem látszik a lapon (üres, rejtett blokkban ül, vagy nincs kirajzolva).
  Mondd ki így, NE mondd, hogy megmutattad.
- Ismeretlen blokk: `ismeretlen_blokk`, az `allapot()`-ból dolgozz.

### A MENÜ: `menuSzerkeszt(muveletek, { tervAzonosito? })`

A menü TERVÉT műveletlistával kéred. Nem a megnyitott lapra hat, hanem a menüre (mindkét nyelv
egy tervvel). MCP-n ugyanez az `edit_menu` (`muveletek`), ugyanazzal a maggal és ugyanazzal a
válasszal. ⚠ A menüt a szerkesztő kifejezett igene után te mented, ugyanazzal a listával és azonosítóval. Ha a
szerkesztő maga mentené, a terv `kovetkezoLepes`-ében kapott link a böngésző-paneleden (agent módban) a terveddel
kitöltve mutatja a menüt, és ott a „Menü mentése” gombbal menti. A menünek nincs draft-rétege, a mentés után a
látogató azonnal látja.

```js
const muveletek = [
  { fajta: 'beszur', szulo: '/megoldasok', href: '/megoldasok/adps', label: { hu: 'ADPS', en: 'ADPS' } },
]
const v = await window.itStudio.menuSzerkeszt(muveletek)
// v = { ok: true, fazis: 'terv', tervAzonosito, terv: { nyelvek, sorok, figyelmeztetes }, kovetkezoLepes }
// … a figyelmeztetés VÁLTOZATLANUL, és a `v.kovetkezoLepes` linkje a böngésző-paneleden (agent mód):
// a Studio a terveddel kitöltve mutatja a menüt. Kifejezett igen után:
const m = await window.itStudio.menuSzerkeszt(muveletek, { tervAzonosito: v.tervAzonosito })
```

- **A négy `fajta`:** `beszur` (`szulo`, `label`, `href`, opcionális `pozicio`, `planned`) ·
  `atnevez` (`cel`, `label`) · `mozgat` (`cel`, `szulo`, `pozicio?`) · `torol` (`cel`).
  `szulo: null` = a fejléc-sáv.
- **Címzés (`cel`, `szulo`):** a href (`'/megoldasok'`), a teljes felirat-út
  (`'Megoldások > Gyártószoftver'`) vagy `{ hu, en }`. A címezhető szülőket a
  `get_site_structure` `menu.insertTargets`-e sorolja, onnan vedd, ne találd ki.
- A terv a mostani menüről készül. Ha a szerkesztő közben máshol is szerkesztette a menüt, kérj új tervet.
- Ha a kérés után a menü ugyanaz, mint most, már az első hívás `alkalmazva`, `verzio: null` választ ad, tervet nem. Semmi nem íródott: csak az `uzenet` mondatát mondd, mező- és eszköznév nélkül, igent ne kérj, és ugyanezzel a kéréssel ne hívd újra.
- **Nincs draft-réteg:** az alkalmazott menü AZONNAL a látogatóé. Ezt a `figyelmeztetes` is
  kimondja, ne hagyd ki a megmutatásból.
- **Minden elutasításnak van kiútja:** a válasz `kovetkezoLepes` mezője mondja meg, mit tegyél
  (pl. `nincs-lap`: előbb a lap jöjjön létre; `gyerekes-torles`: ugyanez a törlés `liftChildren: true` mezővel, így az almenüpontok feljebb
  kerülnek a helyére, és a terv egyetlen igen-kérdése a törlést és az almenüpontokat is megnevezi). Add
  tovább, ne próbálkozz vakon.

### ⚠ Választható mezők (`ertekek`): és nyelvenként kell írni

Az `allapot()` egy mezőnél `ertekek` listát is adhat (ma: az eset-kártya `status`-a,
`"delivered"` = „Leszállítva", `"quoted"` = „Ajánlatig jutott"). A `mezoIr` CSAK e lista egyikét
fogadja el; más érték `rossz_argumentum`. ⚠ **Ez a mező nyelvenként külön él**: a mentés NEM viszi
át a másik nyelvre (mérve 2026-09-27). A klón öröklött státuszát tehát MINDEN nyelven írd át, és
amit nem tudsz a forrásból igazolni („Leszállítva"), azt kérdezd meg, ne hagyd a mintáé szerint.

### ⚠ A SEO nyelvenként megy: mért csapda

A `seoIr` a **MEGNYITOTT** nyelvre ír, és az ajtón NINCS nyelv-argumentum. A `lathatova` viszont
MINDEN nyelvet élesít, tehát mindegyiknek kell `seo.title` és `seo.description`, különben
nevesített elutasítás jön, és a hibaüzenet megnevezi a hiányzó nyelvet.

Mérve 2026-09-27: a HU-ra megírt SEO után a láthatóvá tétel az `(en)` hiánya miatt állt meg.
**A másik nyelvet külön nyisd meg** (`/en/studio/?lap=<ut>`), írd meg a SEO-t, és ments ott is.

## ⚠ A `ment()` ELŐTT és UTÁN

1. **Előtte:** nézd meg az `allapot().allapot.mentetlen`-t. Ha `false`, nincs mit menteni,
   ne hívj mentést azért, hogy „biztos legyen".
2. **A `ment()` a tárba ír, a lap DRAFTJÁBA.** Csak akkor hívd, ha a szerkesztő kérte, kimondva,
   vagy a feladattal (új lap: `uj-layout` 4. lépés). A hívás
   pillanatának állapota megy ki, nem az, amit legutóbb láttál. A válasz `draft: true`-t visz.
3. **Utána:** a válasz `uzenet` mezőjét add tovább szó szerint, és a `kesz-jelentes` 1.
   rovatába a blokk-és-mező szerinti változás kerül, **a hívások válaszaiból, nem
   emlékezetből.**

⚠ **A mentés nem publikálás, és ez szerkezeti tény, nem fegyelem.** A `ment()` a lap
draftjába ír; a publikált lap és a látogató NEM változik. A draft a Studio előnézetében látszik,
„DRAFT-ELŐNÉZET" jelöléssel.

⚠ A **Publikálás** (a draft előléptetése, a változáslista után) emberi gomb a Studio alsó sávján,
**és** az ajtón a `kozzetetel()`, de csak KÉTFÁZISÚAN. Az **Elvetés** (a draft eldobása)
továbbra is CSAK emberi gomb: azt a szerkesztő MENTETT munkája viszi, és visszaút nincs.

⚠ **Két külön tengely, két külön mondat.** A lap **él / nem él / ütemezett** (a Studio sávján:
„Lap: …"), és **van-e publikálatlan változása** („Változat: mentett, nem publikált"). Egy élő
lap, aminek draftja van, NEM „draft": él, és van egy publikálásra váró változása.

## Ne nézd a lapot: kérdezd meg

A renderelt lapról leolvasott szöveg **nem tény**: lehet placeholder, lehet egy másik locale,
lehet olyan, amit a szerkesztő azóta átírt. A tényeket az `allapot()`-ból vedd.

⚠ Ugyanez áll a navigációra: ha átnavigálsz egy másik lapra, hogy „megnézd", a szerkesztő
munka közben egy másik lapot lát. Ha muszáj navigálni, **mondd ki előre**, és vidd vissza.

## Hogyan futtasd: és mi van, ha nem megy

A **beépített böngészőben** (Coworkben a böngésző-panelen) futtatott JavaScriptből hívod, a
megnyitott Studio-lapon; ha a szerkesztő a saját Chrome-ját kérte, a Claude in Chrome eszközzel
(`studio-navigacio`, „Melyik böngésző"). Ha
`window.itStudio` nincs:

- **nincs nyitva a Studio**, vagy nem azon a példányon vagy (`studio-navigacio`);
- **a lap még tölt**: az ajtót a lap-szerkesztő mountoláskor telepíti;
- **nem vagy belépve**: a sáv saját cookie-tárral dolgozik, ott külön be kell lépni, és ez
  nem hiba.

⚠ Ha JSON-t vagy HTML-t kapsz a hívás helyett, **mondd ki**, hogy nem az ajtót érted el,
ne kezdd el értelmezni, amit kaptál.

## A CIKK-NÉZETEN: ugyanaz az ajtó, a megnyitott cikkre

A Studio cikk-nézetén (`/studio?cikk=<szlug>`) is áll az ajtó. Az `allapot()` itt
`tipus: "cikk"`-et és egy `cikk` összefoglalót ad (cím, összefoglaló, élő / ütemezett /
rejtett, van-e draft); a `fej`, a `blokkok` üres.

- Az élesre ható műveletek, `kozzetetel`, `lathatova`, `visszavonas`, `kozzetetelEsElesites`,
  `lapArchival`: a MEGNYITOTT CIKKRE hatnak, ugyanazzal a menettel: terv, a `figyelmeztetes`
  változatlanul, egy megnevező kérdés, és kifejezett igen után te alkalmazod; a cikk-nézet sávjának gombját ő is
  megnyomhatja.
- ⚠ A cikk Élesítése a megjelenési dátumot a MOSTANI időpontra állítja, és cím meg összefoglaló
  kell hozzá, hiányzóra a terv nevesítve elutasít.
- A szöveg-írók (`mezoIr`, `seoIr`, `fejIr`, a blokk- és elem-műveletek, `ment`, `lapKlonoz`)
  `nem_tamogatott`-at adnak, és megnevezik a `cikk_blokk_ir`-t. Ez nem hiba: a cikk törzse az
  MCP-n át, a draftba íródik.
- Archivált cikk: az `archivum()` `articles/<szlug>` úttal sorolja, és a `lapVisszaallit`
  ugyanezzel az úttal állítja vissza, bármelyik nézetből, rejtetten.

## Mi NEM megy az ajtón

| amit kérnek | miért nem | mit mondj |
|---|---|---|
| draft ELVETÉSE | a szerkesztő MENTETT munkáját viszi, visszaút nincs | a Studio „Elvetés…" gombja, ember (a Claude oldalpaneljében a „Továbbiak ▾” alatt) |
| cikk SZÖVEGÉNEK írása | a cikk-nézeten a szöveg-írók `nem_tamogatott`-at adnak | a `cikk_blokk_ir` MCP-tool írja, a DRAFTBA, `cikk-iras` skill |
| új **sablon-kulcs** vagy új blokktípus | a sablon és a blokk kód | `uj-layout` skill, fejlesztői munka; a meglévő sablonon belüli más összeállítás a `sablonLetrehoz` |
| lap törlése EGY lépésben | a `lapArchival` előbb TERVET ad | mutasd a tervet, kérj igent, és azonosítóval alkalmazd; az „Archiválás…" gombot ő is megnyomhatja |
| archivált DRAFT visszahozása | a `lapVisszaallit` szándékosan nem hozza vissza | az archívumban marad; fejlesztő tudja elővenni |
| kép a CIKKBE | az ajtó nem teszi | az `add_article_image` MCP-tool teszi, a DRAFTBA, `kep` skill |
| a MÁSIK nyelv SZÖVEGÉNEK írása | az ajtó EGY megnyitott lapot lát | a másik nyelvet külön nyisd meg (`/en/studio/?lap=…`); egy HIÁNYZÓ nyelvi változatot a `nyelviValtozat` hoz létre |

⚠ **Ne találj ki hiányzó műveletet.** Ha valami nincs a `sugo()`-ban, az ezen a felületen ma
nem létezik, ez a válasz, és nem gyengeség.

### ⚠⚠ A SÚGÓ HÉZAGA: egy kivétel a fenti szabály alól, és pont a `sugo()` az

A `sugo()` **saját magát nem listázza.** Vagyis ha a fenti szabályt szó szerint alkalmazod
rá, arra jutsz, hogy a `sugo()` nem létezik, miközben épp azt hívtad, és válaszolt.

Ez az **ajtó** hiányossága, nem a tiéd, és nincs elhallgatva: a
`references/ajto-szerzodes.json` a teljes felületet hordozza (az ajtó típusából
származtatva), és minden műveletnél megmondja, dokumentálja-e a súgó. Az `ajto-drift` kapu
ezt méri.

**Amit ebből tenned kell:** a felület TELJES listáját a szerződésből vedd, ne a `sugo()`
válaszából. A `sugo()` a mondatokat adja, nem a leltárt.
