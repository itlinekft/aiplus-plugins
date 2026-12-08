# AI+ Studio

Plugin a Claude-hoz: egy AI+ Studio oldal szerkesztése a saját Claude-odban. Minden oldalhoz ugyanez az egy plugin tartozik.

## Magyarul

Az AI+ Studio plugin skilleket ad a Claude-nak az oldal szövegeihez, a cikkekhez, a hangnemhez, a képekhez és a közösségi posztokhoz. Nem tárol cégadatot: hogy melyik oldalon dolgozik, azt a bejelentkezett Studio-csatlakozók döntik el, a szabályokat és a listákat az oldal Studiója adja. A Claude csak a te kifejezett igened után tesz közzé valamit, vagy küld ki posztot.

Ha minden be van kötve, a Claude a „hogyan kezdjem?" kérdésre megnevezi az oldaladat, és onnan a szövegeidet szerkeszti.

### Mielőtt elkezded

- **Claude-csomag:** fizetős Claude-csomag (Pro, Max, Team vagy Enterprise).
- **Program:** Claude Desktop Windows 11-re vagy macOS-re (<https://claude.ai/download>), vagy Claude Code (a telepítését lásd lent). Linuxon a Claude Code-dal használható.
- **Az oldalad Studio-címe:** az „élő az oldalad" levélben áll, ilyen alakban: `https://<a Studio címe>/api/studio/mcp/`. Ha nincs meg, kérd az oldal üzemeltetőjétől.
- **Csak a képekhez és a Meta-kapuhoz:** Node.js 18 vagy újabb a gépeden (lásd a Telepítés első lépését). A szövegek, cikkek és lapok szerkesztéséhez nem kell.
- **Csak a képekhez:** egy saját Gemini API-kulcs a Google AI Studióból (<https://aistudio.google.com/apikey>), egy Google-fiókkal. A képgenerálást a Google a kulcs gazdájának számolja el, a Google saját feltételei szerint.
- **Csak a Meta-kapuhoz:** egy Meta üzleti portfólió (<https://business.facebook.com>), benne a cég Facebook-oldala, és ha kell, az Instagram-fiókja; jog arra, hogy ott alkalmazást és rendszerfelhasználót hozz létre (<https://developers.facebook.com>). A lépéseket a `meta-kapu-beallitas` skill vezeti végig.
- **Céges fiók:** a szervezet adminja engedélyezi a plugint, a marketplace-t és a csatlakozót.

### Mire készült, és mit mértünk

| Felület | Szöveg, cikk, lap | Kép és Meta-kapu | Mérve |
|---|---|---|---|
| Claude Desktop, a Cowork fül, a saját gépeden | erre készült; a lapok szövegét a Cowork böngésző-paneljén szerkeszti | erre készült, Node.js-szel | Windows 11-en mérve (2026-12-03): telepítés, belépés, oldalválasztás, lapszerkesztés, cikk-kapu. A kép és a Meta-kapu: nem mértük |
| Claude Desktop, a Chat fül | nem teszteltük: használd a Cowork fület | nem teszteltük | nem mértük |
| Claude Code | a cikkekre és arra, amit a Studio-csatlakozó eszközei írnak (például keret, menü, cégadatok, és ha a Studio listázza az eszközt, egy meglévő lap szövegmezői és SEO-mezői; ezt Claude Code-ban nem mértük); a lap felépítésének átalakításához a Cowork panelje kell, a Claude Code-ban nincs | erre készült, Node.js-szel | Windows 11-en mérve (2026-12-03): a fiók csatlakozói és az oldalválasztás. A kép és a Meta-kapu: nem mértük |
| Claude a böngészőben, Cowork a felhőben | nem tudjuk | nem: ezek a segédek a te gépeden futnak | nem mértük |

A „Mérve" oszlop azt mondja, amit a plugin forrás-tárában a `docs/MEASURED.md` lap és az `aiplus-studio-start` skill. macOS-en és Linuxon még nem mértük.

### Telepítés

A menük neve az angol nyelvű Claude Desktop 2026. decemberi felülete szerint áll itt; magyar felületen és egy későbbi változatban eltérhet.

#### Claude Desktopban

1. **Node.js, csak a képekhez és a Meta-kapuhoz.** Ha csak szöveget, cikket és lapot szerkesztesz, hagyd ki. Hogy megvan-e: egy terminálban írd be, hogy `node --version`; 18-as vagy nagyobb főverziót kell kiírnia, például `v22.11.0`. Ha nincs meg, telepítsd a <https://nodejs.org/> oldalról. A telepítője az egész gépre telepít, ezért céges gépen rendszergazdai jog kellhet hozzá. Utána indítsd újra a Claude Desktopot. Node.js nélkül a kép- és a Meta-eszközök nem jelennek meg, vagy a Claude azt írja, hogy a helyi szerver nem indult el; a szöveges munkát ez nem zavarja.
2. **A plugin.** Nyisd meg a Claude Desktopban a Plugins oldalt. A Microsoft Store-ból telepített Windows alkalmazásban ez a bal oldali sávban Customize › Plugins, és a telepített pluginokat a Yours fül mutatja, mert az oldal a Discover fülön nyílik. A többi buildben Settings › Plugins. Az Add gombot azon az oldalon keresd; ha nincs ott, próbáld a másik útvonalat. A Plugins oldalon nyomd meg az Add gombot, és válaszd az Add marketplace pontot (régebbi buildekben Add from a repository). A „Select a repository” mezőbe ezt írd: `itlinekft/aiplus-plugins`, és nyomd meg a Sync gombot.
3. **Az aiplus-studio kiválasztása.** A marketplace listájában több plugin is van: aiplus, aiplus-office, aiplus-kereso, aiplus-desktape és aiplus-studio. A Studióhoz ez kell:
   **aiplus-studio**
   Kattints rá, és nyomd meg az Add gombot. A többi a Studióhoz nem kell. Ha megjelenik a „This plugin includes local MCP servers" ablak, az a két helyi segédet nevezi meg (`aiplus-studio-images`, `aiplus-studio-meta`): Continue.
4. **Lépj ki teljesen a Claude Desktopból, és indítsd újra.** Windowson File › Exit. Ezt a bal felső sarokban a ≡ gomb menüje tartalmazza, vagy a menüsor, ha az ablak mutat ilyet. Macen Claude › Quit. ⚠ Az ablak bezárása ehhez nem elég: a plugin csak a teljes újraindítás után töltődik be.
5. **Az oldal Studio-csatlakozója.** Lehet, hogy már megvan a fiókodban: egy kolléga vagy a szervezet adminja felvehette, vagy te magad korábban. Egy Team-szervezet ugyanazt a címet nem engedi még egyszer felvenni: az első képernyő ezt írja: „Your organization already has a connector with this URL” (régebbi kiadásban „A connector with this URL already exists in your organization."). Ilyenkor a Connectors listában a meglévő csatlakozót használd, és a 6. lépéssel folytasd. Ha nincs meg: a Customize oldal Connectors fülén Add › Add custom connector. Két képernyő jön. Az elsőn a Server URL a levélben kapott `https://<a Studio címe>/api/studio/mcp/`, utána Continue. A másodikon a Name mezőbe a Studio nevét írd, például „Cégnév Studio": az előre kitöltött név a címből jön, ezért minden Studiónál ugyanaz, és két csatlakozót nem tudnál megkülönböztetni. A Sign-in method OAuth, az OAuth client pedig magától „Claude's OAuth client (CIMD)". Ezen ne változtass, Client ID-t nem kell megadni. Nyomd meg az Add gombot.
6. **Belépés.** Nyomd meg a Connect gombot. A böngészőben megnyílik a Studiód belépő lapja, ott lépj be a szerkesztői címeddel: jelszóval, belépési linkkel vagy a levélben kapott kóddal. Ha nem nyílik meg böngésző, nyisd meg kézzel a Studiód címét /studio/belepes/ végződéssel. A belépés után a Studio saját lapja kér engedélyt: nyomd meg az Engedélyezem gombot. Ezután a böngésző a „Connect and open desktop app" gombot mutatja. Nyomd meg, és visszakerülsz a Claude Desktopba. Ha több oldalad van, mindegyikhez külön csatlakozó tartozik. **Team vagy Enterprise szervezetben** az auto-connecttel a szerkesztők az első használatkor bejelentkezési lap nélkül csatlakoznak, ha az oldal Studiója már a v0.14.5-ös vagy későbbi kiadáson fut. Egy Studio-admin a Studio Szerkesztők részében, az Automatikus csatlakozás sorban bekapcsolja, és megadja a Claude-szervezet kibocsátó-címét. A szervezet Ownere egyszer, a claude.ai-ban, böngészőben állítja be, mert a gyors Connect gomb a Claude Desktopban nem jelenik meg: szervezeti beállítások › Connectors › az oldal csatlakozója › Configuration › Auto-connect › Set up. Ha az Owner egyben Studio-admin is, a csatlakozó nevét viselő Connect gomb és a Studio engedélyező lapján az „Engedélyezem” a Studio oldalát is bekapcsolja, a kapcsolatteszt magától lefut, és az előző lépés elmarad. Különben a „Set up manually” út: a „Claude-issued” kiválasztása, Test connection. Végül Continue és Enable. Pro fiókban mindenki maga adja hozzá a csatlakozót a címmel. Mért (2026-12-03, a gyors gombot a v0.14.6-on): a gyors beállítás a claude.ai-ban végig, a kézi út sikeres kapcsolatteszttel, és az első használat egy aktív szerkesztővel: a csatlakozó bejelentkezési lap nélkül kapcsolódott. Nem mért: aki nem szerkesztő a Studióban.
7. Nyiss egy új feladatot a **Cowork** fülön, és kérdezd meg: „Melyik Studióhoz kapcsolódsz, és friss-e a pluginom?" Az első kérdéseknél a Claude engedélyt kér, akár többször egymás után, a kártyán ez áll: „Claude wants to use …". Az olvasó eszközöknél nyugodtan választhatod az Always allow gombot. Egyszerre is beállíthatod: a Studio csatlakozójának oldalán (Customize › Connectors) a Tool permissions panelben a Read-only tools csoportot állítsd Always allow-ra. A panel az eszközöket a címükön sorolja fel, nem a nevükön. Az írás így is két lépésben megy: a Claude előbb megmutatja a tervet, és csak a kifejezett igened után ír. Ha a Studio panelje megnyílik a Cowork böngésző-paneljén, és ott szerkeszted a lapot, egyszer a Studio saját belépése még kell; a Chat fület nem teszteltük. Ha más AI+ plugin is telepítve van, a Claude előbb megkérdezi, melyikkel kezdjen: válaszd az AI+ Studiót. Utána kérdezd meg: „hogyan kezdjem?". Az `aiplus-studio-start` skill megkeresi a bekötött oldalaidat, és megkérdezi, melyikkel dolgozzatok.

#### Claude Code-ban

1. **Ha még nincs Claude Code:** a hivatalos telepítő, Node.js nélkül. macOS-en és Linuxon: `curl -fsSL https://claude.ai/install.sh | bash`. Windowson, PowerShellben: `irm https://claude.ai/install.ps1 | iex`; ehhez Windowson nem kell rendszergazdai jog. Leírás: <https://code.claude.com/docs/en/setup>. Windowson a `claude` parancs a `%USERPROFILE%\.local\bin` mappába kerül. Ha a PowerShell azt írja, hogy a `claude` nem ismert parancs, ez a mappa nincs a felhasználói PATH-on: vedd fel rá, és nyiss új ablakot.
2. **A plugin,** egy paranccsal: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. A `--marketplace` kapcsolót a 2.1.332-es és a 2.1.335-ös Claude Code ismeri; hogy melyik változat óta, nem tudjuk. Ha a te változatod nem ismeri, frissítsd (`claude update`), vagy két lépésben: `claude plugin marketplace add itlinekft/aiplus-plugins`, aztán `claude plugin install aiplus-studio@aiplus-plugins`.
3. **Az oldal Studio-csatlakozója.** Ha a claude.ai-fiókodon már van Studio-csatlakozó (például Claude Desktopban felvetted, lásd fent az 5. lépést), és a Claude Code ezzel a fiókkal van belépve (`/login`, „Claude account with subscription"), a fiók Studio-csatlakozói maguktól megjelennek a `/mcp` listán, a „claude.ai" részben: nem kell hozzáadni őket. Ezt 2026-12-03-án mértük, Windows 11-en, a 2.1.335-ös Claude Code-dal. Ha a fiókodon még nincs ilyen csatlakozó, vagy a `/mcp` nem mutatja, add hozzá oldalanként: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 cegnev-studio https://<a Studio címe>/api/studio/mcp/`. Ezt az utat még nem mértük. Egy átjáróval (`ANTHROPIC_BASE_URL`) futó, a claude.ai-fiókkal soha be nem lépett Claude Code-ban a fiók csatlakozói nem töltődtek be (mérve); hogy átjáróval, de belépés után betöltődnek-e, nem mértük.
4. **Belépés, ha a 3. lépésben magad adtad hozzá:** a Claude Code-ban írd be: `/mcp`, válaszd ki a csatlakozót, majd Authenticate. A böngészőben ugyanúgy, mint fent, Claude Desktopban a 6. lépésben.
5. **Node.js, csak a képekhez és a Meta-kapuhoz:** ugyanúgy, mint fent, Claude Desktopban az 1. lépésben; utána indítsd újra a Claude Code-ot.
6. Indítsd el a Claude Code-ot egy mappában (`claude`), és kérdezd meg: „hogyan kezdjem?". A cikkeket és a csatlakozó eszközeivel írt részeket itt is szerkesztheted, egy meglévő lap szövegét is, ha a Studio listázza az eszközt (ezt Claude Code-ban még nem teszteltük). A lap felépítésének átalakításához a Cowork panelje kell.

#### Több gép egy cégnél

Team vagy Enterprise csomagnál a cég rendszergazdája a Claude Code-ot központilag is beállíthatja, a managed settingsben: az `extraKnownMarketplaces` felveszi az `itlinekft/aiplus-plugins` marketplace-t, az `enabledPlugins` bekapcsolja az `aiplus-studio@aiplus-plugins` plugint minden gépen (<https://code.claude.com/docs/en/plugins/org>). Ez a Claude Code beállítása; ezt nem mértük. Az Owner auto-connectjét (Claude Desktopban a 6. lépés) Claude Code-ban nem mértük: ott a Studio-csatlakozót és a belépést mindenki maga adja hozzá, oldalanként, a fenti lépések szerint.

Mérve eddig: 2026-11-19-én a telepítés módja és a több csatlakozó közti választás, egy ideiglenes teszt-pluginnal. 2026-12-03-án maga ez a plugin, Windows 11-en: Claude Desktopban, Coworkben a marketplace-ből telepítés, a belépés, az oldalválasztás, egy lap mentése a piszkozatba, a cikk-kapu és egy referencia jóváhagyása; Claude Code-ban a fiók csatlakozói és az oldalválasztás. Nem mértük: macOS, Linux, a kép, a Meta-kapu, a böngészős Claude és a felhős Cowork.

Frissítés: nyisd meg a plugin oldalát. A Microsoft Store-ból telepített Windows alkalmazásban ez a bal oldali sávban Customize › Plugins › Yours, a többi buildben Settings › Plugins › Your plugins. Kattints az AI+ Studio pluginra, és nyomd meg az Update gombot. Ha az Update szürke, nyisd meg mellette a „…” menüt, nyomd meg a Check for updates pontot, és várj nagyjából tíz másodpercet: a gomb magától aktív lesz. Ugyanez a menü akkor is megnézi, van-e újabb verzió, ha az Update aktív; ha nincs, ezt írja: „No changes since the last release.” A válasz is tíz másodperc körül késik, és csak néhány másodpercig látszik. Utána lépj ki a Claude Desktopból teljesen (Windowson a bal felső ≡ gomb menüjében File › Exit, az ablak bezárása és a Ctrl+Q nem elég; macOS-en Claude › Quit), és indítsd újra: a két helyi segéd csak ezután tölti be az új verziót. Az újraindítás után a telepített verziót a plugin oldalán a Contents fülön, a többi buildben a Files fülön, a `.claude-plugin/plugin.json` fájl mutatja; kilépés előtt ez még a régi verziót mutatja, és a plugin leírása is a régit mutathatja egy ideig. Egy új beszélgetésben kérdezd meg: „Melyik Studióhoz kapcsolódsz, és friss-e a pluginom?” A Claude a `plugin_verzio` válaszából mondja meg, melyik verzió fut. Ezt nézd, ne a plugin leírását. A bal oldali sáv alján megjelenő „Update available” a Claude Desktop saját frissítése. Claude Code-ban `claude plugin update aiplus-studio`.

### Az első kép és az első Meta-beállítás

A kulcsot, a tokent és az oldal jóváhagyását a segéd egy terminálablakban kéri a gépeden, nem a chatben: Windowson egy parancssor-ablakban, macOS-en a Terminalban, Linuxon az alapértelmezett terminálban (`x-terminal-emulator`). macOS-en az első alkalommal a rendszer megkérdezi, hogy a Claude vezérelheti-e a Terminalt: ezt engedélyezd, különben az ablak nem nyílik meg. Ha az ablak nem nyílik meg, a Claude kiírja a parancsot, és azt egy terminálban te futtatod.

A képes segéd a kulcsot ebben a sorrendben keresi: a `GEMINI_API_KEY` környezeti változó, ha be van állítva; a saját, védett tára; és ha egyikben sincs, egy korábbi, oldalanként telepített Studio-plugin kulcsfájlja, hogy az átállás után se kelljen újra beírni: a `NANOBANANA_KULCS_FAJL` változóban megadott fájl, és a `~/.claude` mappa `*-gemini.key` fájljai. Ha a régi fájlokban egyetlen kulcs van, azt használja; ha több különböző, egyiket sem, és a szerkesztő egy ablakban választ. A `studio_get_image_status` válasza megmondja, honnan jött a kulcs, az értékét soha. A segéd `migrate` művelete a te igened után a régi fájlból a védett tárba írja a kulcsot, és ha a tárból visszaolvasva ugyanazt kapja, a régi kulcsfájlt törli. Ha a tár nem fogadja el, a régi fájl megmarad.

### Mit küld és mit tölt le

- **A Studio-csatlakozó** az oldal saját Studio-címére megy, a te bejelentkezéseddel. A tőlünk bérelt (hosted) oldalak címe `*.itlinestudio.com` vagy `*.studio.itline.hu`. Saját üzemeltetésű Studiónál a te Studiód címe: ezt a gépeden egy ablakban hagyod jóvá, és ezt a címet a plugin előre nem ismerheti.
- **Képgenerálás:** a Google Gemini API (`generativelanguage.googleapis.com`), a kép leírásával és a saját kulcsoddal, csak kép-kérésre. A kész kép a gépedre kerül, és csak a jóváhagyott oldal Studiójába töltődik fel.
- **Meta-kapu:** a Meta Graph API (`graph.facebook.com`) a saját tokeneddel, csak jóváhagyott posztra. A poszt képeit csak a jóváhagyott Studio címéről tölti le.
- **A skillek Google-címei:** a `kereshetoseg` skill a Google keresési javaslatait (`suggestqueries.google.com`, a keresett kifejezéssel) és a PageSpeed mérést (`www.googleapis.com`, a lap címével) kéri le. A `tervezesi-brief` mintái megnyitáskor a Google betűtípusait töltik be (`fonts.googleapis.com`, `fonts.gstatic.com`).
- **Példaoldalak (`tervezesi-brief`):** ha egy másik weboldal címét mutatod példának, Claude azt és legfeljebb két belső lapját nyitja meg a beépített böngészőben, és csak megnézi: nem lép be, űrlapot nem tölt ki, és a címhez nem fűz saját adatot. A megnyitott oldal ugyanúgy látja a látogatást, mint bármelyik böngészőét.
- **Hírlevél (`hirlevel`):** a plugin saját kódja nem küld semmit a szolgáltatónak. A Studio az oldal kulcsával adja át a Brevónak a feliratkozó címét, nevét, nyelvét és hozzájárulásait. Ha hozzáadtad a Brevo connectorát, Claude azzal írja a Brevóba a hírlevél piszkozatát, az oldal cikkeinek, egy esemény-csomagnak vagy egy felvétel átiratának szövegéből (kérésre havonta is, egy heti ütemezett feladattal, amit még nem mértünk), és megpróbálja vele létrehozni a listát, a megerősítő levél sablonját és a kapcsolati mezőket (ezt még nem mértük, és ha nem megy, megmondja, mit hozz létre te a Brevóban), és kérésre kiolvassa belőle egy kiküldött kampány számait (kiküldés, megnyitás, kattintás, leiratkozás), amit szintén nem mértünk még. Kiküldeni te küldöd ki.
- **A gépeden:** a segédek terminálablakot nyitnak (Windows: `cmd.exe`, macOS: a Terminal az `osascript` paranccsal, Linux: `x-terminal-emulator`). Ha a tárolót kézzel kulcstartóra állítod, a rendszer kulcstartó-eszközét hívják (macOS: `security`, Linux: `secret-tool`, Windows: PowerShell).
- A kulcsod és a Meta-tokened a gépeden marad, egy mappában, amit csak a te felhasználód olvashat. Képet és posztot csak olyan oldalra küld, amelyet a gépeden egy ablakban jóváhagytál.
- Az ablak addig véd, amíg a Claude nem ír a segédek mappájába, és nem vezérel terminált. Coworkben ne ossz meg olyan mappát, amelyben ezek benne vannak: az `aiplus-studio-images` és az `aiplus-studio-meta` mappa Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt van. Claude Code-ban ne engedélyezz olyan parancsot, amely ezekbe a mappákba ír, vagy a beállító ablakot futtatja.
- **Átállás egy korábbi, oldalanként telepített pluginról:** a két segéd `migrate` művelete a te igened után a saját tárába teszi a régi kulcsot és a régi Meta-tokent, és a sikeres visszaolvasás után a régi fájlt törli: a képes segéd a `~/.claude` mappa `*-gemini.key` fájlját (és a `NANOBANANA_KULCS_FAJL` változó fájlját), a Meta-segéd a régi Meta-kapu `token.json` fájlját a `meta-kapu` mappában (Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt). A régi küldési napló (`kuldesek.json`) ott marad.
- A segédek futás közben nem töltenek le kódot, és telemetriát nem küldenek.

### Ha valami nem megy

- **„Nincs bekötött Studio":** a csatlakozó hiányzik, ki van kapcsolva ehhez a beszélgetéshez, vagy nem vagy belépve. Nézd meg a beszélgetés „+” menüjében a „Connectors” alatt, aztán a Customize › Connectors alatt (a „Blocked” állapotot állítsd „Needs approval”-ra), és lépj be újra.
- **Hiányoznak a kép- vagy a Meta-eszközök:** nincs Node.js, vagy a telepítése után nem indult újra a Claude Desktop. Claude Code-ban a `/mcp` mutatja a helyi szerverek állapotát, a `claude doctor` pedig a telepítését.
- **Nem nyílt meg az ablak:** a Claude kiírja a parancsot, nyiss egy terminált, és futtasd.
- **„This marketplace is already added.":** a marketplace már fent van, például egy másik AI+ modul felvette. A Plugins oldalon a marketplace „Check for updates” gombjával frissítsd a listát, aztán válaszd ki belőle az **aiplus-studio** plugint, és nyomd meg az Add gombot. Hogy ez a gomb a mai Plugins oldalon pontosan hol van, még nem mértük.
- **„A connector with this URL already exists in your organization.":** a csatlakozó már megvan a szervezetedben. Keresd meg a Customize › Connectors listán, és nyomd meg a Connect gombot.
- **Windowson a `claude` nem ismert parancs:** a `%USERPROFILE%\.local\bin` mappa nincs a PATH-on. Vedd fel, és nyiss új ablakot.
- **Claude Code-ban a `/mcp` nem mutat Studio-csatlakozót:** a `claude auth status` megmutatja, be vagy-e lépve a claude.ai-fiókoddal. Ha nem, `/login`. Ha be vagy lépve, de a fiókodon nincs Studio-csatlakozó, vagy a Claude Code átjárón át éri el a modellt (`ANTHROPIC_BASE_URL`), add hozzá a csatlakozót a `claude mcp add` paranccsal (Telepítés, Claude Code, 3. lépés).
- **„Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi.":** frissítsd a plugint a fenti Frissítés bekezdés szerint (az AI+ Studio plugin oldalán Update, teljes kilépés a Claude Desktopból, új beszélgetés). Ha ezután is ezt írja, az oldal üzemeltetője állítja át a Studiót.
- **Nem adható hozzá a marketplace:** céges fiókban az admin engedélyezi. Nézd meg, hogy pontosan `itlinekft/aiplus-plugins` áll-e.

### Visszavonás

- **A plugin:** a Claude Desktop bal oldali sávjában a Plugins oldalon nyisd meg a plugint, és távolítsd el (Remove). Claude Code-ban: `claude plugin uninstall aiplus-studio`. A Studio-csatlakozók a fiókodban maradnak, azokat a Customize › Connectors alatt veszed le.
- **Egy oldal Meta-tokenje ezen a gépen:** kérd a Claude-ot, hogy vegye le az oldalt a Meta-kapuról (`studio_remove_meta_site`), és az ablakban erősítsd meg. A token a Meta oldalán ettől még érvényes, és nem jár le: a Meta üzleti beállításaiban vond vissza.
- **A Gemini-kulcs:** a Google AI Studióban vond vissza.
- **Minden, amit a segédek a gépeden tárolnak** (a kulcs, a tokenek, a jóváhagyott oldalak): töröld az `aiplus-studio-images` és az `aiplus-studio-meta` mappát (Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt). Ha kulcstartót állítottál be, ott az `aiplus-studio` bejegyzéseket is töröld.
- **A régi kulcsfájl:** ha egy korábbi Studio-pluginból maradt, és már nem kell, töröld a `~/.claude` mappa `*-gemini.key` fájlját, és ha beállítottad, a `NANOBANANA_KULCS_FAJL` változót.
- **A régi Meta-kapu mappája:** ha egy korábbi Studio-pluginból maradt, és már nem kell, töröld a `meta-kapu` mappát (Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt). A `migrate` után a token már nincs benne, csak a régi küldési napló.
- **A generált képek:** a Képek mappádban az `aiplus-studio` mappa.
- **A Terminal vezérlése macOS-en:** System Settings › Privacy & Security › Automation, a Claude alatt kapcsold ki a Terminalt.
- **A Node.js:** ha csak ehhez telepítetted, és más program nem használja, eltávolíthatod. Windowson: Gépház › Alkalmazások › Telepített alkalmazások, Node.js, Eltávolítás. macOS-en úgy, ahogy telepítetted (Homebrew-val `brew uninstall node`; a nodejs.org telepítőjénél a nodejs.org leírása szerint).

### Példák

- „Írj egy cikket az új szolgáltatásunkról, és mutasd meg a kész-jelentést."
- „Nézd át a nyitólap szövegét, és javítsd a hangnemet."
- „A nyitólap bevezető szövegének végére írd be ezt a mondatot: »Hétköznap reggel 8 és délután 4 között telefonon is elérsz minket.«, és mentsd a piszkozatba."

### Licenc

Apache-2.0, ITLine Kft. Biztonsági hibát ne nyilvános hibajegyben jelezz, hanem a security@itline.hu címen. A bejelentést 5 munkanapon belül visszaigazoljuk.

## In English

The AI+ Studio plugin gives Claude skills for the text of a site, articles, tone, images and social posts, for a site that runs on the AI+ Studio. It holds no company data: the signed-in Studio connectors decide which site you work on, and each Studio supplies its own rules and lists. Claude publishes, or sends a post, only after your explicit yes.

When everything is connected, Claude answers "how do I start?" by naming your site, and edits your text from there.

### Before you start

- **Claude plan:** a paid Claude plan (Pro, Max, Team or Enterprise).
- **App:** Claude Desktop on Windows 11 or macOS (<https://claude.ai/download>), or Claude Code (see its install below). On Linux, use Claude Code.
- **Your site's Studio address:** it is in the "your website is live" email, in this form: `https://<Studio host>/api/studio/mcp/`. If you do not have it, ask the site's operator.
- **Only for images and the Meta door:** Node.js 18 or later on your computer (see the first install step). Editing text, articles and pages does not need it.
- **Only for images:** a Gemini API key of your own from Google AI Studio (<https://aistudio.google.com/apikey>), with a Google account. Google bills image generation to the key's owner, under Google's own terms.
- **Only for the Meta door:** a Meta business portfolio (<https://business.facebook.com>) holding the company's Facebook Page (and its Instagram account, if needed). You also need the right to create an app and a system user there (<https://developers.facebook.com>). The `meta-kapu-beallitas` skill walks you through it.
- **Company account:** the organisation admin allows the plugin, the marketplace and the connector.

### What it is designed for, and what we measured

| Surface | Text, articles, pages | Images and the Meta door | Measured |
|---|---|---|---|
| Claude Desktop, the Cowork tab, on your own computer | designed for it; page text is edited in Cowork's browser pane | designed for it, with Node.js | measured on Windows 11 (2026-12-03): install, sign-in, choosing the site, a page edit, the article gate. Images and the Meta door: not measured |
| Claude Desktop, the Chat tab | not tested: use the Cowork tab | not tested | not measured |
| Claude Code | designed for articles and for what the Studio connector's tools write (the frame, the menu, company details, for example, and, if the Studio lists the tool, an existing page's text and SEO fields; not measured in Claude Code); changing a page's structure needs the Cowork pane, which Claude Code does not have | designed for it, with Node.js | measured on Windows 11 (2026-12-03): the account's connectors and choosing the site. Images and the Meta door: not measured |
| Claude in the browser, Cowork in the cloud | not known | no: these helpers run on your computer | not measured |

The "Measured" column says what `docs/MEASURED.md` in the plugin's source repository and the `aiplus-studio-start` skill say. macOS and Linux are not measured yet.

### Install

The menu names below are those of the English Claude Desktop as of December 2026; a Hungarian interface or a later version may differ.

#### In Claude Desktop

1. **Node.js, only for images and the Meta door.** If you only edit text, articles and pages, skip it. To check it: in a terminal, type `node --version`; it should print major version 18 or later, for example `v22.11.0`. If it is missing, install it from <https://nodejs.org/>. Its installer installs for the whole machine, so on a company computer it may need administrator rights. Then restart Claude Desktop. Without Node.js the image and Meta tools do not appear, or Claude says the local server did not start; text work is not affected.
2. **The plugin.** Open the Plugins page in Claude Desktop. In the Windows app installed from the Microsoft Store that is Customize › Plugins in the left sidebar, and the installed plugins are on the Yours tab, because the page opens on Discover. In the other builds it is Settings › Plugins. Look for the Add button on that page; if it is not there, try the other route. On the Plugins page press Add and choose Add marketplace (older builds call it Add from a repository). In the "Select a repository" box enter `itlinekft/aiplus-plugins` and press Sync.
3. **Pick aiplus-studio.** The marketplace lists several plugins: aiplus, aiplus-office, aiplus-kereso, aiplus-desktape and aiplus-studio. The Studio needs this one:
   **aiplus-studio**
   Click it and press Add. The others are not needed for the Studio. If the "This plugin includes local MCP servers" dialog appears, it names the two local helpers (`aiplus-studio-images`, `aiplus-studio-meta`): Continue.
4. **Quit Claude Desktop completely and start it again.** On Windows File › Exit. It is in the menu of the ≡ button at the top-left, or in the menu bar if the window shows one. On a Mac Claude › Quit. ⚠ Closing the window is not enough: the plugin loads only after a full restart.
5. **Your site's Studio connector.** It may already be on your account: a colleague or the organisation admin may have added it, or you did earlier. A Team organisation does not accept the same address twice: the first screen says "Your organization already has a connector with this URL" (older releases: "A connector with this URL already exists in your organization."). Then use the existing connector from the Connectors list and go on with step 6. If it is not there: on the Connectors tab of the Customize page, Add › Add custom connector. Two screens follow. On the first the Server URL is the `https://<Studio host>/api/studio/mcp/` from the email, then Continue. On the second type the Studio name into Name, for example "Company Studio": the prefilled name comes from the address, so it is the same for every Studio and you could not tell two connectors apart. The Sign-in method is OAuth, and the OAuth client is "Claude's OAuth client (CIMD)" by default. Leave it as it is; no Client ID is needed. Press Add.
6. **Sign in.** Press Connect. Your Studio sign-in page opens in the browser: sign in with your editor address, by password, sign-in link or the code from the mail. If no browser opens, open your Studio address ending in /studio/belepes/ by hand. After the sign-in the Studio's own page asks for permission: press its Engedélyezem button ("I allow it"). Then the browser shows "Connect and open desktop app". Press it, and you are back in Claude Desktop. With several sites, each has a connector of its own. **In a Team or Enterprise organisation** auto-connect connects the editors on first use, with no sign-in page, once the site's Studio runs release v0.14.5 or later. A Studio admin turns it on in the Studio's Szerkesztők (editors) section, in the Automatikus csatlakozás (auto-connect) row, and enters the Claude organisation's issuer address. The organisation's Owner sets it up once, in claude.ai in a browser, because the express Connect button does not show in Claude Desktop: organisation settings › Connectors › the site's connector › Configuration › Auto-connect › Set up. If the Owner is also a Studio admin, the Connect button named after the connector and "Engedélyezem" (allow) on the Studio's consent page turn the Studio side on too, the connection test runs by itself, and the step before is not needed. Otherwise the "Set up manually" path: choose "Claude-issued", then Test connection. Finally Continue and Enable. On a Pro account each person adds the connector with the address. Measured (2026-12-03, the express button on v0.14.6): the express setup in claude.ai end to end, the manual path with a passing connection test, and the first use by an active editor: the connector connected with no sign-in page. Not measured: a person who is not an editor in the Studio.
7. Open a new task in the **Cowork** tab and ask: "Which Studio are you connected to, and is my plugin up to date?" On the first questions Claude asks for permission, sometimes several times in a row; the card says "Claude wants to use …". For the reading tools, Always allow is safe. You can also set it at once: on the Studio connector's page (Customize › Connectors), in the Tool permissions panel, set the Read-only tools group to Always allow. The panel lists the tools by their titles, not by their names. Writing still takes two steps: Claude shows the plan first and writes only after your explicit yes. When you open and edit a page in the Studio pane, in Cowork's browser pane, it still asks once for the Studio's own sign-in; the Chat tab is not tested. If other AI+ plugins are installed, Claude first asks which one to start: choose AI+ Studio. Then ask "how do I start?". The `aiplus-studio-start` skill finds your connected sites and asks which one to work on.

#### In Claude Code

1. **If you do not have Claude Code yet:** the official installer, no Node.js needed. On macOS and Linux: `curl -fsSL https://claude.ai/install.sh | bash`. On Windows, in PowerShell: `irm https://claude.ai/install.ps1 | iex`; on Windows it does not need administrator rights. Guide: <https://code.claude.com/docs/en/setup>. On Windows the `claude` command goes into `%USERPROFILE%\.local\bin`. If PowerShell says `claude` is not recognized, that folder is not on your user PATH: add it and open a new window.
2. **The plugin,** in one command: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. Claude Code 2.1.332 and 2.1.335 know the `--marketplace` option; since which version, we do not know. If yours does not, update it (`claude update`), or use two steps: `claude plugin marketplace add itlinekft/aiplus-plugins`, then `claude plugin install aiplus-studio@aiplus-plugins`.
3. **Your site's Studio connector.** If your claude.ai account already has a Studio connector (you added it in Claude Desktop, for example, see step 5 above) and Claude Code is signed in with that account (`/login`, "Claude account with subscription"), the account's Studio connectors appear in the `/mcp` list by themselves, under "claude.ai": you do not add them. Measured on 2026-12-03, on Windows 11, with Claude Code 2.1.335. If your account has no such connector yet, or `/mcp` does not show it, add one per site: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 company-studio https://<Studio host>/api/studio/mcp/`. That route is not measured yet. In a Claude Code that ran through a gateway (`ANTHROPIC_BASE_URL`) and had never signed in to claude.ai, the account's connectors did not load (measured); whether they load through a gateway after a sign-in is not measured.
4. **Sign in, if you added it yourself in step 3:** type `/mcp` in Claude Code, pick the connector, then Authenticate. In the browser, as in step 6 of Claude Desktop above.
5. **Node.js, only for images and the Meta door:** as in step 1 of Claude Desktop above; then restart Claude Code.
6. Start Claude Code in a folder (`claude`) and ask: "how do I start?". Articles and what the connector's tools write can be edited here too, an existing page's text included if the Studio lists the tool (not tested yet in Claude Code). Changing a page's structure needs the Cowork pane.

#### Many machines in one company

On a Team or Enterprise plan the company admin can set up Claude Code centrally, in managed settings: `extraKnownMarketplaces` adds the `itlinekft/aiplus-plugins` marketplace and `enabledPlugins` turns on `aiplus-studio@aiplus-plugins` on every machine (<https://code.claude.com/docs/en/plugins/org>). This is a Claude Code setting; we have not measured it. We have not measured the Owner's auto-connect (step 6 of the Claude Desktop list) in Claude Code: there each person still adds the Studio connector and signs in, one per site, as above.

Measured so far: on 2026-11-19 the install mechanism and choosing between several connectors, with a temporary test plugin. On 2026-12-03 this plugin itself, on Windows 11: in Claude Desktop, in Cowork, the marketplace install, the sign-in, choosing the site, saving a page to the draft, the article gate and approving a reference; in Claude Code the account's connectors and choosing the site. Not measured: macOS, Linux, images, the Meta door, Claude in the browser and Cowork in the cloud.

Update: open the plugin's page. In the Windows app installed from the Microsoft Store that is Customize › Plugins › Yours in the left sidebar, in the other builds Settings › Plugins › Your plugins. Click the AI+ Studio plugin and press Update. If Update is grey, open the “…” menu beside it, press Check for updates and wait about ten seconds: the button turns active by itself. The same menu checks for a newer version even when Update is active; when there is none it says "No changes since the last release." That answer also arrives about ten seconds late and shows for only a few seconds. Then quit Claude Desktop completely (on Windows File › Exit in the menu of the ≡ button at the top-left; closing the window or Ctrl+Q does not quit it; on macOS Claude › Quit) and start it again: the two local helpers load the new version only then. After the restart the installed version is in `.claude-plugin/plugin.json` on the plugin page's Contents tab, in the other builds the Files tab; before the quit it still shows the old version, and the plugin's description may show the old one for a while too. In a new conversation ask: "Which Studio are you connected to, and is my plugin up to date?" Claude reads the running version from `plugin_verzio`'s answer. Trust that, not the plugin's description. The "Update available" at the bottom of the left sidebar is Claude Desktop's own update. In Claude Code, `claude plugin update aiplus-studio`.

### The first image and the first Meta setup

The helper asks for the key, the token and the site's confirmation in a terminal window on your machine, never in the chat: a command prompt window on Windows, Terminal on macOS, the default terminal on Linux (`x-terminal-emulator`). On macOS the system asks the first time whether Claude may control Terminal: allow it, or the window does not open. If the window does not open, Claude prints the command for you to run in a terminal.

The image helper looks for the key in this order: the `GEMINI_API_KEY` environment variable, if it is set; its own protected store; and if neither has one, the key file of an earlier per-site Studio plugin, so that a person moving over need not enter it again: the file named in the `NANOBANANA_KULCS_FAJL` variable, and the `*-gemini.key` files in the `~/.claude` folder. If the old files hold exactly one key, it uses that one. If they hold several different keys, it uses none: the editor chooses in a window. The `studio_get_image_status` answer says where the key came from, never its value. After your yes, the helper's `migrate` action writes the key from the old file into the protected store, and once the store reads it back unchanged, it deletes the old key file. If the store refuses, the old file stays.

### What it sends and fetches

- **The Studio connector** talks to your site's own Studio address, with your sign-in. Hosted sites are under `*.itlinestudio.com` or `*.studio.itline.hu`. A self-hosted Studio has your own address: you confirm it in a window on your machine, and the plugin cannot know it in advance.
- **Image generation:** the Google Gemini API (`generativelanguage.googleapis.com`), with the image description and your own key, only when you ask for an image. The image is saved on your machine, and uploaded only to the confirmed site's Studio.
- **The Meta door:** the Meta Graph API (`graph.facebook.com`) with your own token, only for an approved post. It fetches the post's images only from the confirmed Studio's address.
- **Google addresses the skills use:** the `kereshetoseg` skill fetches Google's search suggestions (`suggestqueries.google.com`, with the search phrase) and a PageSpeed measurement (`www.googleapis.com`, with the page address). The `tervezesi-brief` samples load Google's fonts when opened (`fonts.googleapis.com`, `fonts.gstatic.com`).
- **Example sites (`tervezesi-brief`):** when you show another website’s address as an example, Claude opens it and up to two of its inner pages in the built-in browser, only to look: it does not sign in, fill in a form or add data of its own to the address. The site sees that visit like any browser’s.
- **Newsletter (`hirlevel`):** the plugin's own code sends nothing to the provider. The site's Studio hands each subscriber's address, name, language and consents to Brevo with the site's key. If you added the Brevo connector, Claude uses it to write the newsletter draft, made from the site's article text, an event package or a recording's transcript (on request also monthly, through a weekly scheduled task, not measured yet), into Brevo, tries to create the list, the confirmation mail template and the contact fields with it (not measured yet; if it cannot, Claude tells you what to create in Brevo yourself), and on request reads a sent campaign's numbers (sent, opens, clicks, unsubscribes) back from it, also not measured yet. You send it.
- **On your machine:** the helpers open a terminal window (Windows: `cmd.exe`, macOS: Terminal through `osascript`, Linux: `x-terminal-emulator`). If you switch the store to the keyring by hand, they call the system keychain tool (macOS: `security`, Linux: `secret-tool`, Windows: PowerShell).
- Your key and your Meta token stay on your machine, in a folder only your user can read. Images and posts go only to a site you confirmed in a window on your machine.
- The window protects only while Claude can neither write the helpers' folders nor drive a terminal. In Cowork, do not share a folder that contains them: `aiplus-studio-images` and `aiplus-studio-meta` sit under `%LOCALAPPDATA%` on Windows and under `~/.config` on macOS and Linux. In Claude Code, do not allow a command that writes into those folders or runs the setup window.
- **Moving over from an earlier per-site plugin:** after your yes, the two helpers' `migrate` actions put the old key and the old Meta token into their own store, and once it reads back, delete the old file: the image helper the `*-gemini.key` file in the `~/.claude` folder (and the file named in `NANOBANANA_KULCS_FAJL`), the Meta helper the old Meta door's `token.json` in the `meta-kapu` folder (under `%LOCALAPPDATA%` on Windows, `~/.config` on macOS and Linux). The old send log (`kuldesek.json`) stays there.
- The helpers download no code at run time and send no telemetry.

### Something is wrong

- **"No Studio connected":** the connector is missing or not signed in. Check Customize › Connectors and sign in again.
- **The image or Meta tools are missing:** Node.js is not installed, or Claude Desktop was not restarted after installing it. In Claude Code, `/mcp` shows the local servers' state and `claude doctor` checks the install.
- **The window did not open:** Claude prints the command; open a terminal and run it.
- **"This marketplace is already added.":** the marketplace is there already, another AI+ module may have added it. On the Plugins page refresh its list with the marketplace's "Check for updates", then pick **aiplus-studio** from it and press Add. Where that button sits on today's Plugins page is not measured yet.
- **"A connector with this URL already exists in your organization.":** the connector already exists in your organisation. Find it in the Customize › Connectors list and press Connect.
- **On Windows, `claude` is not recognized:** `%USERPROFILE%\.local\bin` is not on your PATH. Add it and open a new window.
- **In Claude Code, `/mcp` shows no Studio connector:** `claude auth status` shows whether you are signed in with your claude.ai account. If not, `/login`. If you are signed in but your account has no Studio connector, or Claude Code reaches the model through a gateway (`ANTHROPIC_BASE_URL`), add the connector with `claude mcp add` (Install, Claude Code, step 3).
- **"Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi."** (this Studio is not set up for the shared plugin yet, or your plugin is old): update the plugin as the Update paragraph above says (Update on the AI+ Studio plugin page, a full quit of Claude Desktop, a new conversation). If it still says so, the site's operator switches the Studio over.
- **The marketplace cannot be added:** on a company account the admin allows it. Check that it reads exactly `itlinekft/aiplus-plugins`.

### Undo

- **The plugin:** in the left sidebar of Claude Desktop open the Plugins page, open the plugin and remove it (Remove). In Claude Code: `claude plugin uninstall aiplus-studio`. The Studio connectors stay on your account; remove them under Customize › Connectors.
- **One site's Meta token on this machine:** ask Claude to remove the site from the Meta door (`studio_remove_meta_site`) and confirm in the window. The token is still valid at Meta and does not expire: revoke it in Meta's business settings.
- **The Gemini key:** revoke it in Google AI Studio.
- **Everything the helpers store on your machine** (the key, the tokens, the confirmed sites): delete the `aiplus-studio-images` and `aiplus-studio-meta` folders (under `%LOCALAPPDATA%` on Windows, `~/.config` on macOS and Linux). If you set up the keyring, delete its `aiplus-studio` entries too.
- **The old key file:** if one is left from an earlier Studio plugin and you no longer need it, delete the `*-gemini.key` file in the `~/.claude` folder, and the `NANOBANANA_KULCS_FAJL` variable if you set it.
- **The old Meta door's folder:** if one is left from an earlier Studio plugin and you no longer need it, delete the `meta-kapu` folder (under `%LOCALAPPDATA%` on Windows, `~/.config` on macOS and Linux). After `migrate` it holds no token, only the old send log.
- **Generated images:** the `aiplus-studio` folder in your Pictures folder.
- **Terminal control on macOS:** System Settings › Privacy & Security › Automation, turn off Terminal under Claude.
- **Node.js:** if you installed it only for this and no other program uses it, you may remove it. On Windows: Settings › Apps › Installed apps, Node.js, Uninstall. On macOS, the way you installed it (with Homebrew, `brew uninstall node`; with the nodejs.org installer, as nodejs.org describes).

### Example prompts

- "Write an article about our new service and show me the finish report."
- "Review the home page text and fix the tone."
- "At the end of the home page's intro text, add this sentence: 'You can also reach us by phone on weekdays from 8 am to 4 pm.', and save it to the draft."

### Licence

Apache-2.0, ITLine Kft. Report a security problem privately at security@itline.hu, never in a public issue. We acknowledge a report within 5 working days.
