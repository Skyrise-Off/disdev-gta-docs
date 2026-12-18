---
title: "Asset Escrow"
parent: "Základy FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/cs/fivem/basics/asset-escrow.html"
description: "Asset Escrow je ochrana placených resourců od Cfx: kód je šifrovaný a server, který asset nevlastní, ho nemůže spustit (konzole: \"You lack the required…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow je ochrana placených resourců od Cfx: kód je šifrovaný a server, který asset nevlastní, ho nemůže spustit (konzole: "You lack the required entitlement").

- **Šifrováno:** soubory Lua a modely YFT, YDD a YDR. Soubory NUI šifrovány nejsou.
- **Ponecháno otevřené:** `fxmanifest.lua`, soubory jiné než Lua a každá cesta uvedená v `escrow_ignore` (jednotlivé soubory nebo vzory jako `'stream/**/*.yft'`).
- **Nahrání:** na portal.cfx.re vytvoř asset ze zipu (maximálně 1 GB); opětovné nahrání nahradí verzi pro nová stažení.
- **Prodej:** přes balíček Tebex, který asset doručí; kupující ho dostane na svém účtu Cfx a e-mailem. Assety nelze přesunout na jiný účet; asset s předplatným přestane fungovat, když předplatné skončí.
- Další obfuskace kódu není potřeba. Escrow zatím není dostupný ve FiveM pro GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Zdroje: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Navštíveno 2026-12-13.</small>
