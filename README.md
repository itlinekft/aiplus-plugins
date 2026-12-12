# AI+ plugins

Claude plugins of the ITLine AI+ products, served as a Claude plugin marketplace.

| Plugin | Product | What it holds |
|---|---|---|
| `aiplus` | AI+ Meeting Asszisztens | élő meeting asszisztens a Claude Desktopban; a gépre telepített AI+ motorral és érvényes AI+ licenccel működik · the live meeting assistant in Claude Desktop; works with the AI+ engine installed on the computer and a valid AI+ licence |
| `aiplus-office` | AI+ Iroda · AI+ Office (ingyenes · free) | irodai skillek és az `aiplus-office` parancs, a WordCraft, GridCraft, DeckCraft és PdfCraft programokat maga tölti le; a sima Chatben a Dokumentumok › „AI+ Iroda” mappában dolgozik, a saját mappádban Claude Code-ban vagy „This computer” munkamenetben · office skills and the `aiplus-office` command, downloads the four apps itself; in a plain Chat it works in Documents › „AI+ Iroda”, in a folder of your choice in Claude Code or a “This computer” session |
| `aiplus-desktape` | AI+ desktape (ingyenes · free) | API nélküli asztali programok vezérlése Windowson és macOS-en egy felvett, ellenőrzött lépéssorral (tape); a kódja a saját nyilvános repójában van (`itlinekft/aiplus-desktape`) · controls Windows and macOS desktop programs that have no API with a recorded, checked tape; its code lives in its own public repo |
| `aiplus-kereso` | AI+ Kereső · AI+ Search (ingyenes · free) | rangsorolt keresés a cég saját irataiban (PDF, Word, Excel, e-mail), magyarul, toldalékkal is; az index a gépen marad · ranked Hungarian-aware search over the company's own files; the index stays on the computer |
| `aiplus-studio` | AI+ Studio | weboldal-szerkesztés a Claude-ban egy AI+ Studio oldalon: oldalak, cikkek, hangnem, képek, közösségi posztok; egy plugin minden oldalhoz, az oldalt a bejelentkezett Studio-csatlakozó választja ki; a kép- és a Meta-segédhez Node.js 18 kell · website editing in Claude on an AI+ Studio site: pages, articles, tone, images, social posts; one plugin for every site, the signed-in Studio connector picks the site; the image and Meta helpers need Node.js 18 |

The `aiplus` plugin is the Claude-side half of its product: it works with the product's engine, which its own installer
puts on the computer. `aiplus-office` needs no installer: it downloads the ArtCraft apps itself on first use.

**Claude Desktop:** Customize → Plugins → Add marketplace → `itlinekft/aiplus-plugins`.

**Claude Code:**

    claude plugin marketplace add itlinekft/aiplus-plugins
    claude plugin install aiplus@aiplus-plugins

This repository is published from each product's release step; do not edit it by hand. `aiplus-desktape` is listed by reference: its code is installed from its own repository.

© 2026 ITLine Kft. Licence: [LICENSE](LICENSE) for the marketplace; each module has its own in its folder.

## Ingyen; segítünk, ha kéred

A piactér Apache-2.0, minden modul a saját mappájának LICENSE fájlja alatt áll: ingyen letöltheted, használhatod, viheted. A Kereső forrása még nem publikus, a mappájában csak a lefordított program van.
Ha segítség kell, fizetősen vállaljuk: beüzemelés, testreszabás, a cégedre készített modul, betanítás:
[itline.hu](https://www.itline.hu/).
A Claude-pluginhoz fizetős Claude-előfizetés kell (Pro, Max, Team vagy magasabb).

## Free; paid help if you want it

The marketplace is Apache-2.0, each module is under the LICENSE in its own folder: free to download, use and take with you. The Kereső (search) module's source is not public yet; its folder holds only the built program.
We offer paid help: setup, customisation, a module built for your firm, training:
[itline.hu](https://www.itline.hu/).
The Claude plugin needs a paid Claude plan (Pro, Max, Team or higher).
