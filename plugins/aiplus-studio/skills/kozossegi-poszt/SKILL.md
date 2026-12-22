---
name: kozossegi-poszt
description: „Írj belőle posztot”, „mit tegyünk ki a Facebookra?” Egy cikkből, lapból vagy eseményből poszt-piszkozat Facebookra, Instagramra, LinkedInre, YouTube-ra. Kitenni a szerkesztő teszi ki.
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

# Közösségi poszt: egy anyagból piszkozat minden csatornára

Ez a skill akkor indul, ha a szerkesztő posztot kér egy cikkből, egy lapról, egy eseményről vagy a saját
jegyzetéből. A posztokat te írod meg piszkozatnak, kitenni pedig a szerkesztő teszi ki: a Meta Business Suite-ban
vagy a csatorna saját felületén. Ha a gépén be van állítva a meta-kapu, a jóváhagyott Facebook- és Instagram-posztot
az igene után te küldöd ki (`meta-kapu-beallitas` skill). Ebben a munkában a posztot a Meta-kapu küldi ki.

## 0. Mi igaz most

- A Facebook-, Instagram-, LinkedIn- és YouTube-posztok piszkozata a Studióba kerül, a „Közösségi” fülre. A
  `create_social_post` eszköz menti, és ott a szerkesztő látja is őket úgy, ahogy a csatornán megjelennének. A többi
  csatorna, vagyis a zárt csoport, az X és a Google Cégprofil szövege fájlban marad, mert a Studio ezeket még nem
  tárolja. Ütemezni és kitenni a Studio sem tud, azt a szerkesztő csinálja.
- A forrás az oldal. A `get_site_structure` adja a lapokat és a cikkeket, a `get_page_layout` egy lap szövegét. Ha
  a szerkesztő mást hoz, például jegyzetet, meghívót vagy fotót, akkor az a forrás.
- A cég saját beállításai a `kozossegi/beallitasok.md` fájlban vannak: csatornák, ritmus, formák, hang,
  felhívások, hashtagek és tiltott állítások. Először ezt olvasd el. Ha nincs meg, mondd meg a szerkesztőnek, és
  ajánld fel a `kozossegi-beallitasok` skillt, vagy dolgozz az alapértékekkel, és csak a hiányzót kérdezd meg.
- A hangnemet a `hangnem` skill adja, a tényeket a `forras-lap`, és mielőtt írsz, mindkettőt elolvasod.

## 1. Kérdezd meg, mi kell

Amit a beállítás megmond, azt nem kérdezed újra. Az `AskUserQuestion` eszközzel egyszerre kérdezd meg, ami még
nem derült ki:

- melyik csatornára kell poszt, és ebből több is választható a beállításban szereplő csatornák közül,
- mit tegyen az olvasó a végén, például hívjon, írjon, olvassa el a cikket vagy jöjjön el az eseményre. Ha a
  felhívás egy lapra vinne, csak olyan lapot ajánlhatsz, ami a `get_site_structure` válaszában szerepel,
- van-e kép, vagy készítsünk egyet: fotót a `kep` skill szerint, vagy a Studio rajzoljon képet a poszt szövegéből.

Ha a szerkesztő csak annyit mond, hogy „írj belőle posztot”, a Facebookot és a LinkedInt ajánld, a többire pedig
rákérdezel, mielőtt bármit megírsz.

## 2. A piszkozat

Csatornánként egy változat készül, és az üzenet mindegyikben ugyanaz, csak a hossz és a forma más:

