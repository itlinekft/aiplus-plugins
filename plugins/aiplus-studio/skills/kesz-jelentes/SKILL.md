---
name: kesz-jelentes
description: A szabványos „kész" jelentés cikk és lap-mentés után, a megerősítés-kérés ELŐTT, változás blokkonként, validate, auditok, review, forrás-fedezet, lap-műveletnél a TERV, és amit NEM ellenőriztél.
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

# Kész-jelentés: ugyanaz a rovat minden gépen

A „kész / megírtam / megvan" szavakat **csak ezzel a jelentéssel együtt** írod le. Ez az,
amit a szerkesztő elolvas, mielőtt IGENT mond, és ez az, amitől két szerkesztő két gépen
ugyanazt kapja. A rovatok kötelezők; **egy üres rovat = nem kész**.

⚠⚠ **EZ A BEKEZDÉS 2026-09-27-én ÁTÍRÓDOTT.** Eddig úgy szólt, hogy a Publikálás, az Elvetés, az
Élesítés és az Elrejtés „emberi kézben áll, az ajtón nincs rájuk metódus". Azóta **a négyből
három elérhető gépi úton is** (`kozzetetel`, `lathatova`, `visszavonas`, plusz a `lapArchival`),
hogy ezen a példányon megvannak-e, a `sugo()` mondja meg, és **2026-11-10 óta újra te alkalmazod őket**: a
terv után a szerver figyelmeztetését VÁLTOZATLANUL megmutatod, EGY megnevező kérdéssel igent kérsz („Publikáljam a
teli-faultetes lap piszkozatát (hu)? Írd: igen”), és csak kifejezett igen után hívod újra ugyanazzal a
terv-azonosítóval. Ez a menü-írásra, az archiválásra, a visszaállításra, a nyelvi változatra és a közösségi poszt
jóváhagyására is áll. Közzétételnél egy lépés is elég, ha a szerkesztő ez után a jelentés után kifejezetten
közzétételt kér, és a terv pontosan a jelentésben felsorolt lapokat és nyelveket tartalmazza. Az **Elvetés** (a
draft eldobása) csak emberi gomb marad. A jelentés mellé a kapott TERV is kimegy (10. rovat).

## Az alak

