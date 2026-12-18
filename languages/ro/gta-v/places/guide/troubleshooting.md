---
title: "Depanare"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 5
permalink: "/ro/gta-v/places/guide/troubleshooting.html"
description: "Când un interior este negru, gol, fără podea, pâlpâie sau este „amestecat\", cauza este aproape întotdeauna una dintr-o listă scurtă. Această pagină dă mai…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Depanare

Când un interior este negru, gol, fără podea, pâlpâie sau este „amestecat", cauza este aproape întotdeauna una dintr-o listă scurtă. Această pagină dă mai întâi tabelul de simptome, apoi verificările în ordinea în care găsesc cel mai repede cauza.

> Doar cauzele verificate în datele jocului, în documentația FiveM sau în cod rulat sunt prezentate ca fapt. Cauzele plauzibile, dar neconfirmate, spun **probabil**. Lacunele sunt marcate **încă neverificat**.

## Tabel de simptome

| Simptom | Cauză verificată sau probabilă | Verificare | Remediu |
|---|---|---|---|
| Interiorul este **negru sau gol**, fără props | Build-ul jocului este prea vechi pentru acel pachet | `GetGameBuildNumber()` pe client, comparat cu tabelul pachetelor (pagina 1) | Ridică `sv_enforceGameBuild` cel puțin la build-ul pachetului sau ascunde interiorul pe build-uri mai vechi |
| La fel | IPL-ul nu a fost cerut niciodată sau a fost eliminat de alt script | `IsIplActive(name)` în consola F8 | Cere-l; găsește cine îl elimină (vezi „două resurse IPL") |
| La fel | Interiorul încă se încarcă | `IsInteriorReady(interior)` este `false` | Așteaptă și reîncearcă. DisDev IPL reîncearcă la fiecare 250 ms, până la 20 s, cât timp jucătorul este aproape |
| La fel | Ai căutat interiorul la o coordonată greșită | `GetInteriorAtCoords` returnează `0` | Folosește un punct din mijlocul unei camere |
| La fel, doar după o **actualizare a jocului** | Un interior id scris direct în cod nu se mai potrivește | Caută id-uri numerice în codul tău | Caută id-ul în runtime (cauza probabilă a acelorași rapoarte la un alt loader, note de cercetare DisDev IPL, §2.6 punctul 1; probabilă, nedovedită) |
| **Lipsesc props sau mobilierul**, pereți goi | Entity sets nu au fost aplicate sau au fost aplicate înainte ca interiorul să fie gata | `IsInteriorEntitySetActive(interior, set)` | Aplică după `IsInteriorReady`, apoi `RefreshInterior` o singură dată |
| **Două stiluri unul peste altul** | Un grup exclusiv a rămas pe jumătate pornit | Listează seturile active ale grupului | Oprește-le pe celelalte (pagina 3) |
| **Culoare greșită** sau fără nuanță | Setul nu era activ când l-ai colorat, tip greșit transmis sau index în afara intervalului | Numele setului este un șir; indexul este în intervalul interiorului | Activează, apoi `SetInteriorEntitySetColor`, apoi refresh |
| **Gaură în hartă**, podea lipsă, clădiri doar pe jumătate | IPL-urile de corecție ale hărții de bază nu sunt încărcate sau un IPL „remove" a fost aplicat fără înlocuitorul lui | Compară cu lista de corecții de bază a unui loader cunoscut (`gtav/base.lua`, al cărui comentariu din manifest spune „Base IPLs to fix holes") | Încarcă IPL-urile de corecție și de LOD ale pachetului; ține remove și înlocuitorul împreună (pagina 2) |
| **Clădire dublă**, props duplicate, fațada veche vizibilă prin cea nouă | IPL-urile stării originale sunt încă încărcate | `IsIplActive` pentru fiecare IPL al stării vechi | Elimină IPL-urile stării vechi (pagina 2, „IPL-uri Remove") |
| LOD-uri stricate lângă o vilă | IPL-ul „generic" al vilei este încă încărcat când ești aproape | Distanța până la vilă | Elimină-l la mai puțin de aproximativ 200 m, cere-l din nou dincolo (pagina 2) |
| **Fațada pâlpâie** sau ascunde interiorul (agențiile The Contract) | Un model de fațadă acoperă interiorul și trebuie eliminat din randare (cull) | Ești în interior și fațada încă se desenează | `EnableExteriorCullModelThisFrame(model)` și `DisableOcclusionThisFrame()` la fiecare cadru, doar cât timp ești în interior (vezi mai jos) |
| Pâlpâire după schimbarea unui stil | **Probabil:** `RefreshInterior` apelat de multe ori sau o stare veche încă încărcată | Numără apelurile tale la `RefreshInterior` | Un refresh pe lot; elimină mai întâi IPL-ul vechi |
| **Texturi lipsă**, props albe sau fără textură | **Încă neverificat:** nu avem destule dovezi verificate ca să numim o cauză. Rapoartele din tracker-ul unui loader privesc LOD-urile și texturile după build-uri noi (issue-urile 123, 185, 187, 189, 192 ale acelui proiect, note de cercetare DisDev IPL, §2.7) | Este prezent IPL-ul `*_lod` / `*_legacy_fixes` al pachetului? **Probabil** | Încarcă IPL-urile de LOD și de corecție ale pachetului; testează pe build-ul exact |
| Panoul sau ecranul cu nume este **gol** | Render target-ul nu este înregistrat/legat, filmul nu este încărcat sau desenarea se face în afara interiorului | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Urmează rețeta 5 de pe pagina 4 |
| Archetype **DIFFERENT** în panoul de depanare al DisDev IPL | Un MLO personalizat este încărcat în același loc (vezi mai jos) | Linia din panou `archetype <name> - DIFFERENT (custom MLO?)` | Lasă unul dintre ele să dețină locul; DisDev IPL lasă interiorul neatins |
| **Două resurse IPL** rulează | Ambele încarcă și stilizează aceleași interioare și se anulează reciproc | Consola serverului, lista de resurse | Oprește-le pe toate în afară de una (vezi mai jos) |
| Merge pe Legacy, nimic pe **Enhanced** | Conținutul nu este în build-ul Enhanced sau un fișier se află în `stream` | Detectează platforma (pagina 1) | Livrează fișierele doar pentru Enhanced în `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype „DIFFERENT": un MLO personalizat se află peste un interior din joc

Un pachet de hartă își poate încărca propriul interior exact acolo unde se află un interior din joc. Atunci `GetInteriorAtCoords` returnează handle-ul **lor**, iar aplicarea entity sets ale jocului pe el nu face nimic util (sau îl strică).

DisDev IPL verifică archetype-ul interiorului găsit față de cel așteptat:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Când verificarea eșuează, resursa **lasă acel interior neatins** și înapoiază ce încărcase acolo (`client/apply.lua`: `isOurs`, `markConflict`). Dacă archetype-ul unei intrări este necunoscut, verificarea este sărită, deci nu există niciodată o alarmă falsă.

Cum o vezi: panoul de depanare al DisDev IPL (oprit implicit; `setr disdev_ipl_debug true` în `server.cfg`, apoi comanda `/ipldebug`, care cere ACE `command.ipldebug`) afișează id-ul, archetype-ul, hash-ul, seturile active și build-ul și adaugă `DIFFERENT (custom MLO?)` când archetype-ul nu este cel așteptat.

Pentru a face la fel în propriul tău script, notează o singură dată hash-ul de archetype al interiorului din joc (afișează `GetInteriorLocationAndNamehash` în interior, pe un server nemodificat) și compară în runtime. Poți sări peste un interior și după id cu `Config.Disabled` în DisDev IPL.

Combinații tipice în care se întâmplă asta: un MLO de secție de poliție, de dealer auto sau de spital care înlocuiește pe cel din jocul de bază. Tracker-ul unui loader are multe astfel de rapoarte (note de cercetare DisDev IPL, §2.7, „Conflits avec des MLO").

## Două resurse IPL în același timp

Două resurse care cer și elimină amândouă IPL-uri și comută entity sets pentru aceleași interioare își anulează reciproc munca, într-o ordine care depinde de momentul pornirii: rezultatele se schimbă de la un restart la altul.

- DisDev IPL verifică, la pornire și când pornește orice resursă, aceste nume exacte de resurse: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, și afișează avertismentul `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). **Nu** le oprește, iar un folder redenumit nu este detectat. Doar numele `bob74_ipl` a fost verificat ca resursă; celelalte nume sunt luate din liste ale comunității și mai trebuie reverificate (note de cercetare DisDev IPL, §2.8).
- **Fă:** rulează exact un loader de IPL-uri. Scoate-l pe celălalt din `server.cfg` (`ensure`) și repornește.
- O resursă care **depinde** de celălalt loader (una din listă este descrisă ca extensie a `bob74_ipl`) nu poate fi pur și simplu oprită; citește mai întâi notele ei.
- Nu este un loader de IPL-uri, dar este înrudit: orice script care apelează `RemoveIpl` pentru nume pe care le ceri și tu.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) îți spune dacă o altă resursă rulează (`started`, `starting`).