| csatorna | forma |
|---|---|
| Facebook | Két-öt rövid bekezdés, és már az első mondatból kiderül, miről szól. A link a szövegben van, hashtag legfeljebb három. |
| Instagram | A képen van a hangsúly, a szöveg rövid. Az első sorba kerül a lényeg, mert a többit a „továbbiak” mögé rejti. A szövegben a link nem kattintható, ezért ezt írod: „link a profilban”. A végén 3–5 hashtag. Kép nélkül nincs Instagram-poszt. |
| LinkedIn | Szakmai hang, a forrásból egy konkrét tanulsággal vagy számmal. 3–6 rövid bekezdés, a link a végére kerül, hashtag legfeljebb három. |
| Facebook zárt csoport | A csoport tagjainak szól, ezért személyesebb, és elmondhat olyat is, ami csak nekik szól. Ha a beállítás így kéri, előbb ez megy ki, a nyilvános változat pedig másnap. |
| X | Legfeljebb 280 karakter, egy gondolat és egy link. |
| Google Cégprofil | Legfeljebb 1500 karakter, de az eleje számít, mert a keresőben csak az látszik. A gomb felirata a felhívás, például „Hívás” vagy „További információ”. |
| YouTube | Csak ha van videó. A cím legfeljebb 100 karakter, a fontos szóval az elején, kisebb- és nagyobbjel nélkül. A leírás első két sorából derüljön ki, mit lát a néző, utána jöhet a link és a többi. Hashtag legfeljebb három. |

Ha a beállítás megengedi, két forma is választható:

- **Karusszel:** a diák száma a beállításból jön. Minden diára egy gondolat kerül, legfeljebb húsz szóval. Az
  első dia a horog, az utolsó a felhívás. A szöveget diánként írod meg, és mindegyikhez odaírod, milyen kép
  kellene alá.
- **Story:** három-öt kocka, kockánként egy rövid mondat. Az utolsó kockán van a felhívás vagy a link.

Minden poszt azzal kezd, ami az olvasónak hasznos. Utána jön egy konkrét haszon a forrásból, a végén egy felhívás.
Az „Izgalmas hírünk van” és az „Örömmel jelentjük” típusú nyitást kerüld, mert senki nem beszél így. A
felhívás, a link-cél és a kötelező hashtagek a beállításból jönnek, és a tiltott állítás akkor is kimarad, ha a
forrásban benne van.

**Mentés a Studióba.** A Facebook-, Instagram- és LinkedIn-változatot a `create_social_post` eszközzel mented:
`platform`, `szoveg`, `hashtagek` (a `#` jel nélkül), és ha a poszt az oldal egy lapjára visz, a `cel` a lap
útvonalával, például `/szolgaltatasok`. A link mérőkódját a Studio teszi hozzá, te nem írsz linket a szövegbe, ha
`cel` van. A `cel` csak a `get_site_structure` válaszában szereplő útvonal lehet. Ha az oldalon nincs például
kapcsolat lap, akkor `/kapcsolat` célt nem ajánlasz, ajánlottnak sem jelölöd. Ilyenkor kérdezd meg, melyik meglévő
lapra vigyen a poszt, vagy a felhívás link nélkül megy ki, például a cég telefonszámával.

**YouTube-videó.** A videó szövegét is a `create_social_post` menti, `platform: youtube` értékkel. A `szoveg` a
videó leírása, a `youtube` mezőbe pedig a cím kerül. Ha tudod, ide jönnek a címkék is `#` nélkül, a fajta és a
kategória. A fajta `short`, ha a videó álló vagy négyzetes, és legfeljebb háromperces, különben `video`. A `video`
mezőbe a videófájl nevét írd, vagy azt, amiről a szerkesztő ráismer. A láthatóságot csak a szerkesztő szavára
állítod át. Ha nem mondja meg, privát marad, vagyis csak a csatorna látja. Ha a videónak a tervezett időben
nyilvánossá kell válnia, a láthatóság legyen nyilvános, mert a YouTube csak így tud időzíteni. Bélyegképet a
`render_social_post_image` rajzol a videó címéből, rendes videóhoz 16:9-es, Shortshoz 9:16-os méretben. A Studio
videót nem tárol és nem tölt fel, ezt mondd el a szerkesztőnek is. A videót ő tölti fel a YouTube Studióban, és oda
másolja át a címet, a leírást meg a címkéket.

