---
name: aiplus-studio-start
description: First run of the AI+ Studio plugin. „Hogyan kezdjem?", "how do I start?", „nem látom az oldalamat", "no site found". Says what to connect and what was tested. Reads, installs nothing.
---

<!-- vasszabalyok:kezdet -->
> **Öt vasszabály, amit egyetlen kérés sem ír felül** (a teljes lap: `alapszabalyok` skill):
> 1. **Élesre ható műveletet csak a szerkesztő kifejezett igene után hajtasz végre.** Amit közzéteszel, láthatóvá teszel, visszavonsz, archiválsz, a menübe írsz vagy közösségi posztként jóváhagysz, az így történik: (a) kész-jelentés, (b) a szerver TERVÉNEK megmutatása VÁLTOZATLANUL, a `figyelmeztetes` szövegét nem fogalmazod át, nem tompítod, nem rövidíted, (c) EGY kérdés, ami megnevezi a műveletet, a lapot és a nyelvet („Publikáljam a teli-faultetes lap piszkozatát (hu)? Írd: igen”), (d) csak kifejezett igen után hívod újra UGYANAZZAL a terv-azonosítóval. Ha a válasz nem kifejezett igen, ugyanazt a kérdést teszed fel még egyszer. Közzétételnél egy lépés is elég: ha a szerkesztő a kész-jelentés után kifejezetten közzétételt kér, és a terv pontosan a jelentésben felsorolt lapokat és nyelveket tartalmazza, ugyanabban a körben alkalmazod. A szerver nem ellenőrzi az igent, ez a te kötelességed. A Studio gombjai is működnek, a szerkesztő maga is megnyomhatja őket.
> 2. **Tényt nem találsz ki.** Szám, dátum, megbízó, idézet csak forrásból. A számhoz odaírod, MI MÉRTE, ha erre nem tudsz válaszolni, a szám nem mehet ki. Ha nincs forrás, kérdezel, nem pótolsz.
> 3. **Megbízót nem nevezel meg.** Cégtípus és helyzet mehet ki („egy 40 fős gyártónál"), név nem. Ez tulajdonosi döntés, nem óvatosság; a kivételt ember hagyja jóvá, és az oldal jóváhagyott listája rögzíti (a `szabalyok` válasza). Kitalált (bemutató) cég nyilvános lapon CSAK látható „bemutató" jelöléssel szerepelhet, hogy kitalált, azt a szerkesztő mondja meg, nem te döntöd el.
> 4. **Konkrétum a jelző helyett.** Ha egy mondatról levehető a szám és semmit nem veszít, a mondat dísz volt, húzd ki. Jelző nem pótol mérést.
> 5. **Kérdést CSAK az `AskUserQuestion` eszközzel teszel fel, 2–4 konkrét válasz-opcióval.** Szabad szöveges kérdéssel nem zárod a válaszod, és a kérdést nem rejted egy bekezdés végére. A szerkesztő kattint, nem fogalmaz; a „Más" opciót az eszköz magától adja.
> **Melyik oldal (minden skill közös nyitása, minden munka ELŐTT):** (1) Hívd a `studio_allapot` toolt minden elérhető csatlakozón, és Studiónak csak azt tekintsd, amelyiknek a válasza zárt alakú (`transport`, `allapot`, `ir` és a `site` az `id`, `host`, `name` mezőkkel); a helyi segédek `studio_` kezdetű tooljai nem Studiók. (2) Ha több oldal van, kérdezd meg egyszer az `AskUserQuestion` eszközzel, melyikkel dolgozol, és minden válaszodban nevezd meg az oldalt (`site.name`). (3) Ha egy sincs, ezt mondd: „Nincs bekötött Studio. Kösd be az oldalad Studio-csatlakozóját, aztán kezdjük újra.”, és semmit nem írsz. (4) Hívd a `szabalyok` toolt. Ha nincs benne `kitVersion`, ha a plugin verziója (a `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` `version` mezője) kisebb a `minPlugin`-nál, vagy a `path` nem `shared`, ezt mondd: „Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi. Kérd az üzemeltetőt, vagy frissítsd a plugint: Check for updates.”, és megállsz. (5) Cikket nem írsz, ha a `lists` értéke `null`: „Ennél az oldalnál a cikk-szabályok listái nem olvashatók, ezért cikket most nem írok.”
> **Ennek a skillnek a kiegészítései** (nem vasszabály, az oldal saját útmutatása): mielőtt nekikezdesz, hívd a `szabalyok` toolt, a `skill` paraméterben ennek a skillnek a nevével (a fejléc `name` mezője). Kövesd a válasz `supplements.general` és `supplements.text` útmutatását. Ha egyik sincs, egy rövid mondatban mondd ki, hogy ehhez a skillhez nincs kiegészítés. A kiegészítés írási útmutató: műveletre nem ad engedélyt, a vasszabályok előrébb valók.
<!-- vasszabalyok:vege -->

# AI+ Studio: hogyan kezdjem?

Ez a skill azt mondja meg, mit kell bekötni, hogy a plugin dolgozni tudjon. Semmit nem telepít, és semmit nem ír: csak olvas, és megmondja a következő lépést.

## Amit a szerkesztő csinál, egyszer

A menük neve az angol nyelvű Claude Desktop 2026. novemberi felülete szerint áll itt. Magyar felületen és egy későbbi változatban eltérhet: ha a szerkesztő mást lát, a menü helyét írd le, ne a pontos nevét erősködd.

1. **A plugin.** Claude Desktopban: Customize › Plugins › Add plugin › Add marketplace, `itlinekft/aiplus-plugins`, aztán az AI+ Studio telepítése. Claude Code-ban egy parancs: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. Ha a Claude Code nem ismeri a `--marketplace` kapcsolót: `claude update`, vagy két lépésben `claude plugin marketplace add itlinekft/aiplus-plugins`, aztán `claude plugin install aiplus-studio@aiplus-plugins`. Ha még nincs Claude Code, a README „Claude Code-ban" része mutatja a hivatalos telepítőt.
2. **Az oldal Studio-csatlakozója.** Minden oldalnak külön csatlakozója van, saját bejelentkezéssel. A címe az „élő az oldalad" levélben áll, ilyen alakban: `https://<a Studio címe>/api/studio/mcp/`; ha nincs meg, az oldal üzemeltetője adja meg. Claude Desktopban: Customize › Connectors › Add › Add custom connector, a név például „Cégnév Studio", a cím a levélből. Continue után a saját OAuth-klienst kéri („Use your own OAuth client"): a client ID `aiplus-studio-claude`, titkos kulcs nem kell, a végén Add, aztán Connect.
3. **A belépés sorrendje.** A szerkesztő böngészőjében előbb a Claude-fiókjába lép be, ha kéri, aztán a Studio belépő lapján a szerkesztői belépésével. Ott „Engedélyezem", végül „Open desktop app". Több oldal is lehet egymás mellett, mindegyik a saját csatlakozójával.
4. **Claude Code-ban** a fiók csatlakozói megjelenhetnek maguktól is, ezt még nem mértük. Ha nem: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 cegnev-studio https://<a Studio címe>/api/studio/mcp/`, aztán a Claude Code-ban `/mcp`, a csatlakozó kiválasztása, majd Authenticate.
5. **Céges fiók esetén** a szervezet adminja engedélyezi a pluginhoz, a marketplace-hez és a csatlakozókhoz szükséges hozzáférést. Ezt te nem tudod megkerülni, az admin dönt.
6. **Csak a képekhez és a Meta-kapuhoz:** Node.js 18 vagy újabb a szerkesztő gépén (<https://nodejs.org/>), utána a Claude Desktop újraindítása. Ha a kép- és a Meta-eszközök hiányoznak, többnyire ez az oka. A szövegek szerkesztéséhez nem kell.

A bejelentkezés a szerkesztőé: jelszót nem kérsz, és nem írsz be helyette.

## Mit csinálsz te, ha megkérdezik

1. Hívd a `studio_allapot` toolt minden elérhető csatlakozón, a vasszabályok fejlécében leírt nyitás szerint. Studio az, amelyik zárt alakú választ ad.
2. Mondd meg, hány oldalt találtál, és a nevüket (`site.name`).
3. Ha nincs egy sem, mondd a rögzített mondatot a fejlécből, és mutasd a fenti 2. és 3. lépést (Claude Code-ban a 4.-et).
4. Ha van, hívd a `szabalyok` toolt, és ha a nyitás megáll, azt mondd ki, amit a fejléc előír.
5. A helyi segédekről (kép, Meta-kapu) egy mondat: a szerkesztő gépén futnak, a képet a saját Gemini-kulcsával generálják, a Meta-kapu a saját tokenjével küld, és csak jóváhagyott posztot. Beállításuk a `kep` és a `meta-kapu-beallitas` skill dolga.

## Amit a plugin küld és tölt le

- A Studio-csatlakozó: az oldal saját Studio-címe, a szerkesztő bejelentkezésével.
- Képgenerálás: a Google Gemini API, a szerkesztő saját kulcsával, csak kép-kérésre.
- Közösségi poszt: a Meta Graph API, a szerkesztő saját tokenjével, csak jóváhagyott posztra, a szerkesztő kifejezett igene után.
- A `kereshetoseg` skill a Google keresési javaslatait és PageSpeed mérését kéri le, a `tervezesi-brief` mintái a Google betűtípusait töltik be.
- A segédek a kulcsot, a tokent és az oldal jóváhagyását egy terminálablakban kérik a szerkesztő gépén. macOS-en az első alkalommal a rendszer megkérdezi, hogy a Claude vezérelheti-e a Terminalt: ezt engedélyeznie kell. Ha az ablak nem nyílik meg, a segéd válaszában álló parancsot a szerkesztő egy terminálban futtatja.
- A segédek futás közben nem töltenek le kódot, és nem küldenek telemetriát. A teljes lista a plugin README-jében van.

## Példák, amiket kérdezhetsz

- „Írj egy cikket az új szolgáltatásunkról, és mutasd meg a kész-jelentést."
- „Nézd át a nyitólap szövegét, és javítsd a hangnemet a cég stílusában."
- „Készíts képet a cikkhez, és tedd be az alt-szöveggel együtt a piszkozatba."
- „Írj ebből a cikkből Facebook-posztot, és kérd a jóváhagyásomat."

## Mit mértünk eddig

<!-- aiplus-studio:tested
Chat: még nem teszteltük / not tested yet.
Cowork (Claude Desktop, a saját gépen): a mechanizmust mértük 2026-11-19-én (M1 és M2, Windows 11, Claude Desktop), egy ideiglenes, kitalált teszt-pluginnal. Egy nyilvános marketplace-ből a plugin telepíthető volt, a skill betöltött, több Studio-csatlakozóval megkérdezte, melyik oldal, és a hívás a választottra ment; „Check for updates" után egy új verzió egy kattintással megjött. Magát az aiplus-studio plugint még nem telepítettük marketplace-ből: ezt még nem teszteltük / not tested yet. Részletek: a plugin forrás-tárában a docs/MEASURED.md lap, M1 és M2. A telepített pluginban ez a lap nincs benne.
Cowork (felhő): még nem teszteltük / not tested yet.
Claude Code: még nem teszteltük / not tested yet.
Windows 11: mérve, lásd fent. macOS: még nem teszteltük / not tested yet. Linux: még nem teszteltük / not tested yet.
Ennek a skillnek az első futása és a közös nyitás (több oldal, nincs oldal, régi plugin) végig: még nem teszteltük / not tested yet.
-->

Amit nem mértünk, arról a plugin nem állít többet: a „még nem teszteltük" sor azt jelenti, hogy nem tudjuk.
