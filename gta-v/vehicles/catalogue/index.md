---
title: "Vehicle catalogue"
parent: "Vehicles"
grand_parent: "GTA V"
nav_order: 1
has_children: true
has_toc: false
cards:
  - title: "Compacts"
    url: "/gta-v/vehicles/catalogue/compacts.html"
    image: "https://docs.fivem.net/vehicles/issi2.webp"
    fit: "contain"
    badge: "18 vehicles"
    icon: "car"
  - title: "Sedans"
    url: "/gta-v/vehicles/catalogue/sedans.html"
    image: "https://docs.fivem.net/vehicles/schafter2.webp"
    fit: "contain"
    badge: "47 vehicles"
    icon: "car"
  - title: "SUVs"
    url: "/gta-v/vehicles/catalogue/suvs.html"
    image: "https://docs.fivem.net/vehicles/baller.webp"
    fit: "contain"
    badge: "49 vehicles"
    icon: "car-suv"
  - title: "Coupes"
    url: "/gta-v/vehicles/catalogue/coupes.html"
    image: "https://docs.fivem.net/vehicles/zion.webp"
    fit: "contain"
    badge: "21 vehicles"
    icon: "car"
  - title: "Muscle"
    url: "/gta-v/vehicles/catalogue/muscle.html"
    image: "https://docs.fivem.net/vehicles/dominator.webp"
    fit: "contain"
    badge: "96 vehicles"
    icon: "car"
  - title: "Sports Classics"
    url: "/gta-v/vehicles/catalogue/sports-classics.html"
    image: "https://docs.fivem.net/vehicles/ztype.webp"
    fit: "contain"
    badge: "54 vehicles"
    icon: "car"
  - title: "Sports"
    url: "/gta-v/vehicles/catalogue/sports.html"
    image: "https://docs.fivem.net/vehicles/elegy2.webp"
    fit: "contain"
    badge: "123 vehicles"
    icon: "car"
  - title: "Super"
    url: "/gta-v/vehicles/catalogue/super.html"
    image: "https://docs.fivem.net/vehicles/adder.webp"
    fit: "contain"
    badge: "63 vehicles"
    icon: "car"
  - title: "Motorcycles"
    url: "/gta-v/vehicles/catalogue/motorcycles.html"
    image: "https://docs.fivem.net/vehicles/bati.webp"
    fit: "contain"
    badge: "59 vehicles"
    icon: "motorbike"
  - title: "Off-road"
    url: "/gta-v/vehicles/catalogue/off-road.html"
    image: "https://docs.fivem.net/vehicles/sandking.webp"
    fit: "contain"
    badge: "70 vehicles"
    icon: "car-4wd"
  - title: "Industrial"
    url: "/gta-v/vehicles/catalogue/industrial.html"
    image: "https://docs.fivem.net/vehicles/dump.webp"
    fit: "contain"
    badge: "12 vehicles"
    icon: "bulldozer"
  - title: "Utility"
    url: "/gta-v/vehicles/catalogue/utility.html"
    image: "https://docs.fivem.net/vehicles/tractor2.webp"
    fit: "contain"
    badge: "52 vehicles"
    icon: "tractor"
  - title: "Vans"
    url: "/gta-v/vehicles/catalogue/vans.html"
    image: "https://docs.fivem.net/vehicles/burrito.webp"
    fit: "contain"
    badge: "41 vehicles"
    icon: "truck-delivery"
  - title: "Cycles"
    url: "/gta-v/vehicles/catalogue/cycles.html"
    image: "https://docs.fivem.net/vehicles/bmx.webp"
    fit: "contain"
    badge: "9 vehicles"
    icon: "bike"
  - title: "Boats"
    url: "/gta-v/vehicles/catalogue/boats.html"
    image: "https://docs.fivem.net/vehicles/jetmax.webp"
    fit: "contain"
    badge: "26 vehicles"
    icon: "sailboat"
  - title: "Helicopters"
    url: "/gta-v/vehicles/catalogue/helicopters.html"
    image: "https://docs.fivem.net/vehicles/maverick.webp"
    fit: "contain"
    badge: "31 vehicles"
    icon: "helicopter"
  - title: "Planes"
    url: "/gta-v/vehicles/catalogue/planes.html"
    image: "https://docs.fivem.net/vehicles/luxor.webp"
    fit: "contain"
    badge: "46 vehicles"
    icon: "plane"
  - title: "Service"
    url: "/gta-v/vehicles/catalogue/service.html"
    image: "https://docs.fivem.net/vehicles/bus.webp"
    fit: "contain"
    badge: "14 vehicles"
    icon: "bus"
  - title: "Emergency"
    url: "/gta-v/vehicles/catalogue/emergency.html"
    image: "https://docs.fivem.net/vehicles/police.webp"
    fit: "contain"
    badge: "34 vehicles"
    icon: "ambulance"
  - title: "Military"
    url: "/gta-v/vehicles/catalogue/military.html"
    image: "https://docs.fivem.net/vehicles/rhino.webp"
    fit: "contain"
    badge: "17 vehicles"
    icon: "tank"
  - title: "Commercial"
    url: "/gta-v/vehicles/catalogue/commercial.html"
    image: "https://docs.fivem.net/vehicles/phantom.webp"
    fit: "contain"
    badge: "24 vehicles"
    icon: "truck"
  - title: "Trains"
    url: "/gta-v/vehicles/catalogue/trains.html"
    image: "https://docs.fivem.net/vehicles/freight.webp"
    fit: "contain"
    badge: "11 vehicles"
    icon: "train"
  - title: "Open Wheel"
    url: "/gta-v/vehicles/catalogue/open-wheel.html"
    image: "https://docs.fivem.net/vehicles/openwheel1.webp"
    fit: "contain"
    badge: "4 vehicles"
    icon: "steering-wheel"
