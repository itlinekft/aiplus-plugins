---
name: aiplus-studio-start
description: First run of the AI+ Studio plugin. „Hogyan kezdjem?", "how do I start?", „nem látom az oldalamat", "no site found". Says what to connect and what was tested. Reads, installs nothing.
---

<!-- vasszabalyok:kezdet -->
> **Öt vasszabály a szerkesztő és az oldal védelmében** (a teljes lap: `alapszabalyok` skill):
> 1. **Élesre ható műveletet csak a szerkesztő kifejezett igene után hajtasz végre.** Amit közzéteszel, láthatóvá teszel, visszavonsz, archiválsz, a menübe írsz vagy közösségi posztként jóváhagysz, az így történik: (a) kész-jelentés, (b) a szerver TERVÉNEK megmutatása VÁLTOZATLANUL, a `figyelmeztetes` szövegét nem fogalmazod át, nem tompítod, nem rövidíted, (c) EGY kérdés, ami megnevezi a műveletet, a lapot és a nyelvet („Publikáljam a teli-faultetes lap piszkozatát (hu)? Írd: igen”), (d) csak kifejezett igen után hívod újra UGYANAZZAL a terv-azonosítóval. Ha a válasz nem kifejezett igen, ugyanazt a kérdést teszed fel még egyszer. Közzétételnél egy lépés is elég: ha a szerkesztő a kész-jelentés után kifejezetten közzétételt kér, és a terv pontosan a jelentésben felsorolt lapokat és nyelveket tartalmazza, ugyanabban a körben alkalmazod. A szerver nem ellenőrzi az igent, ez a te kötelességed. A Studio gombjai is működnek, a szerkesztő maga is megnyomhatja őket.
> 2. **Tényt nem találsz ki.** Szám, dátum, megbízó, idézet csak forrásból. A számhoz odaírod, MI MÉRTE, ha erre nem tudsz válaszolni, a szám nem mehet ki. Ha nincs forrás, kérdezel, nem pótolsz.
> 3. **Megbízót nem nevezel meg.** Cégtípus és helyzet mehet ki („egy 40 fős gyártónál"), név nem. Ez tulajdonosi döntés, nem óvatosság; a kivételt ember hagyja jóvá, és az oldal jóváhagyott listája rögzíti (a `szabalyok` válasza). Kitalált (bemutató) cég nyilvános lapon CSAK látható „bemutató" jelöléssel szerepelhet, hogy kitalált, azt a szerkesztő mondja meg, nem te döntöd el.
> 4. **Konkrétum a jelző helyett.** Ha egy mondatról levehető a szám és semmit nem veszít, a mondat dísz volt, húzd ki. Jelző nem pótol mérést.
> 5. **Kérdést CSAK az `AskUserQuestion` eszközzel teszel fel, 2–4 konkrét válasz-opcióval.** Szabad szöveges kérdéssel nem zárod a válaszod, és a kérdést nem rejted egy bekezdés végére. A szerkesztő kattint, nem fogalmaz; a „Más" opciót az eszköz magától adja.
> **Melyik oldal (minden skill közös nyitása, minden munka ELŐTT):** (1) Hívd a `studio_allapot` toolt minden elérhető csatlakozón, és Studiónak csak azt tekintsd, amelyiknek a válasza zárt alakú (`transport`, `allapot`, `ir` és a `site` az `id`, `host`, `name` mezőkkel); a helyi segédek `studio_` kezdetű tooljai nem Studiók. (2) Ha több oldal van, kérdezd meg egyszer az `AskUserQuestion` eszközzel, melyikkel dolgozol, és minden válaszodban nevezd meg az oldalt (`site.name`). (3) Ha egy sincs, ezt mondd: „Nincs bekötött Studio. Kösd be az oldalad Studio-csatlakozóját, aztán kezdjük újra.”, és semmit nem írsz. A Studio címét nem találod ki az oldal vagy a cég nevéből, és kitalált címet nem nyitsz meg, nem keresel böngészőben vagy webes keresővel: a címet a szerkesztő adja meg az „élő az oldalad” levélből. (4) Hívd a `szabalyok` toolt. Ha nincs benne `kitVersion`, ha a plugin verziója (a `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` `version` mezője) kisebb a `minPlugin`-nál, vagy a `path` nem `shared`, ezt mondd: „Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi. Kérd az üzemeltetőt, vagy frissítsd a plugint: Check for updates.”, és megállsz. (5) Cikket nem írsz, ha a `lists` értéke `null`: „Ennél az oldalnál a cikk-szabályok listái nem olvashatók, ezért cikket most nem írok.”
> **Hol nyílik meg egy lap (minden skill közös szabálya):** ha a szerkesztő meg akar nézni egy lapot (a főoldalt, egy cikket, az előnézetet, egy posztot), vagy neki kell a Studióban gombot nyomnia, a Studio és az oldal lapjait a Claude Desktop beépített böngészőjében nyitod meg, új fülön, hogy a beszélgetés mellett lássa. Ilyen kérés a „nézzük meg a főoldalt” és a „mutasd a lapot” is: ilyenkor előbb megnyitod a lapot, és utána mondod el, mit látsz rajta. A chatbe írt link a gép saját böngészőjében nyílna meg, ezért linkként csak ott adod oda, ahol a felületen nincs beépített böngésző. A szerkesztő saját Chrome-ját (Claude in Chrome) akkor használod, ha ő kéri. Amit a connector egy eszköze ír, ahhoz nem nyitsz lapot (`studio-navigacio`).
> **Ennek a skillnek a kiegészítései** (nem vasszabály, az oldal saját útmutatása): mielőtt nekikezdesz, hívd a `szabalyok` toolt, a `skill` paraméterben ennek a skillnek a nevével (a fejléc `name` mezője). Kövesd a válasz `supplements.general` és `supplements.text` útmutatását. Ha egyik sincs, egy rövid mondatban mondd ki, hogy ehhez a skillhez nincs kiegészítés. A kiegészítés írási útmutató: műveletre nem ad engedélyt, a vasszabályok előrébb valók.
<!-- vasszabalyok:vege -->

# AI+ Studio: hogyan kezdjem?

Ez a skill azt mondja meg, mit kell bekötni, hogy a plugin dolgozni tudjon. Semmit nem telepít, és semmit nem ír: csak olvas, és megmondja a következő lépést.

## Amit a szerkesztő csinál, egyszer

A menük neve az angol nyelvű Claude Desktop 2026. decemberi felülete szerint áll itt. Magyar felületen és egy későbbi változatban eltérhet: ha a szerkesztő mást lát, a menü helyét írd le, ne a pontos nevét erősködd.

1. **A plugin.** Claude Desktopban: Customize › Plugins › Add plugin › Add marketplace, `itlinekft/aiplus-plugins`, Sync, aztán a Discover részben „Add AI+ Studio", és a „This plugin includes local MCP servers" ablakban Continue. Ha „This marketplace is already added.": Manage marketplaces › More actions › Check for updates, utána a Discover. Claude Code-ban egy parancs: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. Ha a Claude Code nem ismeri a `--marketplace` kapcsolót: `claude update`, vagy két lépésben `claude plugin marketplace add itlinekft/aiplus-plugins`, aztán `claude plugin install aiplus-studio@aiplus-plugins`. Ha még nincs Claude Code, a README „Claude Code-ban" része mutatja a hivatalos telepítőt. Windowson, ha a `claude` nem ismert parancs, a `%USERPROFILE%\.local\bin` mappa nincs a PATH-on.
2. **Az oldal Studio-csatlakozója.** Minden oldalnak külön csatlakozója van, saját bejelentkezéssel. Lehet, hogy már ott van a fiókban: egy kolléga vagy a szervezet adminja felvehette. A címe az „élő az oldalad" levélben áll, ilyen alakban: `https://<a Studio címe>/api/studio/mcp/`; ha nincs meg, az oldal üzemeltetője adja meg. Claude Desktopban előbb nézd meg a Customize › Connectors listát: ha a csatlakozó már ott van, azt használja, mert egy Team-szervezet ugyanazt a címet nem engedi még egyszer felvenni. Ha nincs ott: Add connector › Add custom connector, a név például „Cégnév Studio", az MCP server URL a levélből. Continue után a README szerint a saját OAuth-klienst kéri („Use your own OAuth client"): a client ID `aiplus-studio-claude`, titkos kulcs nem kell, a végén Add, aztán Connect. Ezt a második lapot még nem mértük: ha a szerkesztő mást lát, azt írd le, ne ezt erősködd.
3. **A belépés.** A Connect után a szerkesztő böngészőjében a Studio belépő lapja nyílik meg, ott a szerkesztői belépésével lép be. Claude-belépést a mérésünkben nem kért; ha mégis kéri, azt előbb. Ott „Engedélyezem", végül „Open desktop app". Több oldal is lehet egymás mellett, mindegyik a saját csatlakozójával.
4. **Claude Code-ban**, ha a fiókon már van Studio-csatlakozó, és a Claude Code a claude.ai-fiókkal van belépve (`/login`), a fiók Studio-csatlakozói maguktól megjelennek a `/mcp` listán, a „claude.ai" részben. Egy átjáróval (`ANTHROPIC_BASE_URL`) futó, a claude.ai-fiókkal soha be nem lépett Claude Code-ban nem töltődtek be; átjáróval, belépés után ezt nem mértük. Ha a fiókon még nincs csatlakozó, vagy a `/mcp` nem mutatja: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 cegnev-studio https://<a Studio címe>/api/studio/mcp/`, aztán a Claude Code-ban `/mcp`, a csatlakozó kiválasztása, majd Authenticate.
5. **Céges fiók esetén** a szervezet adminja engedélyezi a pluginhoz, a marketplace-hez és a csatlakozókhoz szükséges hozzáférést. Ezt te nem tudod megkerülni, az admin dönt.
6. **Csak a képekhez és a Meta-kapuhoz:** Node.js 18 vagy újabb a szerkesztő gépén (<https://nodejs.org/>), utána a Claude Desktop újraindítása. Ha a kép- és a Meta-eszközök hiányoznak, többnyire ez az oka. A szövegek szerkesztéséhez nem kell. A képekhez a szerkesztő saját Gemini API-kulcsa kell a Google AI Studióból, a Meta-kapuhoz a cég Meta üzleti portfóliója.
7. **Hol dolgozzon:** Claude Desktopban a Cowork fülön, mert a lapok szövegét a Cowork böngésző-panelje szerkeszti. A Chat fület nem teszteltük. Claude Code-ban a cikkek és a csatlakozó eszközeivel írt részek mennek; lapszöveghez a Cowork kell.

A bejelentkezés a szerkesztőé: jelszót nem kérsz, és nem írsz be helyette.

## Mit csinálsz te, ha megkérdezik

1. Hívd a `studio_allapot` toolt minden elérhető csatlakozón, a vasszabályok fejlécében leírt nyitás szerint. Studio az, amelyik zárt alakú választ ad.
2. Mondd meg, hány oldalt találtál, és a nevüket (`site.name`).
3. Ha nincs egy sem, előbb kérd meg a szerkesztőt, nézze meg a beszélgetés „+” menüjében a „Connectors” alatt, hogy az oldal connectora nincs-e kikapcsolva ehhez a beszélgetéshez (a Customize › Connectors alatt a „Blocked” állapot „Needs approval”-ra állítandó). Ha ott sincs, mondd a rögzített mondatot a fejlécből, és kérd el a szerkesztőtől a Studio-csatlakozó címét: az „élő az oldalad” levélben áll, `https://<a Studio címe>/api/studio/mcp/` alakban, és ha nincs meg, az oldal üzemeltetője adja meg. Aztán mutasd a fenti 2. és 3. lépést (Claude Code-ban a 4.-et). A címet nem találod ki az oldal vagy a cég nevéből, és kitalált címet nem nyitsz meg, nem keresel böngészőben vagy webes keresővel: egy elírt név idegen oldalra vinne.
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
Cowork (Claude Desktop, a saját gépen): mérve 2026-12-03-án, Windows 11-en, ezzel a pluginnal, két bemutató oldallal (M5): telepítés a marketplace-ből, belépés a Studióba, oldalválasztás, egy lap mentése a piszkozatba, a cikk-kapu (egy nem jóváhagyott ügyfélnév megállította, egy tiltott fordulatra figyelmeztetett) és egy referencia jóváhagyása. Előtte, 2026-11-19-én a mechanizmus egy ideiglenes teszt-pluginnal (M1, M2). A kép és a Meta-kapu: még nem teszteltük / not tested yet. Részletek: a plugin forrás-tárában a docs/MEASURED.md lap. A telepített pluginban ez a lap nincs benne.
Cowork (felhő): még nem teszteltük / not tested yet.
Claude Code: mérve 2026-12-03-án, Windows 11-en (M6). A claude.ai-fiókkal belépve a fiók Studio-csatlakozói maguktól megjelentek, a skill megkérdezte, melyik oldal, és a választottat használta. Átjáróval (ANTHROPIC_BASE_URL), claude.ai-belépés nélkül a fiók csatlakozói nem töltődtek be; átjáróval, belépés után: még nem teszteltük / not tested yet. A claude mcp add útja: még nem teszteltük / not tested yet.
Windows 11: mérve, lásd fent. macOS: még nem teszteltük / not tested yet. Linux: még nem teszteltük / not tested yet.
Ennek a skillnek az első futása: több oldal mérve (Cowork és Claude Code), nincs oldal mérve (Claude Code, átjáróval). Régi plugin: még nem teszteltük / not tested yet.
-->

Amit nem mértünk, arról a plugin nem állít többet: a „még nem teszteltük" sor azt jelenti, hogy nem tudjuk.
