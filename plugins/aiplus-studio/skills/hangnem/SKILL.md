---
name: hangnem
description: A weboldal szövegeinek hangneme és tényfegyelme, bizonyíték-alak megbízónév nélkül, konkrétum jelző helyett, a nyitott megszólítás-kérdés, és amit a cégről TILOS kiírni. MINDEN szövegírás előtt.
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

> **A cég hangja a márkakészletben van.** Mielőtt bármit írsz, hívd a `szabalyok` toolt, és a válasz `hang` mezőjét
> kövesd. A `hang.marka` a cég márkakészletének hangja, a `hang.irany` a megszólítás és az alap hangnem. Ha a kettő
> ellentmond, a márkakészlet nyer. Ha a szerkesztő a hangon változtatna, ne fájlba írd: a `set_brand_kit` `hang`
> mezőjével mentsd el, így a Studio és minden skill ugyanazt látja.

# Hangnem: az oldal szövegei

⚠ **Ez a lap NEM a forrás-plugin hangnem-skilljének átirata.** Az a lap egy másik cég hat
műfaját és mért karakter-budgetjeit hordozta; ebből egyetlen mondat sem érvényes ide. Ez a
lap az oldal **saját, dokumentált döntéseiből** áll, és ott, ahol nincs döntés, azt mondja
ki, hogy nincs, nem tölti ki helyetted.

## A forrás: ahonnan ennek a lapnak a szabályai jönnek

Az oldal saját szabályai az oldal Studiójában vannak: a `szabalyok` tool válasza adja a listákat (a tiltott
fordulatokat, a jóváhagyott referenciákat) és ennek a skillnek a kiegészítéseit. Ha egy konkrét szám, lista vagy név
kell, onnan olvasd. Ha ott sincs, kérdezd meg a szerkesztőt, és ne pótold. Ez a lap az eljárás, a tartalmukat nem
másolja ide.

---

## 1. A bizonyíték alakja: ez a legfontosabb szakasz

Az oldal bizonyítéka **a mechanizmus és a mért hatás**, nem a méret és nem az ügyféllista.
Ebből következik a **névtelenített bizonyíték-kártya** alakja, ami a briefben minta-szinten
ki van mondva:

> **iparág + méret + mért változás**: „Egy 40 fős gyártónál a rendelésfelvitel
> 6 óra/hét-ről 20 percre csökkent."

Ez a forma a mérce. Nézd meg, mit csinál:

- **nincs benne név**, mégis konkrét;
- van benne **honnan → hova**, nem csak „gyorsabb lett";
- a szám **ellenőrizhető állítás**, nem hangulat.

**Ha egy mondatból ki tudod venni a számot és semmit nem veszít, a mondat dísz volt.**
Ugyanez a teszt áll a képre is (`kep` skill), a briefben a képekre lett kimondva, és a
szövegre ugyanúgy érvényes.

### Mit tegyél, ha nincs szám

Nem pótolod jelzővel. Két járható út van:

1. **Szám nélkül pontos mondat**: a mechanizmust mondod el, nem a hatást minősíted.
2. **Kérdés a szerkesztőnek**, a `forras-lap` „Amit NEM tudunk" rovatában.

A „jelentősen", „nagymértékben", „drasztikusan" nem harmadik út.

---

## 2. Megbízó-nevesítés: a szigorúbb, FRISSEBB szabály áll

⚠⚠ **Itt két döntés ütközik, és a KÉSŐBBI nyer. Ezt tudnod kell, mert a régebbit fogod
idézve látni.**

| mikor | hol | mit mond |
|---|---|---|
| korábbi | brief §8 / §11.7 | valódi **partner** neve kimehet, ahol van élő szerződés, hozzájárulás és logóhasználati jog után |
| **későbbi, ez áll** | `megoldas-agak.md`, 2026-08-27 este, tulajdonosi | **egyetlen megbízó sem szerepel néven**, csak cégtípus és helyzet |

**A gyakorlat tehát:** megbízóra cégtípusként és helyzetként hivatkozol. Kivétel, amit a
későbbi döntés nevesít: a **saját szereplés** (pl. kamarai előadás) és a **saját nyílt
forráskódú eszközeink**, azok a miénk, nem megbízó-referenciák.

⚠ **Partner ≠ megbízó.** A partner- és technológia-kártyák arról szólnak, *mivel* dolgozunk,
nem *kikkel*. Ha a szerkesztő partner-nevet kér, az külön kérdés, és akkor is szerződés és
dokumentált hozzájárulás kell hozzá.

⚠ **Van élő ellentmondás a lapon.** A brief maga rögzíti, hogy ma kint áll egy nevesítés,
miközben a döntés a nevesítés ellen szól, és nyitva hagyja, melyik oldja fel. Ha nevesítést
találsz a lapon, **ne töröld magadtól és ne is vedd mintának**, jelezd a szerkesztőnek.

### A gépi fele

A szerver cikk-kapuja megállítja a hívást, ha a szövegben olyan nevet talál, ami az oldal figyelt
listáján van, de a jóváhagyott listán nincs (a listák a `szabalyok` válaszában vannak). ⚠ Ha a figyelt
lista üres, ez az ellenőrzés tétlen, és a 3. vasszabály ilyenkor emberi fegyelem, nem gépi kapu. Ezt a
`kesz-jelentes` 8. rovatában mondd ki.

---

## 3. Amit a CÉGRŐL tilos kiírni

A brief ezt kimondja, és nem stílus-kérdés:

- **Méret- és pénzügyi szám a cégről: TILOS.** Árbevétel, létszám-büszkeség, NAV-adat.
- A helyette kívánt olvasat: hogy **egyre több ügyfél** van, a kicsitől a nagyig, szám
  nélkül, mert a szám itt vagy bizonyíthatatlan, vagy nem azt mondja, amit szeretnénk.
