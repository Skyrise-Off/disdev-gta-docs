---
title: "Asset Escrow"
parent: "Bases de FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/fr/fivem/basics/asset-escrow.html"
description: "L'Asset Escrow est la protection de Cfx pour les ressources payantes : le code est chiffré et un serveur qui ne possède pas l'asset ne peut pas le démarrer…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

L'Asset Escrow est la protection de Cfx pour les ressources payantes : le code est chiffré et un serveur qui ne possède pas l'asset ne peut pas le démarrer (console : « You lack the required entitlement »).

- **Chiffré :** les fichiers Lua et les modèles YFT, YDD et YDR. Les fichiers NUI ne sont pas chiffrés.
- **Laissé ouvert :** `fxmanifest.lua`, les fichiers non Lua et chaque chemin listé dans `escrow_ignore` (fichiers seuls ou jokers comme `'stream/**/*.yft'`).
- **Envoi :** sur portal.cfx.re, créez un asset depuis un zip (1 Go maximum) ; un nouvel envoi remplace la version pour les prochains téléchargements.
- **Vente :** par un paquet Tebex qui livre l'asset ; l'acheteur le reçoit sur son compte Cfx et par e-mail. Un asset ne se transfère pas à un autre compte ; un asset par abonnement s'arrête avec l'abonnement.
- Obfusquer le code en plus n'est pas nécessaire. L'Escrow n'est pas encore disponible sur FiveM pour GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Sources: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consulté le 2026-12-13.</small>
