---
title: "Asset Escrow"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/da/fivem/basics/asset-escrow.html"
description: "Asset Escrow er Cfx' beskyttelse af betalte resources: koden er krypteret, og en server, der ikke ejer asset'en, kan ikke starte den (konsol: \"You lack the…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow er Cfx' beskyttelse af betalte resources: koden er krypteret, og en server, der ikke ejer asset'en, kan ikke starte den (konsol: "You lack the required entitlement").

- **Krypteret:** Lua-filer og modellerne YFT, YDD og YDR. NUI-filer er ikke krypteret.
- **Åbne:** `fxmanifest.lua`, filer der ikke er Lua, og alle stier i `escrow_ignore` (enkeltfiler eller globs som `'stream/**/*.yft'`).
- **Upload:** på portal.cfx.re opretter du en asset fra en zip (maks. 1 GB); en ny upload erstatter versionen for nye downloads.
- **Salg:** via en Tebex-pakke, der leverer asset'en; køberen får den på sin Cfx-konto og pr. e-mail. Assets kan ikke flyttes til en anden konto; en abonnementsasset stopper, når abonnementet slutter.
- Det er ikke nødvendigt at sløre din kode oven i. Escrow er endnu ikke tilgængelig på FiveM til GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Set den 2026-12-13.</small>
