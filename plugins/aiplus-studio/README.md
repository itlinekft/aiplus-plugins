# AI+ Studio

Plugin a Claude-hoz: egy AI+ Studio oldal szerkesztése a saját Claude-odban. Minden oldalhoz ugyanez az egy plugin tartozik.

## Magyarul

Az AI+ Studio plugin skilleket ad a Claude-nak az oldal szövegeihez, a cikkekhez, a hangnemhez, a képekhez és a közösségi posztokhoz. Nem tárol cégadatot: hogy melyik oldalon dolgozik, azt a bejelentkezett Studio-csatlakozók döntik el, a szabályokat és a listákat az oldal Studiója adja. Publikálni mindig a szerkesztő publikál.

Ha minden be van kötve, a Claude a „hogyan kezdjem?" kérdésre megnevezi az oldaladat, és onnan a szövegeidet szerkeszti.

### Mielőtt elkezded

- **Claude-csomag:** fizetős Claude-csomag (Pro, Max, Team vagy Enterprise).
- **Program:** Claude Desktop Windows 11-re vagy macOS-re (<https://claude.ai/download>), vagy Claude Code (a telepítését lásd lent). Linuxon a Claude Code-dal használható.
- **Az oldalad Studio-címe:** az „élő az oldalad" levélben áll, ilyen alakban: `https://<a Studio címe>/api/studio/mcp/`. Ha nincs meg, kérd az oldal üzemeltetőjétől.
- **Node.js 18 vagy újabb, csak a képekhez és a Meta-kapuhoz:** <https://nodejs.org/>. A szövegek, cikkek és lapok szerkesztéséhez nem kell. Ha hiányzik, a kép- és a Meta-eszközök nem jelennek meg a Claude-ban, vagy a Claude azt írja, hogy a helyi szerver nem indult el. Telepítése után indítsd újra a Claude Desktopot. Hogy megvan-e: egy terminálban írd be, hogy `node --version`; 18-as vagy nagyobb főverziót kell kiírnia, például `v22.11.0`. A telepítője az egész gépre telepít, ezért céges gépen rendszergazdai jog kellhet hozzá.
- **Céges fiók:** a szervezet adminja engedélyezi a plugint, a marketplace-t és a csatlakozót.

### Mire készült, és mit mértünk

| Felület | Szöveg, cikk, lap | Kép és Meta-kapu | Mérve |
|---|---|---|---|
| Claude Desktop, Cowork a saját gépeden | erre készült | erre készült, Node.js-szel | nem mértük: Windows 11-en csak a telepítés módját mértük, egy ideiglenes teszt-pluginnal (2026-11-19) |
| Claude Code | erre készült | erre készült, Node.js-szel | nem mértük |
| Claude a böngészőben, Cowork a felhőben | nem tudjuk | nem: ezek a segédek a te gépeden futnak | nem mértük |

A „Mérve" oszlop azt mondja, amit a plugin forrás-tárában a `docs/MEASURED.md` lap és az `aiplus-studio-start` skill: magát ezt a plugint még egy felületen sem telepítettük marketplace-ből.

### Telepítés

A menük neve az angol nyelvű Claude Desktop 2026. novemberi felülete szerint áll itt; magyar felületen és egy későbbi változatban eltérhet.

#### Claude Desktopban

1. **A plugin.** Customize › Plugins › Add plugin › Add marketplace, írd be: `itlinekft/aiplus-plugins`, aztán telepítsd az AI+ Studio plugint.
2. **Az oldal Studio-csatlakozója.** Customize › Connectors › Add › Add custom connector. Név: például „Cégnév Studio". Cím: a levélben kapott `https://<a Studio címe>/api/studio/mcp/`. Continue után a saját OAuth-klienst kéri („Use your own OAuth client"): a client ID `aiplus-studio-claude`, titkos kulcs nem kell, a végén Add.
3. **Belépés, ebben a sorrendben.** A Connect gomb után a böngésződben előbb a Claude-fiókodba lépsz be, ha kéri, aztán a Studio belépő lapján a szerkesztői belépéseddel. Ott „Engedélyezem", végül „Open desktop app". Ha több oldalad van, mindegyikhez külön csatlakozót adsz hozzá.
4. Kérdezd meg a Claude-tól: „hogyan kezdjem?". Az `aiplus-studio-start` skill végigvezet a többin.

