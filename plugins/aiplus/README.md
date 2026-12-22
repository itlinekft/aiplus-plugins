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
- A Claude a te Claude-fiókodon keresztül, az Anthropicnál dolgozza fel az átiratot és a kérdéseidet.
- A motor naponta egyszer megkérdezi a GitHub Releases végpontját (`api.github.com`), van-e újabb kiadás (csak `User-Agent` fejléc verziószámmal megy ki, személyes vagy gépadat nem; kikapcsolható a konzol Beállítások oldalán). Opcionálisan bekapcsolható a Jev döntési modell (alapértelmezetten ki van kapcsolva).

### Telepítés

- **Claude Desktop:** Customize › Plugins › Add › Add marketplace, ide írd be: `itlinekft/aiplus-plugins`, majd add hozzá
  az `aiplus` plugint.
- **Claude Code:** először regisztráld a motort MCP szerverként (`claude mcp add aiplus -- aiplus mcp`, vagy projektben `aiplus init`), majd add hozzá a plugint: `claude plugin marketplace add itlinekft/aiplus-plugins`, utána `claude plugin install aiplus@aiplus-plugins`.

Példák az első üzenetekre:
- „hogyan kezdjem?”: ellenőrzi, hogy a motor elérhető-e és illik-e a pluginhoz, és megmondja a következő lépést.
- „ellenőrizd, hogy működik-e”: rövid próbamérés a hangláncról és a beszédfelismerésről.
- „indítsd a meetinget”: elindítja a felvételt és megnyitja a konzolt.
- „állítsd le a meetinget”: lezárja a felvételt, elkészíti az emlékeztetőt és a follow-up levélvázlatot.

### A konzol saját alkalmazásként

Kérd meg a Claude-ot, hogy tegye ki a meeting appot (`console-app` skill): a plugin oldalát a saját artifactodként
teszi közzé, és elmondja, hogyan telepítsd appként a Claude alkalmazásban.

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
- Claude processes the transcript and your questions at Anthropic, through your own Claude account.
- Once a day the engine checks GitHub Releases (`api.github.com`) for a newer release (sending only a `User-Agent` version header, no user or machine data; can be turned off in console Settings). The optional Jev decision model is off by default.

### Install

- **Claude Desktop:** Customize › Plugins › Add › Add marketplace, enter `itlinekft/aiplus-plugins`, then add the `aiplus`
  plugin.
- **Claude Code:** register the engine as an MCP server (`claude mcp add aiplus -- aiplus mcp`, or `aiplus init` in a project), then add the plugin: `claude plugin marketplace add itlinekft/aiplus-plugins`, then `claude plugin install aiplus@aiplus-plugins`.

Example prompts to get started:
- „how do I start?”: checks that the engine is reachable and matches the plugin, and tells you the next step.
- „check that it works”: runs a short audio and speech-recognition check.
- „start the meeting”: starts recording and opens the console.
- „stop the meeting”: ends recording and prepares the memo and follow-up email draft.

### The console as your own app

Ask Claude for the meeting app (the `console-app` skill): it publishes the plugin's page as your own artifact and tells
you how to install it as an app in the Claude app.

### Licence

Open source, under the Apache License 2.0. Copyright 2026 ITLine Kft. Details: [LICENSE](LICENSE),
[NOTICE](NOTICE).
