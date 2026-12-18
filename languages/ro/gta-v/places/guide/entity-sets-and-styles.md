---
title: "Entity set-uri, nuanțe și stiluri"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 3
permalink: "/ro/gta-v/places/guide/entity-sets-and-styles.html"
description: "După ce un interior există, aspectul lui este în mare parte o listă de entity sets pe care le pornești și le oprești, plus o nuanță pentru unele dintre ele.…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity set-uri, nuanțe și stiluri

După ce un interior există, aspectul lui este în mare parte o listă de **entity sets** pe care le pornești și le oprești, plus o **nuanță** pentru unele dintre ele. Această pagină acoperă găsirea handle-ului interiorului, comutarea seturilor, colorarea lor, când este necesar `RefreshInterior` și modelul seturilor numerotate (`cash_set_01` la `cash_set_24`).

## Găsește handle-ul interiorului

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | Semnătură | Note | Fișier |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | „Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Folosește un punct **din interiorul** interiorului. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | La fel, dar dai numele tipului de interior. Documentația notează că `GetInteriorAtCoords` returnează același rezultat fără tip. Folosește-l doar pentru a viza un anumit archetype într-un loc comun. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | `0` când entitatea este în exterior. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Protecție împotriva handle-urilor expirate. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interiorul este încărcat suficient pentru a fi modificat. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Poziția și hash-ul numelui de archetype; folosește-l pentru a verifica ce interior ai primit (pagina 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Note din cod în funcțiune:

- În Lua, ultimul native returnează două valori: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords` poate returna `0` cât timp interiorul încă se încarcă. Watcher-ul DisDev IPL pur și simplu încearcă din nou la fiecare 250 ms cât timp jucătorul este aproape, cel mult 20 s, apoi revine la tick-ul lui de repaus (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Alege o coordonată **în mijlocul unei camere**, nu pe un perete sau la ușă. Catalogul DisDev folosește „un punct din interiorul interiorului" pentru fiecare intrare (note de cercetare DisDev IPL, §7).

> **Încă neverificat:** paginile native-urilor de mai sus nu spun nimic despre semantica șirului `interiorType`. Comentariul din documentație listează exemple (`"V_Michael"`, `"V_Franklins"`...), dar codul DisDev IPL evită native-ul și folosește `GetInteriorAtCoords` plus o verificare de archetype.

## Comută entity sets

| Native | Semnătură | Fișier |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Toate pe partea clientului. Numele seturilor sunt șiruri simple care aparțin unui interior (`walls_01`, `furnishings_02`, `cash_set_03`). Numele nu sunt partajate între interioare; același nume poate exista în mai multe.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

De ce verifici mai întâi `IsInteriorEntitySetActive`: face codul **idempotent**. Aplicarea aceleiași stări de două ori nu costă nicio schimbare și, mai important, îți permite să decizi dacă este nevoie deloc de un refresh.

### Stilurile sunt de obicei „grupuri exclusive"

Un „stil" al unui interior (pereți din cărămidă sau simpli, trei pachete de mobilier) este, în practică, un grup de entity sets din care **unul** trebuie să fie pornit. Oprește-le mereu pe celelalte:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

Omiterea jumătății „off" este cea mai frecventă cauză pentru două stiluri de pereți desenate unul peste altul.

## Nuanțe (Tints)

Unele entity sets acceptă un index de culoare.

| Native | Semnătură | Fișier |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Fișierul din documentație poartă numele vechi al native-ului (`_SET_INTERIOR_ENTITY_SET_COLOR`, alias `_SET_INTERIOR_PROP_COLOR`). Același native apare în baza de date de native-uri sub numele `SET_INTERIOR_ENTITY_SET_TINT_INDEX` (baza de date de native-uri); cercetarea DisDev IPL îl consemnează ca introdus în build-ul FiveM 877 sub acest nume și notează că documentația native-urilor citizenfx încă listează numele `_COLOR` (note de cercetare DisDev IPL, §5). **În Lua, ambele loader-e pe care le-am citit apelează `SetInteriorEntitySetColor`** și funcționează. Dacă linter-ul sau editorul tău cunoaște doar `SetInteriorEntitySetTintIndex`, semnătura este aceeași.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Ce trebuie reținut:

- Indexul de culoare este un **index de paletă specific interiorului**, nu o valoare RGB. Intervalul valid depinde de interior: DisDev IPL stochează un `max` pentru fiecare intrare (3 pentru vila Vinewood din `data/mp2025_02.json`, 9 pentru pereții clubhouse-ului de motocicliști).
- **Activează setul, apoi colorează-l.** Ambele loader-e pe care le-am citit fac asta în această ordine. Dacă colorarea unui set inactiv se păstrează nu este documentat (**încă neverificat**; cercetarea DisDev IPL însăși marchează „de verificat în joc" pentru stilurile vilei).
- **Nu există un native care să citească înapoi nuanța.** Păstrează valoarea setată în propriul tău tabel (note de cercetare DisDev IPL, §5).
- Transmiterea tipului greșit este silențioasă: un loader a transmis un boolean acolo unde trebuie numele setului, iar nuanța nu a fost niciodată aplicată (note de cercetare DisDev IPL, §2.6 punctul 2).

## Când este necesar `RefreshInterior`?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) nu are descriere. Ce face codul pe care l-am citit, în mod consecvent:

- După **un lot** de activări, dezactivări și schimbări de culoare, apeleaz-o **o singură dată** pentru interior.
- După `SetInteriorRoomTimecycle`, apeleaz-o și atunci ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) o arată în exemplul său).
- Nu o apela când nu s-a schimbat nimic. DisDev IPL compară starea țintă cu ce este activ și apelează `RefreshInterior` doar dacă s-a schimbat ceva (`client/apply.lua`, `Apply.interior`).
- Nu o apela la fiecare cadru sau într-o buclă de schimbări individuale.

> **Încă neverificat:** mecanismul exact (ce reconstruiește refresh-ul) și costul lui. O notă de cercetare DisDev marchează costul vizual al `RefreshInterior` ca nemăsurat: eliminarea și restaurarea unui set mare ar putea face interiorul să pâlpâie (documentația FiveM, „de verificat în joc"). Dacă animezi un decor, preferă să creezi obiecte mici mobile în loc să comuți un entity set mare.

## Seturi numerotate: modelul `cash_set_01` la `cash_set_24`

Mai multe interioare expun o familie de seturi care diferă doar printr-un număr. Birourile CEO au `cash_set_01` la `cash_set_24`; props-urile „swag" vin în trei niveluri de umplere (`swag_art`, `swag_art2`, `swag_art3`). Generează numele, nu le scrie de mână:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Dacă seturile de numerar sunt **cumulative** (setul 03 conține seturile 01 și 02) sau fiecare este o grămadă separată **nu este confirmat** în sursele noastre (DisDev IPL le modelează pe fiecare ca opțiune independentă și spune că logica pe niveluri are nevoie de scripturile jocului pentru confirmare: **încă neverificat**). Codul de mai sus tratează `n <= level` ca „arată grămezi până la nivel", ceea ce este o alegere de afișare, nu o afirmație despre joc.

Unde comportamentul cumulativ **este** verificat:

- Stash-urile clubhouse-ului de motocicliști: trei niveluri, cumulative: nivelul 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, varianta `stash_meth`; documentația FiveM, §3).
- Etapele plantei din ferma de canabis: etapa 1, apoi 1 și 2, apoi 1 la 3 (note de cercetare DisDev IPL, §6.1).
- Laboratorul de cocaină: jocul pornește `table_equipment` **și** `table_equipment_upgrade` împreună pentru laboratorul îmbunătățit; un alt loader înlocuiește unul cu celălalt (note de cercetare DisDev IPL, §6.1).

## Timecycle-uri de cameră (opțional)

Pentru a nuanța lumina unei camere (DisDev IPL face asta pentru unele laboratoare):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Toate trei se află în native-uri. Verifică numele timecycle modifier-elor în datele jocului înainte de a le folosi (datele jocului).

## Greșeli frecvente

- **Folosirea unei coordonate de pe stradă**, lângă interior: `GetInteriorAtCoords` returnează `0`.
- **Aplicarea seturilor înainte de `IsInteriorReady`.** Ambele loader-e pe care le-am citit așteaptă mai întâi un handle valid și gata; efectul apelării prea devreme nu este documentat (**încă neverificat**), deci nu te baza pe el.
- **Neoprirea celorlalți membri ai unui grup exclusiv**, ceea ce produce două stiluri deodată.
- **Scrierea de mână a 24 de nume de seturi** și greșirea unuia. Generează-le.
- **Un `RefreshInterior` pentru fiecare set**: grupează, apoi dă refresh o singură dată.
- **Reaplicarea tuturor la fiecare mișcare** a jucătorului. Aplică **diferența** și doar când s-a schimbat ceva.
- **Aplicarea seturilor pe un interior care nu este al tău** (un MLO personalizat în același loc): verifică mai întâi archetype-ul (pagina 5).
- **Așteptarea ca starea să persiste.** Entity sets sunt stare de runtime pe client. DisDev IPL uită ce a aplicat când jucătorul pleacă, „jocul îl poate descărca", și aplică din nou la întoarcere (`client/apply.lua`, `Apply.forget`). Fă la fel (pagina 6).

## Surse

- natives `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- natives (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- baza de date de native-uri
- Sursa DisDev IPL: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- Note de proiectare DisDev IPL, `bob74_ipl` (MIT, doar citit): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