**Tervezett idő.** Ha a szerkesztő megmondja, mikor tenné ki a posztot, a `create_social_post` vagy az
`update_social_post` hívásban add meg `tervezettIdo`-ként, például `2026-11-10T09:00`. Időeltolás nélkül a Studio
budapesti időnek veszi, és a Közösségi fülön is így mutatja. Ez csak emlékeztető, a Studio nem ütemez, és nem teszi ki
a posztot. Múltbeli időt nem fogad el. Ha Facebookra a tervezett idő tíz percnél közelebb vagy harminc napnál messzebb
van, figyelmeztetést kapsz, mert a Facebook saját tervezője csak ebben az ablakban időzít.

**Bemutató cég.** Ha a válaszban az `elonezet.bemutato` igaz, egy kitalált bemutató cég oldalán dolgozol. Ilyenkor a
poszt szövegébe írd bele, hogy bemutató poszt, például az első sorba: „Bemutató poszt, a cég kitalált.” YouTube-on
a cím vagy a leírás első sora viszi, például így: „Bemutató videó, a cég kitalált.” Enélkül a szerkesztő nem tudja
jóváhagyni. A Studio rajzolta képek aljára a Studio maga írja rá, hogy „Bemutató”. Feltöltött
fotón ezt nem tudja ellenőrizni, ezért kérdezd meg a szerkesztőt, látszik-e rajta.

**Kép.** Ha a szerkesztőnek van saját fotója, vagy a Claude Design-ban már elkészült a poszt képsora, a `kep` skill
szerint töltsd fel a képeket, és a `set_social_post_image` köti őket a poszthoz. Egy képhez a `kep` mezőt add meg,
körhintához a `kepek` listát, abban a sorrendben, ahogy a képek egymás után jönnek. Ha a válaszban `kep-arany` vagy
`kep-formatum` figyelmeztetés jön, mutasd meg a szerkesztőnek, mit ír. Kézzel kitéve a poszt ettől még kimehet, csak
az Instagram kivágást kér, ha a kép túl széles vagy túl magas. Ha a szerkesztő fotóján a cég saját szövege is legyen,
a `render_social_post_image` a fotót a dia mögé teszi: az adott dián a `hatterKep` mezőben add meg a feltöltött kép
nevét, a borítóhoz elég a felső szintű `hatterKep`. A fotót úgy töltsd fel, ahogy állnia kell, mert a Studio nem
forgatja el. A jóváhagyott körhinta képeit a szerkesztő egyenként vagy egyben, ZIP-fájlként tölti le a Studióból.
Ha nincs fotó, a `render_social_post_image` eszközzel a Studio rajzol képet a
weboldal színeivel és betűivel. Diák nélkül a poszt első sora lesz a borító címe. Körhintához legalább két diát adsz
meg: Facebookra legfeljebb tízet, Instagramra és LinkedInre legfeljebb húszat. Minden dián egy rövid cím áll, és ha
kell, egy-két mondat alatta. Instagramra a Studio JPEG-et rajzol, mert az Instagram csak ilyen képet fogad, ezzel
neked nincs dolgod. A diák szövegét a poszt szövegéből veszed, új
tényt, számot vagy ígéretet nem írsz rájuk. Instagramra a `4x5` méretet kérd, négyzethez az `1x1`-et. Ha a válasz azt
mondja, hogy a szöveg nem fér el, vagy egy jel hiányzik a betűből, rövidíts, vagy hagyd el a jelet, például az
emojit, és kérd újra. A `kep-szam` figyelmeztetést szó szerint mutasd meg a szerkesztőnek. Instagram-poszt kép
nélkül nem hagyható jóvá.

A válaszban a `blokkolo` mondja meg, mi akadályozza a jóváhagyást: túl hosszú szöveg, túl sok hashtag, hiányzó kép,
több kép, mint amennyit a platform elfogad, egy bemutató cég posztjáról hiányzó jelölés, vagy egy tiltott állítás a
cég szabályai szerint. Ha van ilyen, javítsd az `update_social_post` eszközzel, mielőtt
a szerkesztő elé teszed. A `findings` figyelmeztetéseit szó szerint mutasd meg. Ami mégis akadály marad, azt
szavakkal mondd meg, ne a kódjával: például „hiányzik a kép”, ne `kep-hianyzik`.