#### Claude Code-ban

1. **Ha még nincs Claude Code:** a hivatalos telepítő, Node.js nélkül. macOS-en és Linuxon: `curl -fsSL https://claude.ai/install.sh | bash`. Windowson, PowerShellben: `irm https://claude.ai/install.ps1 | iex`; ehhez Windowson nem kell rendszergazdai jog. Leírás: <https://code.claude.com/docs/en/setup>.
2. **A plugin,** egy paranccsal: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. A `--marketplace` kapcsolót a 2.1.335-ös Claude Code ismeri; hogy melyik változat óta, nem tudjuk. Ha a te változatod nem ismeri, frissítsd (`claude update`), vagy két lépésben: `claude plugin marketplace add itlinekft/aiplus-plugins`, aztán `claude plugin install aiplus-studio@aiplus-plugins`.
3. **Az oldal Studio-csatlakozója.** A Claude-fiókod csatlakozói megjelenhetnek maguktól is, ezt még nem mértük. Ha nem jelennek meg: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 cegnev-studio https://<a Studio címe>/api/studio/mcp/`.
4. **Belépés:** a Claude Code-ban írd be: `/mcp`, válaszd ki a csatlakozót, majd Authenticate. A böngészőben ugyanaz a sorrend, mint fent a 3. lépésben.
5. Kérdezd meg a Claude-tól: „hogyan kezdjem?".

#### Több gép egy cégnél

