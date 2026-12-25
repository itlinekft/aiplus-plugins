# AI+ Meeting Asszisztens plugin

## Magyarul

Ez a plugin az AI+ Meeting Asszisztens Claude-oldali része. A meetinget a gépedre telepített AI+ motor hallgatja és
írja le, a plugin skilljei pedig megmondják a Claude-nak, hogyan indítsa el, kövesse és zárja le a meetinget, és
hogyan ellenőrizze, hogy minden működik-e. A plugin önmagában nem működik: a motort a saját telepítője
teszi fel.

### Mi kell hozzá

- Claude Desktop, fizetős Claude-előfizetéssel (Pro, Max, Team vagy magasabb).
- Az AI+ motor a gépeden, a saját telepítőjével: a GitHub Releases letöltési oldalról töltheted le ([github.com/itlinekft/aiplus-meeting-assistant/releases](https://github.com/itlinekft/aiplus-meeting-assistant/releases)), belépés és kulcs nélkül.
  Linuxra, macOS-re és Windowsra van csomag és telepítő.
- A beszédfelismeréshez a telepítési útmutatóban leírt beállítás: Soniox kulcs, vagy igény szerint letölthető, SHA-256-tal ellenőrzött helyi Whisper (`aiplus speech install-whisper` vagy a konzol Beállítások oldalán). A 0.6.0-s kiadástól a motor beépített cosign nyilvános kulccsal ellenőrzi a frissítések aláírását (`aiplus update`).

### Hová kerül a meeting tartalma

- A meeting hangja a Sonioxhoz (felhőben futó beszédfelismerő) megy leírásra, hacsak nem a helyi Whisper
  beszédfelismerést választod.
- Ha be van kapcsolva a hangos válasz, a felolvasandó szöveg is a Sonioxhoz megy (felhőben futó beszédszintézis), helyi
  Whisper mellett is.
- A helyi Whisper letöltésekor a modell a `huggingface.co` oldalról, a program a GitHub Releases oldalról jön; a meetingből
  ide semmit nem küld a motor.
- A Claude a te Claude-fiókodon keresztül, az Anthropicnál dolgozza fel az átiratot és a kérdéseidet.
- A teendőlista, ha kéred, a feladatokat a Claude-fiókodban tárolja (lásd „Közös teendőlista”).
- A motor naponta egyszer megkérdezi a GitHub Releases végpontját (`api.github.com`), van-e újabb kiadás (csak `User-Agent` fejléc verziószámmal megy ki, személyes vagy gépadat nem; kikapcsolható a konzol Beállítások oldalán). Opcionálisan bekapcsolható a TypeSafe cég Jev döntési modellje (alapértelmezetten ki van kapcsolva): ilyenkor a név szerint megszólított, mikrofonon elhangzott kérések az adatvédelmi átjárón át, maszkolva a TypeSafe-hez mennek.

### Telepítés

- **Claude Desktop:** Plugins a bal oldali sávban (régebbi Claude Desktopban Customize › Plugins) › Add › Add marketplace, ide írd be: `itlinekft/aiplus-plugins`, majd add hozzá
  az `aiplus` plugint.
- **Claude Code:** először regisztráld a motort MCP szerverként (`claude mcp add aiplus -- aiplus mcp`, vagy projektben `aiplus init`), majd add hozzá a plugint: `claude plugin marketplace add itlinekft/aiplus-plugins`, utána `claude plugin install aiplus@aiplus-plugins`.

Példák az első üzenetekre:
- „hogyan kezdjem?”: ellenőrzi, hogy a motor elérhető-e és illik-e a pluginhoz, és megmondja a következő lépést.
- „ellenőrizd, hogy működik-e”: rövid próbamérés a hangláncról és a beszédfelismerésről.
- „indítsd a meetinget”: elindítja a felvételt és megnyitja a konzolt.
- „állítsd le a meetinget”: lezárja a felvételt, elkészíti az emlékeztetőt és a follow-up levélvázlatot.

### Kérdések a korábbi meetingekről

A `past-meetings` skill öt kész kérdést ad (heti teendők, a legutóbbi meeting, ki volt ott, ki mit mondott valamiről,
felkészülés a következőre). Három közülük egy választással is elérhető a „/” menüből: `heti-teendok`, `legutobbi-meeting`,
`kovetkezo-meeting` (ehhez naptár-connector kell).

### Kettesben az asszisztenssel

A `kettesben` skill („beszélgessünk kettesben”, „csak én vagyok itt”) a mikrofonon indítja a meetinget, és minden kérdésedre
felel a chatben, név nélkül is. Ha más is megszólal vagy vendég jön, a meeting rendes szabályai lépnek életbe.

### A konzol saját alkalmazásként

Kérd meg a Claude-ot, hogy tegye ki a meeting appot (`console-app` skill): a plugin oldalát a saját artifactodként
teszi közzé, és elmondja, hogyan telepítsd appként a Claude alkalmazásban.

### Másik program a megbeszéléseken

Mondd a Claude-nak: „kösd be a raktárprogramot” (`connections` skill). Megnézi a program csatlakozójának eszközeit, csak
azokat veszi fel, amelyek olvasnak, megmutatja, mit kötne be, és a beírt igenedre menti. A következő megbeszéléstől számít.
Ugyanígy kérheted a kikapcsolását, az eltávolítását, vagy azt, hogy a cégnek is készítsen belőle plugint.

### Közös teendőlista

Kérd meg a Claude-ot: „csinálj teendőlistát” (`task-list` skill). A projekt mentett jegyzőkönyveinek teendői egy
saját, privát artifactra kerülnek, projektenként egyre: ott kipipálhatod, javíthatod, törölheted és kiegészítheted őket.
A következő kérésedre („frissítsd a teendőlistát”) az új jegyzőkönyvek teendői is felkerülnek, a pipáid és a javításaid
megmaradnak. Ha a jegyzőkönyv átfogalmaz egy teendőt, az új, nyitott teendőként jelenik meg, és az oldalon te kötheted
össze a régivel.

A lista az Anthropic szerverein, a Claude-fiókodban van: a feladatok szövege, a felelősök neve, a határidők, a meetingek
címe és ideje. Az első közzététel előtt a Claude ezt megmondja, és megvárja az igenedet. Ha megosztod, a szerkesztő jogú
személy ezeket elérheti. A gépeden törölt meeting a listán marad, onnan külön veheted le. Fizetős Claude-előfizetés kell
hozzá (Pro, Max, Team vagy magasabb). A lista a claude.ai oldalán és a Claude Desktopban működik, a telefonos
alkalmazásokban nem.

### Licenc

Nyílt forráskódú, az Apache License 2.0 alatt. Copyright 2026 ITLine Kft. Részletek: [LICENSE](LICENSE),
[NOTICE](NOTICE).

## In English

This plugin is the Claude side of the AI+ Meeting Asszisztens. The AI+ engine installed on your computer listens to
the meeting and writes it down; the plugin's skills tell Claude how to start, follow and close a meeting, and how
to check that everything works. The plugin does not work on its own: the engine is put on the computer by its own
installer.

### What you need

- Claude Desktop, with a paid Claude plan (Pro, Max, Team or higher).
- The AI+ engine on your computer, from its own installer: download it from GitHub Releases
  ([github.com/itlinekft/aiplus-meeting-assistant/releases](https://github.com/itlinekft/aiplus-meeting-assistant/releases)), with no sign-in and no key. There are archives and installers for Linux, macOS and Windows.
- The speech-recognition setting described in the install guide: a Soniox key, or optional on-demand SHA-256-verified local Whisper (`aiplus speech install-whisper` or console Settings). From 0.6.0, the engine carries the cosign release public key and verifies update signatures in `aiplus update`.

### Where the meeting's content goes

- The meeting's audio goes to Soniox (a cloud speech service) to be written down, unless you choose local Whisper
  speech recognition.
- With spoken replies on, the text to be read aloud goes to Soniox too (cloud speech synthesis), with local Whisper as well.
- When you download local Whisper, the model comes from `huggingface.co` and the program from GitHub Releases; the engine sends
  nothing of the meeting there.
- Claude processes the transcript and your questions at Anthropic, through your own Claude account.
- The task list, when you ask for it, keeps the tasks in your Claude account (see “One task list”).
- Once a day the engine checks GitHub Releases (`api.github.com`) for a newer release (sending only a `User-Agent` version header, no user or machine data; can be turned off in console Settings). TypeSafe's Jev decision model is optional and off by default: when it is on, the requests spoken to the assistant by name on the microphone go to TypeSafe, masked, through the privacy gateway.

### Install

- **Claude Desktop:** Plugins in the left sidebar (Customize › Plugins in an older Claude Desktop) › Add › Add marketplace, enter `itlinekft/aiplus-plugins`, then add the `aiplus`
  plugin.
- **Claude Code:** register the engine as an MCP server (`claude mcp add aiplus -- aiplus mcp`, or `aiplus init` in a project), then add the plugin: `claude plugin marketplace add itlinekft/aiplus-plugins`, then `claude plugin install aiplus@aiplus-plugins`.

Example prompts to get started:
- „how do I start?”: checks that the engine is reachable and matches the plugin, and tells you the next step.
- „check that it works”: runs a short audio and speech-recognition check.
- „start the meeting”: starts recording and opens the console.
- „stop the meeting”: ends recording and prepares the memo and follow-up email draft.

### Questions about earlier meetings

The `past-meetings` skill offers five ready questions (this week's action items, the last meeting, who was there, what someone
said about a topic, preparing for the next one). Three of them are also one pick from the „/” menu: `heti-teendok`,
`legutobbi-meeting`, `kovetkezo-meeting` (this one needs a calendar connector).

### Just you and the assistant

The `kettesben` skill („beszélgessünk kettesben”, „csak én vagyok itt”) starts the meeting on the mic and answers every
question of yours in the chat, name or no name. When somebody else speaks or a guest arrives, the ordinary rules apply.

### The console as your own app

Ask Claude for the meeting app (the `console-app` skill): it publishes the plugin's page as your own artifact and tells
you how to install it as an app in the Claude app.

### Another program in your meetings

Tell Claude: “connect the warehouse program” (the `connections` skill). It looks at the tools of the program's connector,
takes only the ones that read, shows you what it would connect, and saves it after you type yes. It counts from the next
meeting. You can ask the same way to switch it off, remove it, or make a plugin of it for your firm.

### One task list

Ask Claude for it: “make a task list” (the `task-list` skill). The tasks of the project's saved memos go into a private
artifact of your own, one per project, where you tick, correct, delete and add them. When you ask again (“refresh the
task list”), the tasks of new memos are added and your ticks and corrections stay. When a memo words a task anew, it
shows as a new, open task, and you join it to the old one on the page.

The list is kept on Anthropic's servers, in your Claude account: the tasks' text, the owners' names, the due dates, and
the meetings' titles and times. Before the first publish Claude says so and waits for your yes. If you share it, a person
with the editor role can reach them. A meeting you delete on your computer stays on the list; you take it off there
separately. It needs a paid Claude plan (Pro, Max, Team or higher). The list works on claude.ai and in Claude Desktop,
not in the phone apps.

### Licence

Open source, under the Apache License 2.0. Copyright 2026 ITLine Kft. Details: [LICENSE](LICENSE),
[NOTICE](NOTICE).
