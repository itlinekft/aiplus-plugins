---
name: kozossegi-beallitasok
description: „Állítsuk be a közösségi posztokat”, „más hangon írj”, „a zárt csoportba előbb menjen”. A cég saját közösségi beállításai egy fájlban, ezekből dolgozik minden poszt-, naptár- és kampány-skill.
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

# Közösségi beállítások: a cég saját szabályai egy fájlban

Minden cég másképp posztol. Az egyik a Facebookon van jelen, a másik a LinkedInen, és a hangja, a ráérő napjai,
meg az is, amit soha nem írna le, cégenként változik. Ezeket a szerkesztő egyszer mondja el, és a `kozossegi/beallitasok.md` fájlba kerülnek a
mappájában. A `kozossegi-poszt`, a `tartalom-naptar`, az `esemeny-kampany` és az `ujrahasznositas` skill munka
előtt ezt a fájlt olvassa el, ezért a szerkesztőnek nem kell minden alkalommal újra elmondania.

## 0. Mi igaz most

- A fájl a szerkesztő mappájában van, és a szerkesztő is átírhatja kézzel. Ha átírta, az ő változata számít.
- Ha a szerkesztő azt kéri, hogy egy szabály minden új feladatban és a kollégáinál is érvényes legyen („ezentúl a
  posztok végére mindig tedd oda a webcímet”), az nem ennek a fájlnak a dolga, hanem skill-kiegészítés a Studióban:
  `studio_set_skill_supplement`, a `kozossegi-poszt` skillhez, vagy `altalanos` néven, ha minden skillre vonatkozik
  (az `alapszabalyok` skill „Skill-kiegészítések” része). Ezt mentheted a Studióba. A fájl csak a szerkesztő gépén él.
- A cég webcíme a Studio kapcsolatának leírásában áll („Az oldal nyilvános címe: …”). A Studio címe, ahol dolgozol,
  nem az oldal címe, azt ne ajánld fel.
- Chatben nincs mappa, ott a beállítás csak a beszélgetésig él. A tartós beállításhoz Cowork kell, ezt mondd meg.

## 1. Az első beállítás

Ha a fájl még nincs meg, az `AskUserQuestion` eszközzel kérdezz, egyszerre legfeljebb négy kérdést, és a
következő kört csak a válasz után teszed fel. A sorrend:

1. Melyik csatornán posztol a cég? A lehetőségek a Facebook-oldal, a Facebook zárt csoport, az Instagram, a
   LinkedIn, a YouTube, az X és a Google Cégprofil.
2. Ritmus: heti hány poszt, melyik napokon, hánykor, és ha van zárt csoport, előbb oda menjen-e, a nyilvános
   változat pedig másnap.
3. Hang: tegez vagy magáz, és három-öt szó a cég saját szavaival arról, milyen a hangja. Ha van néhány régi,
   jól sikerült posztja, kérd el őket, és tedd a `kozossegi/mintak/` mappába.
4. Felhívás és tiltások: mit tegyen az olvasó a poszt végén, hova mutasson a link, mely hashtagek kellenek
   mindig, és mit nem szabad soha leírni.

A többit az alapértékekkel töltöd ki, és megmondod, hogy bármikor átírható.

## 2. A fájl

```text
# Közösségi beállítások

## Csatornák
- Facebook-oldal: igen
- Facebook zárt csoport: nem
- Instagram: nem
- LinkedIn: igen
- YouTube: nem
- X: nem
- Google Cégprofil: nem

## Ritmus
- heti posztszám: 2
- napok: kedd, csütörtök
- időpont: 9:00
- zárt csoport előbb, nyilvános másnap: nem

## Formák
- karusszel: nem, diák száma: 5
- story: nem

## Hang
- megszólítás: te
- a cég hangja: <három-öt szó a szerkesztőtől>
- minta-posztok: kozossegi/mintak/

## Felhívások
- alapértelmezett: <például „Hívjon minket”>
- link-cél: <a weboldal lapja>

## Hashtagek
- mindig: <üres, ha nincs>
- soha: <üres, ha nincs>

## Tiltott állítások
- <amit a cég soha nem írna le>

## Álláspontok
- <téma>: <a cég álláspontja, a saját szavaival>

## Jóváhagyás
- jóváhagyó: <ki hagyja jóvá a posztokat, csatornánként, ha más-más>

## Esemény-csomag
- nyilvános posztok: 4
- zárt csoportos posztok: 4
- hírlevelek: 3
- emlékeztető: 1
- utolsó hívás: 1
- Meta-hirdetés: 5 elsődleges szöveg, 5 címsor

## Hírlevél
- eszköz: <például Systeme vagy Mailchimp, a szöveget a szerkesztő másolja be; ha Brevo, a piszkozatot Claude teszi oda a `hirlevel` skill szerint>

## Újrahasznosítás
- Shorts darabszám: 5–10
- hírlevél: igen

## Kép
- MI-vel készült kép jelölése: igen
```

A fájl tetejére írd oda, mikor módosult utoljára, és ki kérte.

## 3. Módosítás

Ha a szerkesztő azt mondja, hogy „más hangon írj”, „csütörtök helyett pénteken” vagy „a zárt csoportba előbb
menjen”, a fájl megfelelő sorát írod át. Előtte megmutatod a régi és az új sort, és az `AskUserQuestion`
eszközzel megkérdezed, hogy mehet-e. A naptár már megírt soraihoz nem nyúlsz. Ha egy módosítás azokat is
érinti, megkérdezed, hogy a következő héttől érvényes legyen-e, vagy a meglévő sorokat is írd át.

## 4. Hogyan használják a többi skillek

- A csatornák listája dönti el, milyen piszkozat készül. Amit a fájl kizár, arra nem írsz.
- A ritmus adja a naptár napjait. Ha a zárt csoport előbb kap posztot, a nyilvános változat másnapra kerül.
- A hang és a minta-posztok minden szöveg előtt újra elolvasandók, nem csak az elsőnél, mert egy hosszú naptár
  végére a hang különben elszürkül.
- A tiltott állítás akkor is kimarad, ha a forrás tartalmazza. Ha emiatt egy poszt értelmét veszti, szólsz.
- Az álláspontot a cég szavaival veszed át. Olyan témában, amelyről nincs álláspont a fájlban, nem írsz
  véleményt a cég nevében, hanem megkérdezed a szerkesztőt.
- A jóváhagyót minden piszkozat tetejére odaírod. A Studióba mentett posztot ő hagyja jóvá a Studio
  „Közösségi” fülén, a saját belépésével. A „jóváhagyva” állapot csak az ő szavára kerül be. Ha a szerkesztő nem azonos vele, a piszkozat „jóváhagyásra vár” marad, és megmondod, kinek kell megmutatni.
- A `hangnem` skill szabályai ezek mellett is érvényesek. Ha a kettő ütközik, a szerkesztőt kérdezed.

## 5. Amit nem csinálsz

- Nem írod át a fájlt kérés nélkül, és nem töltöd ki kitalált adattal.
- Nem ígérsz olyan posztolást, ami a szerkesztő igene nélkül megy ki. A meta-kapu is csak az ő igenére küld.
- Nem írsz a fájlba jelszót, kulcsot vagy belépési adatot, akkor sem, ha a szerkesztő kéri. Ezeknek a helye a
  csatorna saját felülete.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
