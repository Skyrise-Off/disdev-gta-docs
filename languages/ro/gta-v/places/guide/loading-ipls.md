---
title: "Încărcarea și eliminarea IPL-urilor"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 2
permalink: "/ro/gta-v/places/guide/loading-ipls.html"
description: "Un IPL se încarcă după nume, de pe client, cu trei native-uri. Partea grea nu sunt apelurile: este să știi care IPL-uri merg împreună, pe care trebuie să le…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Încărcarea și eliminarea IPL-urilor

Un IPL se încarcă după nume, de pe client, cu trei native-uri. Partea grea nu sunt apelurile: este să știi care IPL-uri merg împreună, pe care trebuie să le elimini și cum împiedici mai multe scripturi să se anuleze reciproc. Această pagină acoperă native-urile, ordinea, IPL-urile „remove" care împiedică clădirile vechi să se vadă prin cele noi și ce ne spun scripturile proprii ale jocului.

## Cele trei native-uri

| Native | Semnătură | Parte | Fișier |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Partea (doar client) provine din tabelul de native-uri al cercetării DisDev IPL, verificat în baza de date de native-uri (note de proiectare DisDev IPL, §5; baza de date de native-uri). Paginile din `natives-gta` dau doar numele și un exemplu, deci comportamentul de mai jos este ce fac loader-ele în funcțiune.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Numele de IPL de mai sus este stilul „rich" al biroului Arcadius din `data/mpexecutive.json` din DisDev IPL.

Lucruri pe care native-urile **nu** le fac pentru tine:

- Lista de IPL-uri nu se află în documentație: numele le iei din dump-uri de date. DisDev IPL livrează în catalogul său 895 de nume de IPL adresabile (note de proiectare DisDev IPL, §7.6).
- IPL-ul există doar dacă jocul jucătorului are DLC-ul. Pe un build mai vechi cererea nu face nimic util, deci condiționeaz-o de build (pagina 1).
- Ambele loader-e pe care le-am citit apelează `RequestIpl` pentru fiecare IPL necesar la pornirea clientului și lasă jocul să îl încarce în funcție de distanță. Comentariul DisDev IPL: „requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Ordine și dependențe

Native-urile primesc un singur nume pe rând și nu garantează nicio ordine între plasarea interiorului și fațadă. Ce face codul pe care l-am citit:

1. **Cere toate IPL-urile stării dorite dintr-o singură trecere** (un tabel de nume), apoi lasă jocul să încarce. Niciunul dintre loader-e nu a avut nevoie de `Wait` între apeluri.
2. **Cere o stare, apoi atinge interiorul.** Entity sets și nuanțele se pot seta doar pe un interior care există și este gata. Verifică `IsInteriorReady(interior)` înainte de a le aplica (pagina 3).
3. **Elimină mai întâi, apoi cere înlocuitorul** când două stări se exclud reciproc (vezi mai jos), ca plasarea veche să nu fie niciodată vizibilă odată cu cea nouă.

> **Încă neverificat:** nicio sursă pe care o avem nu spune dacă un `RequestIpl` urmat imediat de un native de interior în același cadru poate eșua. Ambele loader-e evită asta așteptând `IsInteriorReady`. Fă la fel.

### Fără stare: ține evidența a ce ai încărcat

`IsIplActive` este ieftin, iar helper-ul obișnuit este:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Acesta este helper-ul loader-ului folosit de majoritatea serverelor (`lib/common.lua`, funcția `EnableIpl`). DisDev IPL își ține propriul tabel cu ce a cerut și apelează `RemoveIpl` doar pentru numele pe care le-a cerut, plus listele explicite „remove" descrise mai jos. Motivul: dacă două resurse împart lumea, „elimină tot ce seamănă cu al meu" o strică pe cealaltă.

> **Încă neverificat:** nu este documentat dacă apelurile repetate `RequestIpl` pentru un IPL deja încărcat sunt inofensive. Evită-le.

## IPL-uri Remove: clădiri vechi, dubluri și goluri

