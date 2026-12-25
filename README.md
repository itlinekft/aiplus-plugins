# AI+ plugins

## Magyarul

Az ITLine AI+ modulok Claude-pluginjai egy helyen: innen telepíted őket a Claude Desktopba vagy a Claude Code-ba. A modulok listája a lap
alján van, a [Modulok](#modulok--modules) táblában.

### Telepítés

**Claude Desktop:** Customize → Plugins → Add marketplace → `itlinekft/aiplus-plugins`. Utána a listából választod ki, melyik modult kéred.

**Claude Code:**

    claude plugin marketplace add itlinekft/aiplus-plugins
    claude plugin install aiplus-office@aiplus-plugins

A második sorban a modul neve áll, a tábla első oszlopából.

- Az `aiplus` a termék Claude-oldali fele: a gépre telepített motorral működik, azt a saját telepítője teszi fel.
- Az `aiplus-office` nem kér telepítőt: a szükséges programokat első használatkor maga tölti le.
- Az `aiplus-desktape` itt csak hivatkozás: a kódja a saját nyilvános repójából települ.

### Nyílt forráskód, ingyen; segítünk, ha kéred

A piactér Apache-2.0 licencű, lásd [LICENSE](LICENSE). Minden modul a saját mappájának LICENSE fájlja alatt áll: ingyen letöltheted,
használhatod, viheted. A Kereső forrása még nem nyilvános, a mappájában csak a lefordított program van.
Ha segítség kell, fizetősen vállaljuk: beüzemelés, testreszabás, a cégedre készített modul, betanítás:
[itline.hu](https://www.itline.hu/).
A Claude-pluginhoz fizetős Claude-előfizetés kell (Pro, Max, Team vagy magasabb).

Hibát találtál? A [SECURITY.md](SECURITY.md) írja le, hogyan jelezd a biztonsági hibákat.

## In English

The Claude plugins of the ITLine AI+ modules in one place: install them from here into Claude Desktop or Claude Code. The modules are listed at
the end of this page, in the table [Modules](#modulok--modules).

### Install

**Claude Desktop:** Customize → Plugins → Add marketplace → `itlinekft/aiplus-plugins`. Then pick the module you want from the list.

**Claude Code:**

    claude plugin marketplace add itlinekft/aiplus-plugins
    claude plugin install aiplus-office@aiplus-plugins

The name in the second line is the module's, from the first column of the table.

- `aiplus` is the Claude-side half of its product: it works with the engine that the product's own installer puts on the computer.
- `aiplus-office` needs no installer: it downloads the programs it uses by itself, on first use.
- `aiplus-desktape` is listed by reference: its code is installed from its own public repository.

### Open source and free; paid help if you want it

The marketplace is Apache-2.0, see [LICENSE](LICENSE). Each module is under the LICENSE in its own folder: free to download, use and take with
you. The source of the search module (Kereső) is not public yet; its folder holds only the built program.
We offer paid help: setup, customisation, a module built for your firm, training:
[itline.hu](https://www.itline.hu/).
The Claude plugin needs a paid Claude plan (Pro, Max, Team or higher).

Found a bug? [SECURITY.md](SECURITY.md) says how to report a security problem.

## Modulok · Modules

Each product's release step writes its own row here; please do not edit the table by hand.

| Plugin | Termék · Product | Mit tud · What it holds |
|---|---|---|
| `aiplus` | AI+ Meeting Asszisztens | élő meeting asszisztens a Claude Desktopban; a gépre telepített AI+ motorral működik · the live meeting assistant in Claude Desktop; works with the AI+ engine installed on the computer |
| `aiplus-office` | AI+ Iroda · AI+ Office (ingyenes · free) | irodai skillek és az `aiplus-office` parancs, a WordCraft, GridCraft, DeckCraft és PdfCraft programokat maga tölti le; a sima Chatben a Dokumentumok › „AI+ Iroda” mappában dolgozik, a saját mappádban Claude Code-ban vagy „This computer” munkamenetben · office skills and the `aiplus-office` command, downloads the four apps itself; in a plain Chat it works in Documents › „AI+ Iroda”, in a folder of your choice in Claude Code or a “This computer” session |
| `aiplus-desktape` | AI+ desktape (ingyenes · free) | API nélküli asztali programok vezérlése Windowson és macOS-en egy felvett, ellenőrzött lépéssorral (tape); a kódja a saját nyilvános repójában van (`itlinekft/aiplus-desktape`) · controls Windows and macOS desktop programs that have no API with a recorded, checked tape; its code lives in its own public repo |
| `aiplus-kereso` | AI+ Kereső · AI+ Search (ingyenes · free) | rangsorolt keresés a cég saját irataiban (PDF, Word, Excel, e-mail), magyarul, toldalékkal is; az index a gépen marad · ranked Hungarian-aware search over the company's own files; the index stays on the computer |
| `aiplus-studio` | AI+ Studio | weboldal-szerkesztés a Claude-ban egy AI+ Studio oldalon: oldalak, cikkek, hangnem, képek, közösségi posztok; egy plugin minden oldalhoz, az oldalt a bejelentkezett Studio-csatlakozó választja ki; a kép- és a Meta-segédhez Node.js 18 kell · website editing in Claude on an AI+ Studio site: pages, articles, tone, images, social posts; one plugin for every site, the signed-in Studio connector picks the site; the image and Meta helpers need Node.js 18 |

© 2026 ITLine Kft.
