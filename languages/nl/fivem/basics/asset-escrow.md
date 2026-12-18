---
title: "Asset Escrow"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 9
permalink: "/nl/fivem/basics/asset-escrow.html"
description: "Asset Escrow is de bescherming van Cfx voor betaalde resources: de code is versleuteld en een server die het asset niet bezit kan het niet starten (console:…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow is de bescherming van Cfx voor betaalde resources: de code is versleuteld en een server die het asset niet bezit kan het niet starten (console: "You lack the required entitlement").

- **Versleuteld:** Lua-bestanden en de modellen YFT, YDD en YDR. NUI-bestanden zijn niet versleuteld.
- **Open gelaten:** `fxmanifest.lua`, niet-Lua-bestanden en elk pad in `escrow_ignore` (losse bestanden of globs zoals `'stream/**/*.yft'`).
- **Upload:** maak op portal.cfx.re een asset van een zip (maximaal 1 GB); opnieuw uploaden vervangt de versie voor nieuwe downloads.
- **Verkoop:** via een Tebex-pakket dat het asset levert; de koper krijgt het in zijn Cfx-account en per e-mail. Assets kunnen niet naar een ander account worden verplaatst; een abonnementsasset stopt als het abonnement eindigt.
- Daarbovenop je code obfuscaten is niet nodig. Escrow is nog niet beschikbaar op FiveM voor GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Geraadpleegd op 2026-12-13.</small>
