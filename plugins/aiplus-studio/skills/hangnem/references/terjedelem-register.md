# Terjedelem-register: GENERÁLT ARTEFAKT

<!-- generalt:kezdet: forrás: az oldal weboldal-tára register-script (még nem létezik); NE SZERKESZD KÉZZEL -->

*(Üres.)*

<!-- generalt:vege -->

---

## Miért üres, és miért nem töltjük fel kézzel

Ez a lap a laptípusok, blokkok és mezők **mért** karakter-budgetét hordozná: melyik mező
milyen hosszú a MAI, megépült lapokon. Ez **adat**, nem eljárás, és az adatot mérni kell,
nem megbecsülni.

⚠ **Mérve 2026-09-24: a weboldal tárában (az oldal weboldal-tára) nincs olyan script, ami ezt a registert
előállítaná.** A forrás-pluginban volt ilyen, és ott ez a lap a szerver-repó
register-scriptjéből generálódott. Itt a generátor még nincs meg.

**Amíg nincs, ez a lap ÜRES marad.** Egy kézzel beírt „kb. 300 karakter" három dolgot rontana
el egyszerre:

1. **Hazugság lenne mérésnek álcázva**: a 2. vasszabály pont ezt tiltja.
2. **A skillbe írt szám adat-frissítést plugin-kiadássá tesz.** A forráson mérve pontosan ez
   történt: egy szám miatt kellett új verziót kiadni.
3. **A következő generálás elmosná**, és közben valaki már idézte volna.

## Mi fogja feltölteni

Egy az oldal weboldal-tára-oldali script, ami a `content/pages/*.json` dokumentumokból mezőnként kiméri a
tényleges hosszakat, és ezt a fájlt újraírja. Amíg az nincs meg, a terjedelem kérdésére a
helyes válasz: **„nincs mért budget; nézd meg a szomszéd lapot, és maradj az alakjánál."**
