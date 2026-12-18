---
title: "Broń"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Broń biała"
    url: "/pl/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 broni"
    icon: "sword"
  - title: "Pistolety"
    url: "/pl/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 broni"
    icon: "crosshair"
  - title: "Pistolety maszynowe"
    url: "/pl/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 broni"
    icon: "bolt"
  - title: "Karabiny szturmowe"
    url: "/pl/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 broni"
    icon: "target"
  - title: "Strzelby"
    url: "/pl/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 broni"
    icon: "circle-dot"
  - title: "Karabiny snajperskie"
    url: "/pl/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 broni"
    icon: "focus-2"
  - title: "Karabiny maszynowe"
    url: "/pl/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 broni"
    icon: "dots"
  - title: "Broń ciężka"
    url: "/pl/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 broni"
    icon: "rocket"
  - title: "Broń miotana"
    url: "/pl/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 broni"
    icon: "bomb"
  - title: "Różne"
    url: "/pl/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 broni"
    icon: "tool"
permalink: "/pl/gta-v/weapons/"
icon: "crosshair"
description: "Cała broń w grze (113), według kategorii, oraz jej producenci."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Broń

Cała broń w grze (113), według kategorii, oraz jej producenci.

{% include cards.html items=page.cards %}

## Producenci

{% include cards.html items=site.data.weapon_manufacturers_pl size="small" %}

Bezpośredni link do broni: `<category>.md#<hash in lower case>` (np. [Pistol](pistols.md#weapon_pistol)). Spadochronu nie ma na liście broni w dokumentacji FiveM.

[Wszystkie komponenty →](components.md)

Źródła: [dokumentacja FiveM, broń](https://docs.fivem.net/docs/game-references/weapon-models/) (nazwy, hashe, modele, DLC, obrazy; Rockstar Games); producenci: kategorie „Weapons manufactured by …” na [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Sprawdzono 2026-12-12.