## Build prea vechi

Pe un client cu un build mai vechi, un interior dintr-un pachet mai nou poate să nu existe deloc. DisDev IPL compară `minBuild` al interiorului cu build-ul (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) și:

- nu face nimic pentru acel interior (nicio stare pe jumătate încărcată, nicio eroare Lua);
- raportează o singură dată în consola serverului: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- îl listează ca indisponibil cu motivul `needs_build` (`ListInteriors` și `GetInterior` îl returnează).

Remediu: setează `sv_enforceGameBuild <build>` în `server.cfg` (doar la pornire, „can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) și repornește.

## Cull-ul fațadei (agențiile The Contract și similare)

Când un model de fațadă acoperă un interior, spune-i renderer-ului, la fiecare cadru, cât timp jucătorul este în interior:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Rulează asta într-un thread care există **doar cât timp jucătorul este în** acel interior (pagina 4, rețeta 3). DisDev IPL folosește pentru asta o etichetă `exteriorCull:<model>` pentru fiecare intrare din catalog. Un alt loader rulează aceeași buclă cu `Wait(0)` cât timp jucătorul este în loc, ceea ce este partea de evitat.

> **Încă neverificat:** numele modelelor de fațadă pentru fiecare agenție se află în `data/mpsecurity.json` al DisDev IPL; nu le-am listat aici pentru că sunt valabile doar pentru acel DLC.

## Ordinea rapidă de diagnostic

1. Este build-ul destul de mare? (`GetGameBuildNumber()` pe client)
2. Este IPL-ul activ? (`IsIplActive`)
3. Primești un interior? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Este interiorul corect? (`GetInteriorLocationAndNamehash`, compară hash-ul)
5. Sunt seturile pornite? (`IsInteriorEntitySetActive`)
6. Îl schimbă altă resursă? (lista de resurse; un singur loader)

## Greșeli frecvente

- **Depanarea seturilor înainte de a verifica dacă interiorul este cel corect.**
- **Presupunerea că problema este aceeași pe fiecare client.** Clienții Legacy și Enhanced, precum și clienții pe build-uri diferite, pot diferi.
- **„Repararea" unui conflict încărcând totul de două ori.** Oprește în schimb una dintre cele două resurse.
- **Reducerea la tăcere a erorii în loc să verifici build-ul.** Un pachet lipsă este un fapt de configurare, nu un bug al scriptului.
- **Lăsarea uneltei de depanare pornită** în producție; cea a DisDev IPL este oprită implicit și nu costă nimic când este oprită.

## Surse

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Sursa DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Note de proiectare DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, doar citit): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