icon: "layout-grid"
description: "All 921 vehicles of the game, one page per class. Each vehicle shows its picture, display name, model name, hash, DLC and brand."
lang: "en"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Vehicle catalogue

All 921 vehicles of the game, one page per class. Each vehicle shows its picture, display name, model name, hash, DLC and brand.

{% include cards.html items=page.cards %}

The 156 vehicles without a brand are in their class with the label « No brand ». Direct link to a vehicle: `<class>.md#<model name>`.

## Trunk facts

- **Trunk**: where the trunk is (front, rear, front and rear, none). « Unknown » when no source settles it: we never guess.
- **Sources**: in-game observation; the flags `FLAG_BOOT_IN_FRONT` and `FLAG_FRONT_BOOT` (trunk at the front) and `FLAG_NO_BOOT` (no trunk at the rear, cars only) of the game data; the vehicle type (motorcycles and bicycles have no trunk; aircraft, boats, trains and trailers are not concerned). Measured in game (build 3889): position of the `boot`, `bonnet` and `engine` bones and of the rear cargo doors.
- The data file [`vehicles.json`](https://github.com/Skyrise-Off/disdev-gta-docs/blob/main/tools/build/data/vehicles.json) gives each vehicle a `trunk` field for scripts: `location`, `front`, `rear` (`null` = unknown), the opening lids of the model (`lids`: bones `bonnet`, `boot`, `boot2`), the boot flags and the sources.

## Expanded & Enhanced only

These vehicles exist only in GTA V Expanded & Enhanced Edition. They are in the game data (DLC pack `mpg9ec`) but do not spawn on a FiveM Legacy server, whatever its game build (checked on build 3889): [Arbiter GT](muscle.md#arbitergt) (`arbitergt`), [Astron Custom](suvs.md#astron2) (`astron2`), [Cyclone II](super.md#cyclone2) (`cyclone2`), [S95](sports.md#s95) (`s95`), [Weaponized Ignus](super.md#ignus2) (`ignus2`).

## Energy

Each card gives the energy of the vehicle: **Electric** when the game data flags the model `FLAG_IS_ELECTRIC` (26 vehicles), **No engine** for bicycles, trailers and train cars (45), **Petrol** for every other vehicle (850). Scripts read the `fuel` field of `vehicles.json` (`electric`, `petrol` or `none`).

Electric vehicles: [Airtug](utility.md#airtug) (`airtug`), [Buffalo EVX](muscle.md#buffalo5) (`buffalo5`), [Caddy](utility.md#caddy) (`caddy`), [Caddy](utility.md#caddy2) (`caddy2`), [Caddy](utility.md#caddy3) (`caddy3`), [Cyclone](super.md#cyclone) (`cyclone`), [Cyclone II](super.md#cyclone2) (`cyclone2`), [Freight Train](trains.md#metrotrain) (`metrotrain`), [I-Wagen](suvs.md#iwagen) (`iwagen`), [Imorgon](sports.md#imorgon) (`imorgon`), [Inductor](cycles.md#inductor) (`inductor`), [Invade and Persuade Tank](military.md#minitank) (`minitank`), [Khamelion](sports.md#khamelion) (`khamelion`), [La Coureuse](sports.md#coureur) (`coureur`), [Neon](sports.md#neon) (`neon`), [Omnis e-GT](sports.md#omnisegt) (`omnisegt`), [Powersurge](motorcycles.md#powersurge) (`powersurge`), [Raiden](sports.md#raiden) (`raiden`), [RC Bandito](off-road.md#rcbandito) (`rcbandito`), [Rocket Voltic](super.md#voltic2) (`voltic2`), [Surge](sedans.md#surge) (`surge`), [Tezeract](super.md#tezeract) (`tezeract`), [Virtue](super.md#virtue) (`virtue`), [Vivanite](suvs.md#vivanite) (`vivanite`), [Vivanite](service.md#vivanite2) (`vivanite2`), [Voltic](super.md#voltic) (`voltic`).

Sources: game vehicle list; display names, hashes, DLC and pictures from the [FiveM documentation](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/) (Rockstar Games). Consulted on 2026-12-12.
