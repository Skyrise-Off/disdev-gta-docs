---
title: "Wapens"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Slagwapens"
    url: "/nl/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 wapens"
    icon: "sword"
  - title: "Pistolen"
    url: "/nl/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 wapens"
    icon: "crosshair"
  - title: "Machinepistolen"
    url: "/nl/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 wapens"
    icon: "bolt"
  - title: "Aanvalsgeweren"
    url: "/nl/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 wapens"
    icon: "target"
  - title: "Shotguns"
    url: "/nl/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 wapens"
    icon: "circle-dot"
  - title: "Sluipschuttersgeweren"
    url: "/nl/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 wapens"
    icon: "focus-2"
  - title: "Machinegeweren"
    url: "/nl/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 wapens"
    icon: "dots"
  - title: "Zware wapens"
    url: "/nl/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 wapens"
    icon: "rocket"
  - title: "Werpwapens"
    url: "/nl/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 wapens"
    icon: "bomb"
  - title: "Overig"
    url: "/nl/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 wapens"
    icon: "tool"
permalink: "/nl/gta-v/weapons/"
icon: "crosshair"
description: "Alle 113 wapens van de game, per categorie, en hun fabrikanten."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Wapens

Alle 113 wapens van de game, per categorie, en hun fabrikanten.

{% include cards.html items=page.cards %}

## Fabrikanten

{% include cards.html items=site.data.weapon_manufacturers_nl size="small" %}

Directe link naar een wapen: `<category>.md#<hash in lower case>` (bijv. [Pistol](pistols.md#weapon_pistol)). De parachute staat niet in de wapenlijst van de FiveM-documentatie.

[Alle onderdelen →](components.md)

Bronnen: [FiveM-documentatie, wapens](https://docs.fivem.net/docs/game-references/weapon-models/) (namen, hashes, modellen, DLC, afbeeldingen; Rockstar Games); fabrikanten: categorieën “Weapons manufactured by …” van de [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Geraadpleegd op 2026-12-12.
