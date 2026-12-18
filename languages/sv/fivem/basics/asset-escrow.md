---
title: "Asset Escrow"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/sv/fivem/basics/asset-escrow.html"
description: "Asset Escrow är Cfx skydd för betalda resources: koden krypteras och en server som inte äger tillgången kan inte starta den (konsol: \"You lack the required…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow är Cfx skydd för betalda resources: koden krypteras och en server som inte äger tillgången kan inte starta den (konsol: "You lack the required entitlement").

- **Krypterat:** Lua-filer och modellerna YFT, YDD och YDR. NUI-filer krypteras inte.
- **Lämnas öppet:** `fxmanifest.lua`, filer som inte är Lua och varje sökväg i `escrow_ignore` (enskilda filer eller globs som `'stream/**/*.yft'`).
- **Uppladdning:** på portal.cfx.re, skapa en tillgång från en zip (högst 1 GB); en ny uppladdning ersätter versionen för nya nedladdningar.
- **Försäljning:** via ett Tebex-paket som levererar tillgången; köparen får den i sitt Cfx-konto och via e-post. Tillgångar kan inte flyttas till ett annat konto; en prenumerationstillgång slutar fungera när prenumerationen upphör.
- Det behövs ingen extra obfuskering av koden. Escrow finns ännu inte på FiveM för GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Hämtad 2026-12-13.</small>