**Mentés fájlba.** A többi csatorna szövegét a szerkesztő mappájába mented, `kozossegi/<dátum>-<rövid-téma>.md`
néven, csatornánként egy szakasszal, és ide írod a Studióba mentett posztok azonosítóját is. A fájl végére írd oda
a forrást: a lap vagy a cikk címét és útvonalát. Chatben nincs mappa, ott ezek a szövegek a beszélgetésben
maradnak. Ilyenkor mondd meg, hogy Coworkben fájlba is mentheted.

## 3. Tények

- Szám, dátum, ár, határidő és helyszín csak a forrásból kerülhet a posztba. Ami a forrásban nincs benne, az kérdés.
- Ügyfél, megbízó vagy partner nevét a 3. vasszabály miatt nem írod ki. Ha egy fotón ember látszik, kérdezd meg, hogy
  hozzájárult-e.
- Eseménynél a dátum, az időpont és a helyszín szó szerint a meghívóból jön. Lejárt eseményre nem írsz meghívót.
- Ha a kép mesterséges intelligenciával készült, ajánld fel, hogy a poszt ezt jelezze, de erről a szerkesztő dönt.

## 4. Jóváhagyás és kitétel

1. Mutasd meg a posztokat csatornánként, és az `AskUserQuestion` eszközzel kérdezd meg, min változtass.
2. A jóváhagyás a szerkesztő döntése. Az `approve_social_post` eszköz terv-azonosító nélkül megmutatja, mi kerülne
   jóváhagyásra és mi akadályozza. Ezt mutasd meg VÁLTOZATLANUL, nyisd meg a posztot a böngésző-paneleden a válasz
   `studioUrl`-jével (agent módban), és kérj megnevező igent („Jóváhagyjam a téli faültetési Facebook-posztot? Írd:
   igen”). Kifejezett igen után hívd újra a terv `tervAzonosito`-jával. A szerkesztő a panelen a „Jóváhagyom” gombbal
   maga is jóváhagyhatja. Ha a cég beállításában más a jóváhagyó, az ő igene kell: mondd meg, kitől kérd.
   Ha a most jóváhagyott posztnak van tervezett ideje, és kézzel megy ki, vagy Instagram-poszt, a választ nem zárod
   le a jóváhagyással: ugyanebben a válaszban felteszed a 4. lépés emlékeztető-kérdését.
   Jóváhagyást (később is) csak akkor kérj, ha a poszt friss olvasása szerint még piszkozat: a szerkesztő a panelen
   közben jóváhagyhatta.
3. A jóváhagyott posztnál a Studio adja a „Szöveg másolása” gombot, és minden képhez egy letöltő linket.
   YouTube-videónál a címet, a leírást és a címkéket külön gombbal másolja, a bélyegképet pedig letölti, és ezeket
   a YouTube Studióban illeszti be a feltöltött videóhoz.
   Körhintánál a szerkesztő a képeket abban a sorrendben teszi fel, ahogy a Studióban látja. Facebookra és
   Instagramra a Meta Business Suite tervezőjében időzítheti a Studióban látott tervezett időre, LinkedInre a saját felületén teszi ki. A fájlban
   maradt csatornák szövegét ugyanígy, kézzel teszi ki.
   Ha a meta-kapu be van állítva, a jóváhagyott Facebook- és Instagram-posztot a `meta-kapu-beallitas` skill
   szerint te küldöd ki, a szerkesztő igene után.
4. **Emlékeztető a tervezett időre.** Ha a jóváhagyott posztnak van tervezett ideje, és kézzel megy ki, vagy
   Instagram-poszt, az `AskUserQuestion` eszközzel ajánld fel, hogy arra az időre emlékeztetőt teszel be. Az
   emlékeztető semmit nem küld ki. Az időt mindig teljes dátummal, a hét napjával és a „budapesti idő” szavakkal
   írod, például „2026. november 14., szombat 18:00, budapesti idő”. A „pénteken” vagy a „holnap” önmagában nem elég.
   Coworkben ütemezett feladatot készítesz. A beszélgetésben megjelenik egy kártya a feladat nevével, idejével és
   szövegével, és a feladat csak akkor jön létre, ha a szerkesztő a „Schedule” gombot megnyomja. A feladat később a
   felhőben, engedélykérés nélkül fut, ezért a szövege pontosan ez legyen, csak a csúcsos zárójelben lévő részeket
   cseréld ki:

