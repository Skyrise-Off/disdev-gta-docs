---
title: "IPL"
parent: "Místa"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPL se známým účelem"
    url: "/cs/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Základní hra"
    url: "/cs/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Aktualizace základní hry"
    url: "/cs/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/cs/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/cs/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/cs/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/cs/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/cs/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/cs/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/cs/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/cs/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/cs/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/cs/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/cs/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/cs/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/cs/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/cs/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/cs/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/cs/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/cs/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/cs/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Další aktualizace"
    url: "/cs/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
permalink: "/cs/gta-v/places/ipls/"
icon: "list-details"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL

IPL (item placement list) je blok mapy, který hra načte nebo uvolní celý: stavy budov, interiéry, rekvizity misí, oblasti DLC. Zde je 895 IPL z herních dat s pozicí, interiérem (MLO), který obsahují, a balíčkem DLC, který je přidává.

## Načtení a uvolnění IPL

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`), `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`), `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`). První native načte IPL, druhá ho uvolní a třetí řekne, zda je načtený. Všechny tři berou název IPL jako text. Příklad na straně klienta:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- Herní data neříkají, které IPL hra načítá při startu: než se na nějaký spolehnete, ověřte to přes `IsIplActive`.
- Mnoho IPL jsou stavy téhož místa (normální, poškozené, zabedněné…): jeden načtěte a ostatní odstraňte.
- IPL z aktualizace vyžadují na serveru daný balíček DLC (na FiveM: odpovídající `sv_enforceGameBuild`).
- *Pozice* je střed IPL podle herních dat, zaokrouhlený na dvě desetinná místa.

## Procházet IPL

{% include cards.html items=page.cards size="small" %}

Zdroje: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, v3717); názvy aktualizací přiřazené přes balíčky DLC vozidel; natives: [FiveM native reference](https://docs.fivem.net/natives/). Navštíveno 2026-12-13.
