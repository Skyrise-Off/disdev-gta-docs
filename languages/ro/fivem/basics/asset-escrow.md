---
title: "Asset Escrow"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/ro/fivem/basics/asset-escrow.html"
description: "Asset Escrow este protecția Cfx pentru resursele plătite: codul este criptat, iar un server care nu deține asset-ul nu îl poate porni (consolă: \"You lack…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow este protecția Cfx pentru resursele plătite: codul este criptat, iar un server care nu deține asset-ul nu îl poate porni (consolă: "You lack the required entitlement").

- **Criptate:** fișierele Lua și modelele YFT, YDD și YDR. Fișierele NUI nu sunt criptate.
- **Lăsate deschise:** `fxmanifest.lua`, fișierele non-Lua și toate căile listate în `escrow_ignore` (fișiere singure sau glob-uri precum `'stream/**/*.yft'`).
- **Încărcare:** pe portal.cfx.re, creează un asset dintr-un zip (maximum 1 GB); o nouă încărcare înlocuiește versiunea pentru descărcările viitoare.
- **Vânzare:** printr-un pachet Tebex care livrează asset-ul; cumpărătorul îl primește în contul Cfx și prin e-mail. Asset-urile nu pot fi mutate în alt cont; un asset pe abonament se oprește când se termină abonamentul.
- Nu e nevoie să-ți mai ofuscați codul peste. Escrow nu este încă disponibil pe FiveM pentru GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultat la 2026-12-13.</small>
