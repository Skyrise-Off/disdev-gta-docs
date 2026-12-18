---
title: "Armes"
parent: "GTA V"
nav_order: 3
has_children: true
has_toc: false
cards:
  - title: "Mêlée"
    url: "/fr/gta-v/weapons/melee.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_BAT.png"
    fit: "contain"
    text: "Melee, Unarmed"
    badge: "20 armes"
    icon: "sword"
  - title: "Pistolets"
    url: "/fr/gta-v/weapons/pistols.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PISTOL.png"
    fit: "contain"
    text: "Pistol, Stun gun"
    badge: "21 armes"
    icon: "crosshair"
  - title: "Mitraillettes"
    url: "/fr/gta-v/weapons/smgs.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_SMG.png"
    fit: "contain"
    text: "SMG"
    badge: "8 armes"
    icon: "bolt"
  - title: "Fusils d'assaut"
    url: "/fr/gta-v/weapons/assault-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_CARBINERIFLE.png"
    fit: "contain"
    text: "Rifle"
    badge: "14 armes"
    icon: "target"
  - title: "Fusils à pompe"
    url: "/fr/gta-v/weapons/shotguns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PUMPSHOTGUN.png"
    fit: "contain"
    text: "Shotgun"
    badge: "9 armes"
    icon: "circle-dot"
  - title: "Fusils de précision"
    url: "/fr/gta-v/weapons/sniper-rifles.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_HEAVYSNIPER.png"
    fit: "contain"
    text: "Sniper"
    badge: "7 armes"
    icon: "focus-2"
  - title: "Mitrailleuses"
    url: "/fr/gta-v/weapons/machine-guns.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_COMBATMG.png"
    fit: "contain"
    text: "Machine gun"
    badge: "5 armes"
    icon: "dots"
  - title: "Armes lourdes"
    url: "/fr/gta-v/weapons/heavy.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_RPG.png"
    fit: "contain"
    text: "Heavy"
    badge: "12 armes"
    icon: "rocket"
  - title: "Projectiles"
    url: "/fr/gta-v/weapons/thrown.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_GRENADE.png"
    fit: "contain"
    text: "Thrown"
    badge: "11 armes"
    icon: "bomb"
  - title: "Divers"
    url: "/fr/gta-v/weapons/misc.html"
    image: "https://docs-backend.fivem.net/weapons/WEAPON_PETROLCAN.png"
    fit: "contain"
    text: "Petrol can, Fire extinguisher, Hacking device, Metal detector"
    badge: "6 armes"
    icon: "tool"
permalink: "/fr/gta-v/weapons/"
icon: "crosshair"
description: "Les 113 armes du jeu, par catégorie, et leurs fabricants."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Armes

Les 113 armes du jeu, par catégorie, et leurs fabricants.

{% include cards.html items=page.cards %}

## Fabricants

{% include cards.html items=site.data.weapon_manufacturers_fr size="small" %}

Lien direct vers une arme : `<catégorie>.md#<hash en minuscules>` (ex. [Pistol](pistols.md#weapon_pistol)). Le parachute n'est pas dans la liste des armes de la documentation FiveM.

[Tous les composants →](components.md)

Sources : [documentation FiveM, armes](https://docs.fivem.net/docs/game-references/weapon-models/) (noms, hash, modèles, DLC, images ; Rockstar Games) ; fabricants : catégories « Weapons manufactured by … » du [GTA Wiki](https://gta.fandom.com/wiki/Category:Weapon_manufacturers). Consulté le 2026-12-12.
