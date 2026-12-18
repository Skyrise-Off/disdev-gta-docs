---
title: "Concepte"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 1
permalink: "/ro/gta-v/places/guide/concepts.html"
description: "Vei întâlni șase cuvinte în fiecare discuție despre IPL-uri sau interioare: IPL, interior, entity set, MLO, ytyp și archetype. Amestecarea lor este prima…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Concepte

Vei întâlni șase cuvinte în fiecare discuție despre IPL-uri sau interioare: IPL, interior, entity set, MLO, ytyp și archetype. Amestecarea lor este prima cauză a lui „pe serverul meu merge, pe al tău nu". Această pagină dă fiecărui cuvânt un singur sens precis, arată cum se leagă între ele și se încheie cu regulile de build ale jocului, care decid dacă un interior există sau nu.

> Doar fapte verificate. Tot ce nu am putut confirma în datele jocului, în documentația FiveM sau în cod rulat este marcat **încă neverificat**.

## Vocabularul

| Cuvânt | Ce este | Cum îl atingi din Lua |
|---|---|---|
| **IPL** | Un fișier de hartă cu nume, pe care jocul îl încarcă prin streaming. Încărcarea lui adaugă (sau, pentru IPL-urile „remove", elimină) conținut de hartă: o plasare de interior, o fațadă, props, o corecție de LOD. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interior** | Un obiect de runtime pe care jocul îl construiește dintr-o definiție de interior de hartă. Îl referi printr-un **interior id** întreg (un handle). `0` înseamnă „niciunul / exterior". | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Cameră (Room)** | O subdiviziune a unui interior (living, baie). Camerele au un index și un hash de nume în cadrul unui interior. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Un grup cu nume de props, pereți sau mobilier care aparține unui interior și poate fi pornit sau oprit în runtime (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | „Map LOcation" interior: formatul de fișier al unui interior care are camere, portaluri și coliziune proprie. Interioarele Rockstar sunt MLO-uri; la fel și cele pe care le cumperi de la creatorii de hărți. | Nu îl apelezi; îl încarci prin streaming (folderul `stream/` al resursei) |
| **ytyp / archetype** | Un fișier `.ytyp` declară **archetype-uri**: definițiile (nume, model, flag-uri) pe care jocul le folosește pentru a construi obiectele de hartă, inclusiv un MLO. O plasare pe hartă (`.ymap` sau un IPL) trimite apoi la un archetype prin nume. | `GetInteriorLocationAndNamehash` returnează hash-ul numelui de archetype al unui interior |

Manualul de asset-uri FiveM descrie aceeași relație dintre ytyp și archetype din perspectiva creatorului de hărți: un ytyp se creează în instrument, i se adaugă archetype-uri, iar entitățile plasate aleg un archetype după nume ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Cum se leagă

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Perechea „nume de IPL + nume de archetype" de mai sus provine din intrarea `biker.clubhouse.1` din catalogul DisDev IPL (`mpbiker.json`: `ipls.base` și `archetype`), verificată în joc. Datele listei de IPL-uri conțin și numele MLO al fiecărui IPL de plasare (note de proiectare DisDev IPL, §1, sursa D1).

## Interior id față de cameră

**Interior id** identifică întregul interior. O **cameră** există doar în raport cu un interior:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

(Adaptat după exemplul din [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) și `GetInteriorRoomName.md`.)

Camerele contează pentru efectele la nivel de cameră, precum un timecycle modifier: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)`, apoi `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Nu scrie niciodată un interior id direct în cod.** Cercetarea DisDev IPL a citit codul celui mai folosit loader și a găsit id-uri scrise ca literale (`interiorId = 246273`). Id-urile depind de build și de ordinea de încărcare, iar tracker-ul de probleme al loader-ului conține rapoarte despre interioare stricate după build-uri noi ale jocului (issue-urile 183 și 186 ale acelui proiect). Cauza probabilă sunt aceste literale (note de proiectare DisDev IPL, §2.6 punctul 1 și §2.7; „probabilă", nedovedită). Caută id-ul în runtime cu `GetInteriorAtCoords(x, y, z)` și o coordonată aflată în interiorul interiorului (vezi pagina 3).

## De ce unele interioare există fără niciun IPL

Nu orice interior este pornit de un IPL. Două cazuri sunt verificate:

1. **Interioare care fac parte din harta de bază.** Casele celor trei protagoniști, garajul primului și altele nu au niciun IPL de cerut. În catalogul DisDev sunt intrări cu o listă de IPL-uri goală (`"ipls": { "base": [], "byStyle": {} }`) și doar un archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) în `data/basegame.json`. Există din momentul în care lumea este încărcată; entity sets din ele pot fi totuși comutate.
2. **Interioare adăugate de o resursă MLO personalizată.** O resursă de hartă care încarcă prin streaming un `.ytyp` și un `.ymap` își creează interiorul fără niciun IPL (nu se află în lista de IPL-uri a jocului). Vezi pagina 5 pentru ce se întâmplă când un astfel de MLO se află acolo unde ar fi un interior din joc.

Invers, o intrare din catalog poate să nu aibă **niciun entity set** și să fie doar IPL-uri (o fațadă, un panou, o corecție de hartă). Codul DisDev tratează acest caz prin faptul că nu cere un handle de interior.

> **Încă neverificat:** regula internă exactă prin care jocul decide când instanțiază un interior dintr-o plasare (distanță, prioritate de streaming). Nu este documentată în sursele noastre; comportamentul observat este pe pagina 2.

## Cerințe de build: `minBuild`, Legacy și Enhanced

Fiecare DLC adaugă interioare. Un server FiveM alege build-ul jocului cu care rulează clienții prin `sv_enforceGameBuild`, iar „fiecare build include tot conținutul și toate modificările build-urilor de dinainte" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Deci un interior introdus de un pachet cere **cel puțin** build-ul acelui pachet:

| `sv_enforceGameBuild` | Pachet | Nume comercial |
|---|---|---|
| 1 | base | Jocul de bază fără niciun DLC |
| 1604 | mpchristmas2018 | Arena War (și toate pachetele dinainte) |
| 2060 | mpsum | Summer Special (inclusiv conținutul cazinoului și al jafului de la cazinou) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (fără nume în tabelul FiveM) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Sursă: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` listează și 3323 și 3788 printre valorile posibile din FiveM ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)), dar acestea nu sunt opțiuni pentru `sv_enforceGameBuild` în acel tabel. Valoarea 3717, văzută în unele dump-uri de date și într-un comentariu din manifestul unui loader, nu este o opțiune de server (note de proiectare DisDev IPL, §3).

Cum citești build-ul într-un script:

| Parte | Apel | Rezultat |
|---|---|---|
| Client | `GetGameBuildNumber()` | Build-ul care rulează. Compară cu `>=`: există build-uri interne mai mari decât cele publice (note de cercetare DisDev IPL, §3). |
| Server | `GetGameBuildNumber()` | Întotdeauna `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Citește în schimb convar-ul: `GetConvarInt('sv_enforceGameBuild', 0)`, unde `0` sau nesetat înseamnă build-ul implicit al FiveM (1604 în `shared/build.lua` din DisDev IPL). |

`GetConvarInt` este documentat în [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2).

### Legacy față de Enhanced

FiveM pentru GTA V Enhanced suportă doar ultimul build (The Kortz Center Heist la momentul scrierii); acel build se încarcă implicit, iar `sv_enforceGameBuild 1` încarcă jocul de bază fără DLC. Build-urile mai vechi din tabel se aplică doar la Legacy ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), „Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Pentru interioare asta înseamnă: pe Enhanced, fiecare interior din ultimul build este disponibil, iar o resursă poate livra fișiere streamed doar pentru Enhanced într-un folder `stream_enhanced`, care înlocuiește `stream` pe clienții Enhanced (`legacy-vs-enhanced.md`, „stream_enhanced Folder").

**În sursele noastre nu există un native oficial „este acest client Enhanced?".** DisDev IPL îl detectează pe client întrebând dacă un model care există doar în pachetul Enhanced se află în datele jocului:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` este documentat în [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641). Serverul nu poate vedea fișierele de joc ale clientului, deci presupune Legacy și lasă fiecare client să sară peste ce nu poate afișa.

> **Încă neverificat:** confirmă cu un client Enhanced real că `s95` este în continuare cea mai bună sondă pentru ultimul build; DisDev IPL nu a raportat încă un interior doar pentru Enhanced (note de cercetare DisDev IPL, §4).

## Greșeli frecvente

- **Tratarea „interiorului" și a „IPL-ului" ca fiind același lucru.** Un IPL poate fi doar o fațadă sau o corecție; un interior poate exista fără IPL.
- **Scrierea directă în cod a unui interior id** copiat dintr-o listă de coordonate sau din alt script. Caută-l din coordonate în runtime.
- **Cererea unui interior DLC pe un build care nu îl are.** Verifică mai întâi build-ul. `GetInteriorAtCoords` returnează `0` când nu există interior la coordonate ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); testează mereu `0` înainte de a folosi handle-ul.
- **Apelarea `GetGameBuildNumber()` pe server** și concluzia „build 0".
- **Compararea build-ului cu `==`.** Folosește `>=`.
- **Presupunerea că un MLO personalizat și interiorul din joc pot împărți același loc.** Nu pot; vezi pagina 5.

## Surse

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- Sursa DisDev IPL (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) și notele de proiectare DisDev IPL
