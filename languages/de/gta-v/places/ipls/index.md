---
title: "IPLs"
parent: "Orte"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPLs mit bekanntem Zweck"
    url: "/de/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Basisspiel"
    url: "/de/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Titel-Updates des Basisspiels"
    url: "/de/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/de/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/de/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/de/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/de/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/de/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/de/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/de/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/de/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/de/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/de/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/de/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/de/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/de/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/de/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/de/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/de/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/de/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/de/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Weitere Updates"
    url: "/de/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
permalink: "/de/gta-v/places/ipls/"
icon: "list-details"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPLs

Ein IPL (item placement list) ist ein Kartenblock, den das Spiel als Ganzes lädt oder entlädt: Gebäudezustände, Innenräume, Missionsrequisiten, DLC-Bereiche. Hier sind die 895 IPLs der Spieldaten mit Position, enthaltenem Innenraum (MLO) und dem DLC-Paket, das sie hinzufügt.

## Ein IPL laden und entladen

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`), `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`), `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`). Die erste Native lädt ein IPL, die zweite entlädt es, die dritte sagt, ob es geladen ist. Alle drei nehmen den IPL-Namen als Text. Beispiel auf der Client-Seite:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- Die Spieldaten sagen nicht, welche IPLs das Spiel beim Start lädt: Prüfen Sie mit `IsIplActive`, bevor Sie sich auf eines verlassen.
- Viele IPLs sind Zustände desselben Orts (normal, beschädigt, vernagelt…): Laden Sie einen und entfernen Sie die anderen.
- IPLs eines Updates brauchen dieses DLC-Paket auf dem Server (bei FiveM: das passende `sv_enforceGameBuild`).
- *Position* ist der Mittelpunkt des IPL laut Spieldaten, auf zwei Nachkommastellen gerundet.

## IPLs durchsuchen

{% include cards.html items=page.cards size="small" %}

Quellen: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, v3717); Update-Namen über die DLC-Pakete der Fahrzeuge zugeordnet; Natives: [FiveM native reference](https://docs.fivem.net/natives/). Abgerufen am 2026-12-13.