- **Régi, dokumentálatlan ügyfelek**: a briefben fel van sorolva, hogy néhány korábbi név
  felmerült, de sehol nincs dokumentálva, tehát **bizonyíthatatlan**. Ezek nem mennek ki, és
  nem is emlegetjük őket „régen dolgoztunk nagyoknak" alakban sem.

---

## 4. Megszólítás: ELDÖNTVE: mindenhol tegezünk

**Tulajdonosi döntés, az oldal tulajdonosának döntése:** a cég minden csatornán tegez: weboldal, LinkedIn,
videó. A magázás (Ön, Önnek, Önök, Önt, …) tilos. Mérve aznap: a weboldalon 0 Ön-forma maradt.

- Új szöveget tegezve írj; ha egy lapon magázó mondatot látsz, az hiba, nem a lap „saját alakja".
- ⚠ A gép is nézi: a közös szövegszabályok H16-ja. A Studio közzététele ÚJ magázó mondattal nem
  megy ki, és az oldal weboldal-tára `npm run check` (`check:copy`) is piros rá.

### A közös szövegszabályok (ugyanez a döntés-kör, 2026-10-03)

Egy szabálykészlet, csatornánként profillal. A weboldalon:

- **nincs gondolatjel** (- és –): vessző, kettőspont, pont vagy zárójel helyette;
- **nincs alapítási év és „20 éve"**: kivétel az egyetlen történet-szakasz a főoldalon;
- **nincs „listaárunk nincs"** egyik alakja sem: azt mondd, ami van (az ajánlat a felmérés után,
  rögzített tartalomra készül);
- **nincs Oxford-vessző**: angolul a felsorolás utolsó „and/or" előtt nincs vessző, magyarul a rövid
  szólista utolsó „és/vagy" előtt sem. A tagmondatokat kötő „, és" helyes magyar, az marad;
- **mozaikszó mehet** (a weboldalt technikai olvasó is olvassa), de első használatkor zárójeles
  magyarázattal: „CMS (például a WordPress)", „kis- és középvállalat (KKV)". Gondolatjellel nem.

A meglévő lapokon még van hátralék (2026-10-03: 483 találat, főleg gondolatjel). Az nem akasztja
meg a közzétételt, de amit átírsz, azt már a szabály szerint írd.

---

## 5. Amit a hangnemről biztosan tudunk

Ezek a brief-ből és a megoldás-ágakból következnek, és nem nyitottak:

- **A mechanizmust mondjuk el, nem a hatást minősítjük.** „Mit csinál" előbb, „mennyire jó"
  soha.
- **Mer nemet mondani.** Az a lap vált be, amelyik kimondja, mit NEM csinálunk. A
  blokk-katalógusban ezért van külön „mit nem tartalmaz" blokk, nem véletlen, hanem irány.
- **A nyelv a megbízó nyelve, nem a miénk.** Az öt megoldás-ág igényről szól („ügyviteli rend
  kis cégnek"), nem technológiáról.
- **Kulcsszó-kiemelés az accent színével, nem félkövérrel**: ez tipográfiai szabály a
  briefből, és a tudástárra is áll. Ha markdownban írsz félkövéret hangsúlyként, az nem a mi
  alakunk.
- **Nincs Oxford-vessző.** Angol listában elmarad a sorozat-vessző; magyarban a lista utolsó
  tagja előtt (és / vagy) sincs vessző.

## 6. Amiről NINCS mért szabályunk: mondd ki, ha kérdezik

- **Szuperlatívusz-tiltólista.** A brief nem tartalmaz szó szerinti tiltólistát. A
  az oldal tiltott-fordulat listája (a `szabalyok` válaszában) LEVEZETETT lista, nem idézet, puha jelzést ad, a
  hívást elengedi, és a döntés a szerkesztőé.
- **Karakter- és szó-budget.** Erre a tenantra nincs mért terjedelem-register (lásd
  `references/terjedelem-register.md`: a fájl megmondja, miért üres és mi tölti majd fel).
- **Cikk-típus enum.** Mérve: a cikk-frontmatterben **nincs `type` mező**. Ami van: `title`,
  `slug`, `date`, `description`, `tags`, `duration`, `audience`, `lang`, és sorozatnál
  `series` / `series_part`. A Materials-kártyának külön tag- és közönség-készlete van. A
  pontos, mai listát ne innen vedd: ha a szerkesztő olyan mezőt kér, ami itt
  nincs, kérdezd meg.

---

## 7. Nyelvek

- **Két nyelv él: magyar és angol.** A magyar az alapértelmezés, az angol a `/en` alatt.
  Mindkét katalógus teljes, az angol nem helykitöltő.
- **A mély-technikai cikkek alapból angolul íródnak** (`lang: en`), és a magyar oldalon a
  leírás végén jelezzük, hogy a cikk angol.
- ⚠ **Az i18n-katalógus MINDEN lap forrásában ott van.** Egy még nem publikált lap szövege
  attól, hogy a lap `noindex`, még olvasható a forrásban. Ha a szerkesztő olyat írat, ami
  még nem mehet ki, ezt mondd meg, a `noindex` a lapot védi, a stringeket nem.
- ⚠ **Idézetet soha ne fordíts.** Egy idézet szó szerinti; a fordítás új, jóvá nem hagyott
  állítás valaki más nevében.

## Amit ez a lap NEM tud

Nem tudja, hogy a forrás-dokumentumok azóta változtak-e. Ha egy szabály, amit itt olvasol,
ellentmond annak, amit a `szabalyok` válaszában találsz, **a forrás nyer, és mondd ki az
eltérést**, ez a lap akkor javítandó, nem megkerülendő.
