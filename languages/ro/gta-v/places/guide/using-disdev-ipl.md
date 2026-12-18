---
title: "Folosirea DisDev IPL"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 7
permalink: "/ro/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL este o resursă independentă (fără framework, fără dependențe) care încarcă interioarele și stările de hartă din GTA V și GTA Online dintr-un…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Folosirea DisDev IPL

DisDev IPL este o resursă independentă (fără framework, fără dependențe) care încarcă interioarele și stările de hartă din GTA V și GTA Online dintr-un catalog, sincronizează alegerile de stil de pe server și expune un mic set de exporturi. Dacă preferi să nu scrii singur încărcarea, ordinea, detectarea conflictelor și sincronizarea descrise în paginile 2-6, îi poți cere ei să facă munca. Are licență MIT.

Această pagină este o referință rapidă. Lista completă a interioarelor și stilurile și coordonatele fiecăruia se află în documentația depozitului DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Nu livrează niciun fișier de joc: fiecare IPL, interior și entity set se încarcă după nume din jocul propriu al jucătorului. Nu este afiliat și nici susținut de Rockstar Games sau Take-Two Interactive.

## Instalare

1. Pune folderul `disdev-ipl` în `resources`.
2. Adaugă `ensure disdev-ipl` în `server.cfg`, **după ce ai oprit orice alt loader de IPL-uri** (pagina 5).
3. Pornește serverul. Consola afișează o singură linie, de exemplu `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Nu este nevoie de nimic altceva. `config.lua` opțional conține grupurile de încărcat (`world`, `online`, `northyankton`, `cayoperico`), alegerile pe interior, o listă de interioare care nu sunt atinse niciodată, persistența și panourile. O comandă de consolă a serverului, `ipl`, schimbă stilurile pentru toți și le păstrează după un restart (ACE `command.ipl`).

## Id-uri de interior

Interioarele se adresează printr-un id șir din catalog, precum `executive.office.arcadius` sau `biker.clubhouse.1`. Le listezi din cod:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exporturi de server

| Export | Returnează |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, sau `false, reason, detail` |
| `GetStyle(id)` | alegerile efective, sau `nil, reason` |
| `ResetStyle(id)` | `true`, sau `false, reason` |
| `SetEnabled(id, state)` | `true`, sau `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, sau `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, sau `false, reason, detail` (`choices` nil șterge vederea) |
| `ListInteriors(filter?)` | listă de `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | intrarea din catalog plus starea curentă, sau `nil, reason` |

`choices` acceptă câmpurile `style`, `tint`, `tints`, `variants`, `options` și `sign` (orice alt câmp este refuzat). `options` este `{ name = boolean }` folosind numele opțiunilor din intrarea de catalog a interiorului (pentru biroul Arcadius: `chairs`, `booze`, `cash_01` la `cash_24`, `swag_art`...). `sign` este text simplu pe interioarele care au un panou. `opts.persist = false` ține o schimbare în afara stării salvate.

Motive returnate la eșec: `unknown_interior`, `invalid_choice`, `needs_build` (detaliul este build-ul necesar), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Comportament de știut:

- Fiecare apel este validat; unul invalid nu schimbă nimic.
- Un apel făcut înainte ca resursa să fie gata este pus în coadă și returnează `true, 'queued'` (coada este limitată).
- Evenimentul local de server `disdev-ipl:ready` se declanșează când starea este gata, după fiecare pornire a resursei.
- Un apel care nu schimbă nimic este ignorat; schimbările reale sunt publicate cel mult o dată la 250 ms.
- **Dacă un jucător poate declanșa unul dintre apelurile tale** (un buton, un meniu), limitează-l la tine, de exemplu un apel pe jucător la câteva secunde. Fiecare schimbare reală ajunge la toți jucătorii.
- Textul unui panou este text simplu: `~`, `<` și `>` (coduri de formatare ale jocului) sunt refuzate.

## Exporturi de client

Locale jucătorului.

| Export | Rol |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Previzualizare locală, eliminată când jucătorul părăsește interiorul (cel mult 32 simultan) |
| `GetActive(id)` | Alegerile efective pe acest client, sau `nil, reason` |
| `IsReady(id)` | `true` odată ce interiorul este încărcat și setat |
| `OnReady(id, cb)` | Apelează `cb(interiorHandle)` o singură dată, când interiorul este încărcat și setat |
| `GetInteriorAt(coords)` | Id-ul din catalog al interiorului gestionat la aceste coordonate, sau `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Orice IPL al jocului după nume, cu verificarea build-ului când build-ul este cunoscut |
| `ListInteriors(filter?)` / `GetInterior(id)` | Ca pe server, disponibilitatea verificată față de jocul acestui client |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

Evenimentul local de client `disdev-ipl:applied` (`id`, `choices`) se declanșează la intrare și după fiecare schimbare reală, ca scripturile care plasează obiecte să nu le refacă degeaba.

## Când să o folosești și când nu

Folosește-o dacă ai nevoie de interioare stilizate și sincronizate fără să scrii logica de încărcare. Scrie-ți propria soluție dacă ai nevoie doar de un IPL pe un build și vrei zero dependențe în plus: paginile 2 și 3 sunt suficiente. În ambele cazuri, rulează **un singur** loader de IPL-uri (pagina 5).

## Greșeli frecvente

- **Rularea DisDev IPL împreună cu un alt loader de IPL-uri.** Avertizează, dar nu îl oprește pe celălalt.
- **Apelarea `SetStyle` într-o buclă** sau dintr-un eveniment declanșat de client, fără nicio limită din partea ta.
- **Plasarea props-urilor înainte de `OnReady`** (interiorul poate să nu fie încă încărcat).
- **Presupunerea că interiorul există pe orice build.** Verifică `available` / `reason` din `ListInteriors` sau `GetInterior`.
- **Scrierea directă a id-urilor altui loader.** Folosește id-urile din catalog.

## Surse

Sursa DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
