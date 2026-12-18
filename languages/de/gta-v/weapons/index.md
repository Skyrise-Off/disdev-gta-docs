---
title: "Waffen"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Nahkampf"
    url: "/de/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 Waffen"
    icon: "sword"
  - title: "Pistolen"
    url: "/de/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 Waffen"
    icon: "crosshair"
  - title: "Maschinenpistolen"
    url: "/de/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 Waffen"
    icon: "bolt"
  - title: "Sturmgewehre"
    url: "/de/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 Waffen"
    icon: "target"
  - title: "Schrotflinten"
    url: "/de/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 Waffen"
    icon: "circle-dot"
  - title: "Scharfschützengewehre"
    url: "/de/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 Waffen"
    icon: "focus-2"
  - title: "Maschinengewehre"
    url: "/de/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 Waffen"
    icon: "dots"
  - title: "Schwere Waffen"
    url: "/de/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 Waffen"
    icon: "rocket"
  - title: "Wurfwaffen"
    url: "/de/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 Waffen"
    icon: "bomb"
  - title: "Sonstiges"
    url: "/de/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 Waffen"
    icon: "tool"
permalink: "/de/gta-v/weapons/"
icon: "crosshair"
description: "Alle 113 Waffen des Spiels nach Kategorie sowie ihre Hersteller."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Waffen

Alle 113 Waffen des Spiels nach Kategorie sowie ihre Hersteller.

{% include cards.html items=page.cards %}

## Hersteller

{% include cards.html items=site.data.weapon_manufacturers_de size="small" %}

Direktlink zu einer Waffe: `<category>.md#<hash in lower case>` (z. B. [Pistol](pistols.md#weapon_pistol)). Der Fallschirm ist nicht in der Waffenliste der FiveM-Dokumentation.

[Alle Komponenten →](components.md)

Quellen: [FiveM-Dokumentation, Waffen](https://docs.fivem.net/docs/game-references/weapon-models/) (Namen, Hashes, Modelle, DLC, Bilder; Rockstar Games); Hersteller: Kategorien „Weapons manufactured by …“ des [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Abgerufen am 2026-12-12.