Unele actualizări de hartă înlocuiesc o clădire. Starea nouă este un IPL, iar starea veche este alte IPL-uri care trebuie **eliminate**, altfel apare geometrie suprapusă (dubluri), pâlpâiri sau interiorul vechi vizibil prin cel nou.

Un exemplu verificat din catalogul DisDev (`data/basegame.json`, intrarea `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Sensul: cere plasarea „remove" și elimină cele două IPL-uri de șantier. Unul mai mare (`data/mp2025_02.json`, intrarea `mansions.villa.vinewood`) cere vila nouă și LOD-urile ei și elimină conacul original, props-urile originale, balustradele originale, obloanele și drumurile originale:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

Regulile pe care le aplică DisDev IPL (`client/apply.lua`, `Apply.iplPlan` și `Apply.syncIpls`):

- un IPL dorit de orice stare activă nu este niciodată eliminat de alta (cel dorit câștigă);
- un IPL listat în `remove` este eliminat doar cât timp interiorul lui este activ și este **cerut din nou** când interiorul este oprit;
- IPL-urile celorlalte stări exclusive ale aceluiași loc sunt eliminate dacă sunt încărcate (`exclusiveWith`), deci un loc nu are niciodată două stări simultan.

### Schimbul IPL-ului „generic" (goluri de LOD)

Unele vile au un IPL „generic" care trebuie eliminat cât timp jucătorul este aproape, altfel LOD-urile se strică. Un loader îl elimină când jucătorul este la mai puțin de 200 m și îl cere din nou dincolo de această distanță. Este o regulă scrisă de mână (`client/specials.lua`, eticheta `mansionGenericSwap`; celălalt loader are aceeași regulă în `lib/observers/mansionCullHandler.lua`, cu verificare la fiecare 1000 ms). Se verifică doar la un tick lent, nu la fiecare cadru.

## Ce fac scripturile proprii ale jocului

Am citit scripturi de joc decompilate doar pentru fapte (nu s-a copiat niciun cod). Fapte verificate relevante pentru încărcare:

- Scripturile jocului care rulează interioarele (de exemplu `am_mp_biker_warehouse` pentru laboratoarele de motocicliști) comută **entity sets** pe interior și adaugă timecycle-uri de cameră; etapele plantei de canabis sunt **cumulative** (etapa 1, apoi 1 și 2, apoi 1 la 3) (note de proiectare DisDev IPL, §6.1, din documentația FiveM).
- Jocul desenează numele organizațiilor și ale cluburilor cu filme scaleform pe render targets (pagina 4), în scripturi precum `am_mp_property_int` (antetul `client/signage.lua`).

> **Încă neverificat:** ce IPL-uri cere sau elimină scriptul freemode la începutul sesiunii și în ce ordine. Nu am extras această listă din scripturile decompilate (fișierele sunt foarte mari; vezi notele de cercetare DisDev IPL, §1 „Limite de cette session"). Nu te baza pe nicio afirmație despre asta până nu este citită.

## Greșeli frecvente

- **Două resurse care încarcă aceleași IPL-uri** (un loader clasic plus al tău). Se bat între ele: una elimină ce cere cealaltă. Rulează o singură resursă IPL (pagina 5).
- **Eliminarea unui IPL pe care nu l-ai cerut**, ceea ce strică o altă resursă sau IPL-urile de corecție ale hărții.
- **Uitarea listei remove a unui înlocuitor**, apoi vederea unei clădiri duble sau a fațadei originale prin cea nouă.
- **Cererea unui IPL pe un build care nu îl are**, apoi depanarea unui interior „gol" (pagina 5).
- **Nerestituirea unei stări exclusive**: schimbarea stilului unui birou doar prin cererea noului IPL lasă încărcat IPL-ul vechi. Elimină mai întâi IPL-ul stilului vechi.
- **Încărcarea tuturor pentru fiecare jucător**, inclusiv scene îndepărtate (North Yankton, insula Cayo Perico). DisDev IPL le ține oprite implicit (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Surse

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Note de proiectare DisDev IPL
- Sursa DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, formatul catalogului DisDev IPL
- `bob74_ipl` (MIT, doar citit): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- documentația FiveM