```markdown
## Kész-jelentés: <slug vagy lap-út> · <dátum> · plugin <verzió>

### 1. Mi változott: blokk és mező szerint
| blokk / mező | volt | lett |
|---|---|---|
| `bevezeto-0` (bekezdés) | „…első 40 karakter…" | „…első 40 karakter…" |

### 2. Szabály-ellenőrzés
- ⚠ Ma NINCS szerver-oldali szabály-ellenőrzés. A rovat értéke: „nem futott, nincs ilyen
  végpont", és ez nem kihagyható sor.
- ami helyette FUTOTT: a szerver cikk-kapujának válasza (elutasítás vagy figyelmeztetés), szó szerint

### 3. Pontszámok
- ⚠ Ma NINCS szerver-oldali pontozás. A rovat értéke: „nem futott, nincs pontozó".
- ⚠ **Nincs sikerjelentés proxy-jelből**: attól, hogy nem jött hibaüzenet, semmit nem mértél.

### 4. Tartalmi review (tartalmi-review skill, subagentben)
- MEGALAPOZATLAN: <n>, <állítás, miért>
- KIVEENDŐ: <n>, …
- vagy: „NEM FUTOTT, mert …"

### 5. Forrás-fedezet (forras-lap)
- számszerű állítás a szövegben: <n> · a forrás-lapon forrással: <n>
- forrás nélkül: <lista, vagy „nincs">
- a forrás-lap helye: forras/<slug>.md

### 6. Megbízó-utalás és idézet
| utalás / idézet | kiadható? | honnan tudjuk |
⚠ Ha a figyelő lista üres, írd oda: „a névre-figyelés gépileg TÉTLEN".

### 7. Kép
- kép: generált (helyi segéd) | feltöltött | meglévő | nincs, és MIT ÁLLÍT a kép
- alt-szöveg: „…"

### 8. Amit NEM ellenőriztem
- … (kötelező; „semmi" nem elfogadható válasz)

### 9. Következő lépés: emberi
- a lap/cikk állapota KÉT sorban, sosem egybe vonva:
  - A LAP: él | nem él | ütemezett (a Studio sávja: „Lap: …")
  - A MUNKÁM: a draftban vár publikálásra (a `ment()` válasza `draft: true`; a sáv: „mentett,
    nem publikált") | publikálva
  ⚠ lapnál az „él" NEM azt jelenti, hogy a te mentésed kint van, az a draftban vár, amíg
  közzé nem kerül
- CIKKNÉL: ugyanez a két sor, A CIKK: él | ütemezett | rejtett; A MUNKÁM: a `cikk_blokk_ir`
  válasza `draft: true` → a cikk DRAFTJÁBAN vár, a látogató a régit látja. A kivitel a Studio
  cikk-nézetén (`/studio?cikk=<szlug>`): Publikálás… · Élesítés · Elrejtés… · Archiválás…, az
  ajtón ugyanez kétfázisú: a szerkesztő igene után te alkalmazod, vagy ő nyomja meg a gombot (`cikk-iras`)
- ⚠ SORREND: rejtett lapnál vagy cikknél, amelyen piszkozat vár, előbb Publikálás…, utána Élesítés. Fordítva a
  Studio vagy elutasítja az Élesítést, vagy a korábbi szöveget teszi láthatóvá.
- ⚠ KÉSŐBBI TANÁCS: a panelen a szerkesztő közben megnyomhatta a gombot. Publikálást vagy jóváhagyást később csak
  friss olvasás után javasolj (cikknél a `pendingDraft`, posztnál a `list_social_posts` állapota); ami már kint van
  vagy jóvá van hagyva, arra nem kérsz újra semmit.
- ⚠ BEMUTATÓ OLDAL: a bemutató-sávot a Studio maga teszi ki minden nyilvános lapra, a lap dokumentumában nem látszik.
  Ne írd, hogy egy lapról hiányzik a „bemutató” jelölés. A közösségi posztba és a videó leírásába viszont te írod be.
- LAPNÁL: mit kérek, Publikálás (a draft előléptetése) | Elvetés (a draft törlése) | Élesítés | Elrejtés | archiválás | nyelvi változat | menü-írás
- ⚠ ÉLESRE HATÓ műveletnél (Publikálás · Élesítés · Elrejtés · Archiválás · menü-írás): a rovatba a SZERVER
  `figyelmeztetes` szövege kerül **VÁLTOZATLANUL**, alá a terv mért hatóköre (`nyelvek`,
  `menupontok`, `erintettUtak`, `visszafordithato`), és a `tervAzonosito`. Ne fogalmazd át, a
  saját mondatod ugyanarról a műveletről két különböző dolognak látszik, és az egyik elavul

### 10. A TERV: lap- és cikk-műveletnél, a kapott válaszból MÁSOLVA
- terv-azonosító: <a válasz `tervAzonosito` mezője>
- amit a művelet érint: lapok × nyelvek, és mi lesz utána (látható / nem látható / törölve / létrejön)
- archiválásnál: a szerver `figyelmeztetes`-e, az `erintettUtak` darabszáma és a `menupontok`, ÉS a lapra mutató bejövő hivatkozások, azok 404-re fognak vezetni, és az archiválás NEM írja át őket. ⚠ A „törlés" ARCHIVÁLÁS: a dokumentumok visszaállíthatók, de az út azonnal 404, mondd ki mindkettőt, egyik felét sem
- menü-írásnál: nyelvenként a feloldott cél
- élesre ható műveletnél a végén a kérdés, NEVESÍTVE, a gomb nevével együtt: „Élesítsem a /rolunk lapot (hu, en)?
  Írd: igen. A lap alatti sávban az Élesítés gombbal te is megteheted.” (menünél „a Menü fülön a Menü mentése
  gombbal”). Csak kifejezett igen után hívod újra a fenti azonosítóval
- nyelvi változatnál a kérdés a végén, NEVESÍTVE: „Nyelvi változat, <lap(ok)>, <nyelvek>. Írd be: igen".
  A puszta „Alkalmazzam?" TILOS. Homályos válaszra („jó", „oké") UGYANEZT kérdezed még EGYSZER;
  csak „igen" után hívod újra a fenti azonosítóval
```