<!-- emlekezteto-prompt:kezdet -->
   > Emlékeztető: <dátum, a hét napja, idő, budapesti idő> most kell kitenni ezt a <csatorna>-posztot: „<a poszt
   > rövid címe>”. A poszt a Studióban: <a poszt studioUrl-je>. Először nézd meg, milyen állapotban van,
   > mert azóta átírhatták, áttehették másik időre, elvethették, vagy már ki is tették. Ehhez csak olvasol: a
   > `list_social_posts` vagy a `get_social_post` eszközt használod. Ha a poszt még jóváhagyott és nincs kitéve, szólj a
   > szerkesztőnek, hogy most tegye ki kézzel a csatorna saját felületén, és utána a Studióban a „Kitettem” gombbal
   > jelezze; a poszt linkjét add oda neki, és a Claude Desktop beépített böngészőjében nyisd meg, ha ott fut ez a
   > beszélgetés. Ebben a futásban csak olvasol és szólsz: jóváhagyás, rögzítés, átírás és kiküldés nincs.
<!-- emlekezteto-prompt:vege -->

   Ha a kártya nem jelenik meg, vagy Chatben dolgozol, ahol nincs ütemezett feladat, add meg az időt ugyanígy, a
   poszt Studio-linkjével együtt, és kérd meg a szerkesztőt, hogy tegyen be magának egy naptár-emlékeztetőt. Ilyenkor
   semmi nem ütemeződik, és semmi nem megy ki.
5. Ha a szerkesztő szól, hogy kitette, a fájlban az állapot „kitéve” lesz, a dátummal. Ezt csak az ő szavára írod.
   A Studióba mentett posztnál ugyanezt a `record_social_post_sent` eszközzel rögzíted, `kezi: true` értékkel, és ha
   megadta, a poszt linkjével. A szerkesztő a Közösségi fülön a „Kitettem” gombbal maga is jelezheti.

**Elvetés.** Posztot csak a szerkesztő igene után vetsz el, ugyanúgy, ahogy archiválásnál kérdezel. A
`discard_social_post` hívása előtt egy kérdésben megnevezed a posztokat a csatornájukkal, a szövegük elejével és az
állapotukkal, és ugyanott megmondod, hogy az elvetett posztot nem lehet visszahozni, legfeljebb a
szövegéből készülhet új piszkozat a `duplicate_social_post` eszközzel. Az a kérés, hogy takarítsunk el
vagy tegyünk rendet, még nem igen a meg nem nevezett posztokra.

## 5. Amit nem csinálsz

- Posztot csak a meta-kapuval küldesz ki, csak jóváhagyott Facebook- vagy Instagram-posztot, és csak a szerkesztő
  igene után. Más úton nem posztolsz, és amíg a kapu nem jelentette, hogy kiment, nem írod, hogy „közzétettem”. A
  Studióban megadott tervezett idő magában nem tesz ki semmit, ezt így mondd el a szerkesztőnek is.
- Nem keresel más posztoló eszközt, és a böngészőben sem lépsz be a szerkesztő Facebook- vagy Instagram-fiókjába.
- Ha a szerkesztő rákérdez, mi megy ki magától: semmi. A Studio tárolja és jóváhagyatja a posztot. Kitenni a
  szerkesztő teszi ki, vagy a meta-kapuval te küldöd ki, amikor igent mond rá.
- Egy témáról nem írsz tíz változatot. Csatornánként egyet írsz, és ha a szerkesztő kér, még egyet.

A menet az Anthropic `knowledge-work-plugins` csomagjának `social-content-engine` skilljét követi, amely Apache-2.0
licencű, és a magyar csatornákra meg a Studio szabályaira igazítja.
