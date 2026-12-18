---
title: "Asset Escrow"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 9
permalink: "/de/fivem/basics/asset-escrow.html"
description: "Asset Escrow is Cfx's protection for paid resources: the code is encrypted and a server that does not own the asset cannot start it (console: \"You lack the…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow is Cfx's protection for paid resources: the code is encrypted and a server that does not own the asset cannot start it (console: "You lack the required entitlement").

- **Encrypted:** Lua files and the YFT, YDD and YDR models. NUI files are not encrypted.
- **Left open:** `fxmanifest.lua`, non-Lua files and every path listed in `escrow_ignore` (single files or globs like `'stream/**/*.yft'`).
- **Upload:** on portal.cfx.re, create an asset from a zip (1 GB maximum); re-upload replaces the version for new downloads.
- **Sale:** through a Tebex package that delivers the asset; the buyer gets it in their Cfx account and by e-mail. Assets cannot be moved to another account; a subscription asset stops when the subscription ends.
- Obfuscating your code on top is not needed. Escrow is not available on FiveM for GTA V Enhanced yet.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Technische Beschreibungen sind auf Englisch.</small>

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Abgerufen am 2026-12-13.</small>