Team vagy Enterprise csomagnál a cég rendszergazdája a Claude Code-ot központilag is beállíthatja, a managed settingsben: az `extraKnownMarketplaces` felveszi az `itlinekft/aiplus-plugins` marketplace-t, az `enabledPlugins` bekapcsolja az `aiplus-studio@aiplus-plugins` plugint minden gépen (<https://code.claude.com/docs/en/plugins/org>). Ez a Claude Code beállítása; ezt nem mértük. A Studio-csatlakozót és a belépést ettől még mindenki maga adja hozzá, oldalanként, a fenti lépések szerint.

Mérve eddig: a marketplace-ből telepítés és a több csatlakozó közti választás egy ideiglenes teszt-pluginnal, 2026-11-19-én, Windows 11-en, Coworkben. Magát ezt a plugint marketplace-ből még nem teszteltük.

Frissítés: Claude Desktopban a marketplace menüjében „Check for updates", Claude Code-ban `claude plugin update aiplus-studio`.

### Az első kép és az első Meta-beállítás

A kulcsot, a tokent és az oldal jóváhagyását a segéd egy terminálablakban kéri a gépeden, nem a chatben: Windowson egy parancssor-ablakban, macOS-en a Terminalban, Linuxon az alapértelmezett terminálban (`x-terminal-emulator`). macOS-en az első alkalommal a rendszer megkérdezi, hogy a Claude vezérelheti-e a Terminalt: ezt engedélyezd, különben az ablak nem nyílik meg. Ha az ablak nem nyílik meg, a Claude kiírja a parancsot, és azt egy terminálban te futtatod.

### Mit küld és mit tölt le

- **A Studio-csatlakozó** az oldal saját Studio-címére megy, a te bejelentkezéseddel. A tőlünk bérelt (hosted) oldalak címe `*.itlinestudio.com` vagy `*.studio.itline.hu`. Saját üzemeltetésű Studiónál a te Studiód címe: ezt a gépeden egy ablakban hagyod jóvá, és ezt a címet a plugin előre nem ismerheti.
- **Képgenerálás:** a Google Gemini API (`generativelanguage.googleapis.com`), a kép leírásával és a saját kulcsoddal, csak kép-kérésre. A kész kép a gépedre kerül, és csak a jóváhagyott oldal Studiójába töltődik fel.
- **Meta-kapu:** a Meta Graph API (`graph.facebook.com`) a saját tokeneddel, csak jóváhagyott posztra. A poszt képeit csak a jóváhagyott Studio címéről tölti le.
- **A skillek Google-címei:** a `kereshetoseg` skill a Google keresési javaslatait (`suggestqueries.google.com`, a keresett kifejezéssel) és a PageSpeed mérést (`www.googleapis.com`, a lap címével) kéri le. A `tervezesi-brief` mintái megnyitáskor a Google betűtípusait töltik be (`fonts.googleapis.com`, `fonts.gstatic.com`).
- **A gépeden:** a segédek terminálablakot nyitnak (Windows: `cmd.exe`, macOS: a Terminal az `osascript` paranccsal, Linux: `x-terminal-emulator`). Ha a tárolót kézzel kulcstartóra állítod, a rendszer kulcstartó-eszközét hívják (macOS: `security`, Linux: `secret-tool`, Windows: PowerShell).
- A kulcsod és a Meta-tokened a gépeden marad, egy mappában, amit csak a te felhasználód olvashat. Képet és posztot csak olyan oldalra küld, amelyet a gépeden egy ablakban jóváhagytál.
- Az ablak addig véd, amíg a Claude nem ír a segédek mappájába, és nem vezérel terminált. Coworkben ne ossz meg olyan mappát, amelyben ezek benne vannak: az `aiplus-studio-images` és az `aiplus-studio-meta` mappa Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt van. Claude Code-ban ne engedélyezz olyan parancsot, amely ezekbe a mappákba ír, vagy a beállító ablakot futtatja.
- A segédek futás közben nem töltenek le kódot, és telemetriát nem küldenek.

### Ha valami nem megy

- **„Nincs bekötött Studio":** a csatlakozó hiányzik, vagy nem vagy belépve. Nézd meg a Customize › Connectors alatt, és lépj be újra.
- **Hiányoznak a kép- vagy a Meta-eszközök:** nincs Node.js, vagy a telepítése után nem indult újra a Claude Desktop. Claude Code-ban a `/mcp` mutatja a helyi szerverek állapotát, a `claude doctor` pedig a telepítését.
- **Nem nyílt meg az ablak:** a Claude kiírja a parancsot, nyiss egy terminált, és futtasd.
- **„Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi.":** Check for updates, aztán új feladat. Ha ezután is ezt írja, az oldal üzemeltetője állítja át a Studiót.
- **Nem adható hozzá a marketplace:** céges fiókban az admin engedélyezi. Nézd meg, hogy pontosan `itlinekft/aiplus-plugins` áll-e.

### Visszavonás

- **A plugin:** Customize › Plugins, a pluginnál Remove. Claude Code-ban: `claude plugin uninstall aiplus-studio`. A Studio-csatlakozók a fiókodban maradnak, azokat a Customize › Connectors alatt veszed le.
- **Egy oldal Meta-tokenje ezen a gépen:** kérd a Claude-ot, hogy vegye le az oldalt a Meta-kapuról (`studio_remove_meta_site`), és az ablakban erősítsd meg. A token a Meta oldalán ettől még érvényes, és nem jár le: a Meta üzleti beállításaiban vond vissza.
- **A Gemini-kulcs:** a Google AI Studióban vond vissza.
- **Minden, amit a segédek a gépeden tárolnak** (a kulcs, a tokenek, a jóváhagyott oldalak): töröld az `aiplus-studio-images` és az `aiplus-studio-meta` mappát (Windowson a `%LOCALAPPDATA%`, macOS-en és Linuxon a `~/.config` alatt). Ha kulcstartót állítottál be, ott az `aiplus-studio` bejegyzéseket is töröld.
- **A generált képek:** a Képek mappádban az `aiplus-studio` mappa.

### Példák

- „Írj egy cikket az új szolgáltatásunkról, és mutasd meg a kész-jelentést."
- „Nézd át a nyitólap szövegét, és javítsd a hangnemet."
- „Készíts képet a cikkhez, alt-szöveggel, a piszkozatba."

### Licenc

Apache-2.0, ITLine Kft. Biztonsági bejelentés: lásd a `SECURITY.md`-t az adattárban.

## In English

The AI+ Studio plugin gives Claude skills for the text of a site, articles, tone, images and social posts, for a site that runs on the AI+ Studio. It holds no company data: the signed-in Studio connectors decide which site you work on, and each Studio supplies its own rules and lists. A person always publishes.

When everything is connected, Claude answers "how do I start?" by naming your site, and edits your text from there.

### Before you start

- **Claude plan:** a paid Claude plan (Pro, Max, Team or Enterprise).
- **App:** Claude Desktop on Windows 11 or macOS (<https://claude.ai/download>), or Claude Code (see its install below). On Linux, use Claude Code.
- **Your site's Studio address:** it is in the "your website is live" email, in this form: `https://<Studio host>/api/studio/mcp/`. If you do not have it, ask the site's operator.
- **Node.js 18 or later, only for images and the Meta door:** <https://nodejs.org/>. Editing text, articles and pages does not need it. Without it, the image and Meta tools do not appear in Claude, or Claude says the local server did not start. Restart Claude Desktop after installing it. To check it: in a terminal, type `node --version`; it should print major version 18 or later, for example `v22.11.0`. Its installer installs for the whole machine, so on a company computer it may need administrator rights.
- **Company account:** the organisation admin allows the plugin, the marketplace and the connector.

### What it is designed for, and what we measured

| Surface | Text, articles, pages | Images and the Meta door | Measured |
|---|---|---|---|
| Claude Desktop, Cowork on your own computer | designed for it | designed for it, with Node.js | not measured: on Windows 11 only the install mechanism, with a temporary test plugin (2026-11-19) |
| Claude Code | designed for it | designed for it, with Node.js | not measured |
| Claude in the browser, Cowork in the cloud | not known | no: these helpers run on your computer | not measured |

The "Measured" column says what `docs/MEASURED.md` in the plugin's source repository and the `aiplus-studio-start` skill say: this plugin itself has not been installed from the marketplace on any surface yet.

### Install

The menu names below are those of the English Claude Desktop as of November 2026; a Hungarian interface or a later version may differ.

#### In Claude Desktop

1. **The plugin.** Customize › Plugins › Add plugin › Add marketplace, enter `itlinekft/aiplus-plugins`, then install AI+ Studio.
2. **Your site's Studio connector.** Customize › Connectors › Add › Add custom connector. Name: for example "Company Studio". Address: the `https://<Studio host>/api/studio/mcp/` from the email. After Continue it asks for your own OAuth client ("Use your own OAuth client"): the client ID is `aiplus-studio-claude`, no client secret. Add.
3. **Sign in, in this order.** Connect. In your browser, first sign in to your Claude account if it asks, then on the Studio's sign-in page with your editor login. There, "Engedélyezem" (allow), and finally "Open desktop app". With several sites, add one connector for each.
4. Ask Claude: "how do I start?". The `aiplus-studio-start` skill walks you through the rest.

#### In Claude Code

1. **If you do not have Claude Code yet:** the official installer, no Node.js needed. On macOS and Linux: `curl -fsSL https://claude.ai/install.sh | bash`. On Windows, in PowerShell: `irm https://claude.ai/install.ps1 | iex`; on Windows it does not need administrator rights. Guide: <https://code.claude.com/docs/en/setup>.
2. **The plugin,** in one command: `claude plugin install aiplus-studio --marketplace itlinekft/aiplus-plugins`. Claude Code 2.1.335 knows the `--marketplace` option; since which version, we do not know. If yours does not, update it (`claude update`), or use two steps: `claude plugin marketplace add itlinekft/aiplus-plugins`, then `claude plugin install aiplus-studio@aiplus-plugins`.
3. **Your site's Studio connector.** Your Claude account's connectors may appear by themselves; that is not measured yet. If they do not: `claude mcp add --transport http --scope user --client-id aiplus-studio-code --callback-port 48160 company-studio https://<Studio host>/api/studio/mcp/`.
4. **Sign in:** type `/mcp` in Claude Code, pick the connector, then Authenticate. In the browser, the order is the same as in step 3 above.
5. Ask Claude: "how do I start?".

#### Many machines in one company

On a Team or Enterprise plan the company admin can set up Claude Code centrally, in managed settings: `extraKnownMarketplaces` adds the `itlinekft/aiplus-plugins` marketplace and `enabledPlugins` turns on `aiplus-studio@aiplus-plugins` on every machine (<https://code.claude.com/docs/en/plugins/org>). This is a Claude Code setting; we have not measured it. Each person still adds the Studio connector and signs in, one per site, as above.

Measured so far: installing from a marketplace and choosing between several connectors, with a temporary test plugin, on 2026-11-19, on Windows 11, in Cowork. This plugin itself has not been installed from the marketplace yet: not tested yet.

Update: in Claude Desktop use "Check for updates" in the marketplace menu; in Claude Code, `claude plugin update aiplus-studio`.

### The first image and the first Meta setup

The helper asks for the key, the token and the site's confirmation in a terminal window on your machine, never in the chat: a command prompt window on Windows, Terminal on macOS, the default terminal on Linux (`x-terminal-emulator`). On macOS the system asks the first time whether Claude may control Terminal: allow it, or the window does not open. If the window does not open, Claude prints the command for you to run in a terminal.

### What it sends and fetches

- **The Studio connector** talks to your site's own Studio address, with your sign-in. Hosted sites are under `*.itlinestudio.com` or `*.studio.itline.hu`. A self-hosted Studio has your own address: you confirm it in a window on your machine, and the plugin cannot know it in advance.
- **Image generation:** the Google Gemini API (`generativelanguage.googleapis.com`), with the image description and your own key, only when you ask for an image. The image is saved on your machine, and uploaded only to the confirmed site's Studio.
- **The Meta door:** the Meta Graph API (`graph.facebook.com`) with your own token, only for an approved post. It fetches the post's images only from the confirmed Studio's address.
- **Google addresses the skills use:** the `kereshetoseg` skill fetches Google's search suggestions (`suggestqueries.google.com`, with the search phrase) and a PageSpeed measurement (`www.googleapis.com`, with the page address). The `tervezesi-brief` samples load Google's fonts when opened (`fonts.googleapis.com`, `fonts.gstatic.com`).
- **On your machine:** the helpers open a terminal window (Windows: `cmd.exe`, macOS: Terminal through `osascript`, Linux: `x-terminal-emulator`). If you switch the store to the keyring by hand, they call the system keychain tool (macOS: `security`, Linux: `secret-tool`, Windows: PowerShell).
- Your key and your Meta token stay on your machine, in a folder only your user can read. Images and posts go only to a site you confirmed in a window on your machine.
- The window protects only while Claude can neither write the helpers' folders nor drive a terminal. In Cowork, do not share a folder that contains them: `aiplus-studio-images` and `aiplus-studio-meta` sit under `%LOCALAPPDATA%` on Windows and under `~/.config` on macOS and Linux. In Claude Code, do not allow a command that writes into those folders or runs the setup window.
- The helpers download no code at run time and send no telemetry.

### Something is wrong

- **"No Studio connected":** the connector is missing or not signed in. Check Customize › Connectors and sign in again.
- **The image or Meta tools are missing:** Node.js is not installed, or Claude Desktop was not restarted after installing it. In Claude Code, `/mcp` shows the local servers' state and `claude doctor` checks the install.
- **The window did not open:** Claude prints the command; open a terminal and run it.
- **"Ez a Studio még nem a közös pluginhoz van beállítva, vagy a pluginod régi."** (this Studio is not set up for the shared plugin yet, or your plugin is old): Check for updates, then start a new task. If it still says so, the site's operator switches the Studio over.
- **The marketplace cannot be added:** on a company account the admin allows it. Check that it reads exactly `itlinekft/aiplus-plugins`.

### Undo

- **The plugin:** Customize › Plugins, Remove on the plugin. In Claude Code: `claude plugin uninstall aiplus-studio`. The Studio connectors stay on your account; remove them under Customize › Connectors.
- **One site's Meta token on this machine:** ask Claude to remove the site from the Meta door (`studio_remove_meta_site`) and confirm in the window. The token is still valid at Meta and does not expire: revoke it in Meta's business settings.
- **The Gemini key:** revoke it in Google AI Studio.
- **Everything the helpers store on your machine** (the key, the tokens, the confirmed sites): delete the `aiplus-studio-images` and `aiplus-studio-meta` folders (under `%LOCALAPPDATA%` on Windows, `~/.config` on macOS and Linux). If you set up the keyring, delete its `aiplus-studio` entries too.
- **Generated images:** the `aiplus-studio` folder in your Pictures folder.

### Example prompts

- "Write an article about our new service and show me the finish report."
- "Review the home page text and fix the tone."
- "Make an image for the article, with alt text, into the draft."

### Licence

Apache-2.0, ITLine Kft. To report a security problem, see `SECURITY.md` in the source repository.
