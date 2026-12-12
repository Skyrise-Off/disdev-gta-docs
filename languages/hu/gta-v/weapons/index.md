---
title: "Fegyverek"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Közelharci"
    url: "/hu/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 fegyver"
  - title: "Pisztolyok"
    url: "/hu/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 fegyver"
  - title: "Géppisztolyok"
    url: "/hu/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 fegyver"
  - title: "Gépkarabélyok"
    url: "/hu/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 fegyver"
  - title: "Sörétes puskák"
    url: "/hu/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 fegyver"
  - title: "Mesterlövészpuskák"
    url: "/hu/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 fegyver"
  - title: "Géppuskák"
    url: "/hu/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 fegyver"
  - title: "Nehézfegyverek"
    url: "/hu/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 fegyver"
  - title: "Dobófegyverek"
    url: "/hu/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 fegyver"
  - title: "Egyéb"
    url: "/hu/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 fegyver"
permalink: "/hu/gta-v/weapons/"
lang: "hu"
generated: true
---

# Fegyverek

A játék összes fegyvere (113) kategóriánként, és gyártóik.

{% include cards.html items=page.cards %}

## Gyártók

{% include cards.html items=site.data.weapon_manufacturers_hu size="small" %}

Közvetlen link egy fegyverhez: `<category>.md#<hash in lower case>` (pl. [Pistol](pistols.md#weapon_pistol)). Az ejtőernyő nem szerepel a FiveM-dokumentáció fegyverlistáján.

[Összes alkatrész →](components.md)

Források: [FiveM-dokumentáció, fegyverek](https://docs.fivem.net/docs/game-references/weapon-models/) (nevek, hashek, modellek, DLC-k, képek; Rockstar Games); gyártók: a [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers) „Weapons manufactured by …” kategóriái. Megtekintve: 2026-12-12.
