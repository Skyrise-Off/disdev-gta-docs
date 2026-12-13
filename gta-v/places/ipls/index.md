---
title: "IPLs"
parent: "Places"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPLs with a known purpose"
    url: "/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Base game"
    url: "/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Base game title updates"
    url: "/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Other updates"
    url: "/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
icon: "list-details"
lang: "en"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPLs

An IPL (item placement list) is a block of the map that the game loads or unloads as a whole: building states, interiors, mission props, DLC areas. Here are the 895 IPLs of the game data, with their position, the interior (MLO) they hold and the DLC pack that adds them.

## Load and unload an IPL

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`) loads an IPL, `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`) unloads it and `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`) tells whether it is loaded. All three take the IPL name as a string. Example on the client side:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- The game data does not say which IPLs the game loads at start: check with `IsIplActive` before relying on one.
- Many IPLs come in states of the same place (normal, damaged, boarded…): load one and remove the others.
- IPLs added by an update need that DLC pack on the server (on FiveM: the matching `sv_enforceGameBuild`).
- *Position* is the centre of the IPL given by the game data, rounded to two decimals.

## Browse the IPLs

{% include cards.html items=page.cards size="small" %}

Sources: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, game update v3717); update names matched through the DLC packs of the vehicles; natives: [FiveM native reference](https://docs.fivem.net/natives/). Consulted on 2026-12-13.
