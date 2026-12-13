---
title: "IPL"
parent: "Locuri"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPL cu rol cunoscut"
    url: "/ro/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Jocul de bază"
    url: "/ro/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Actualizări ale jocului de bază"
    url: "/ro/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/ro/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/ro/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/ro/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/ro/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/ro/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/ro/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/ro/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/ro/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/ro/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/ro/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/ro/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/ro/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/ro/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/ro/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/ro/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/ro/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/ro/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/ro/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Alte actualizări"
    url: "/ro/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
permalink: "/ro/gta-v/places/ipls/"
icon: "list-details"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL

Un IPL (item placement list) este un bloc al hărții pe care jocul îl încarcă sau îl descarcă dintr-odată: stări ale clădirilor, interioare, recuzită de misiuni, zone DLC. Iată cele 895 IPL din datele jocului, cu poziția, interiorul (MLO) pe care îl conțin și pachetul DLC care le adaugă.

## Încărcarea și descărcarea unui IPL

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`), `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`), `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`). Prima native încarcă un IPL, a doua îl descarcă, iar a treia spune dacă e încărcat. Toate trei primesc numele IPL-ului ca text. Exemplu pe partea de client:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- Datele jocului nu spun ce IPL încarcă jocul la pornire: verifică cu `IsIplActive` înainte să te bazezi pe unul.
- Multe IPL sunt stări ale aceluiași loc (normal, avariat, bătut în scânduri…): încarcă unul și scoate-le pe celelalte.
- IPL-urile unei actualizări cer acel pachet DLC pe server (pe FiveM: `sv_enforceGameBuild` potrivit).
- *Poziția* este centrul IPL-ului după datele jocului, rotunjit la două zecimale.

## Răsfoiește IPL-urile

{% include cards.html items=page.cards size="small" %}

Surse: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, v3717); numele actualizărilor găsite prin pachetele DLC ale vehiculelor; natives: [FiveM native reference](https://docs.fivem.net/natives/). Consultat la 2026-12-13.