## A rovatok forrásai: honnan jön a szám

| rovat | forrás |
|---|---|
| 1 | a `studio_set_page_fields` / `mezoIr` / `studio_set_article_fields` / `cikk_blokk_ir` válaszai. A régi szöveg az írás ELŐTTI olvasásból jön, nem emlékezetből: lapnál `get_page_layout`, cikk címénél és összefoglalójánál az ajtó `allapot().cikk` mezője, cikk törzsénél egy korábbi válasz blokklistája. Ha ilyen nincs, írd oda: „a régi szöveg nem olvasható” |
| 2 | a szerver cikk-kapujának válasza; ⚠ pontozó ellenőrzés nincs, ezt írd oda |
| 3 | ⚠ nincs pontozó, ezt írd oda |
| 4 | a subagent kimenete (A/B alak) |
| 5 | a `forras-lap` táblája vs. a cikk törzse, számold meg, ne becsüld |
| 6 | a forrás-lap „Megbízó-utalás és idézet" táblája |
| 7 | a `kep` skill menete |
| 8 | **te**, mi az, amit nem futtattál, nem néztél meg, nem tudtál |
| 9 | a `ment()` / `cikk_blokk_ir` válasza; a Studio URL (`studio-navigacio`) |

## A szabályok

- **Publikálást később csak friss adatból javasolsz.** A szerkesztő közben a Studióban publikálhatott. Cikknél előbb
  nézd meg a `get_site_structure` cikk-sorában a `pendingDraft` mezőt: `false` esetén nincs piszkozat, ami a
  Publikálás… gombra várna, ezért nem javaslod. Ha a Studio nem ad `pendingDraft` mezőt, a cikk-nézet
  `allapot().cikk.draftVan` értéke mondja meg ugyanezt. Ha egyik sem olvasható, nem javasolsz későbbi publikálást,
  hanem kimondod, hogy nem látod, vár-e piszkozat.
- **Új kinézet beszámolójában**, ha a `get_design_job` válaszában `keptPages` van, a felsorolt lapokat útvonallal és
  nyelvvel megnevezed, akkor is, ha nem kérdezi. Ezeken a telepítés a meglévő piszkozatot nem írta felül, ezért nem
  mondod róluk, hogy elkészültek. A teendő a lapon az „Elvetés…” gomb, ami a szerkesztőé, és a piszkozat módosításai
  elvesznek vele, utána pedig új munka ugyanazzal a designnal.
- **Lapnál** (ajtó vagy overlay) a 2–4. rovat „nem értelmezhető, lap", de az 1., 5., 6.,
  8., 9. ugyanúgy kötelező. Egy hero-cím is állítás.
- **Ne minősítsd** („jó", „elég") azt, amit nem mértél. Ami nem futott, az „nem futott", nem
  „rendben".
- **A 8. rovat a legfontosabb.** A „nem ellenőriztem" sor nem gyengeség: enélkül a jelentés
  többet állít, mint amennyit mértél. Tipikus tartalma: „a review nem futott, mert nincs
  subagent"; „a forrás-lap a szerkesztő szavából készült, dokumentum nélkül"; „az EN
  útvonalat nem néztem meg".
- **A szerkesztő NEM kérte?** Akkor is leteszed, de **rövidebben nem szabad**: a rovatok
  maradnak, a sorok lehetnek egy szavasak. A „ne beszélj kéretlenül" munkamód itt nem áll,
  a kész-jelentés a munka része, nem kommentár.
- **Ha a jelentés a Studio egy gombjához küldi a szerkesztőt**, akár a 9., akár a 10. rovatban, a jelentés utolsó
  sora ez: „Ha megnyomtad, írd: kész.” Egyszer írod le, a legvégén.

## Amit ez NEM bizonyít

Hogy a cikk jó. A jelentés azt mutatja, **mit mértél és mit nem**, a döntés a szerkesztőé,
a gomb az övé.
