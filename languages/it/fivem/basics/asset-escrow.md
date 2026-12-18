---
title: "Asset Escrow"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/it/fivem/basics/asset-escrow.html"
description: "L'Asset Escrow è la protezione di Cfx per le resource a pagamento: il codice è cifrato e un server che non possiede l'asset non può avviarlo (console: \"You…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

L'Asset Escrow è la protezione di Cfx per le resource a pagamento: il codice è cifrato e un server che non possiede l'asset non può avviarlo (console: "You lack the required entitlement").

- **Cifrati:** i file Lua e i modelli YFT, YDD e YDR. I file NUI non sono cifrati.
- **Lasciati aperti:** `fxmanifest.lua`, i file non Lua e ogni percorso elencato in `escrow_ignore` (file singoli o glob come `'stream/**/*.yft'`).
- **Caricamento:** su portal.cfx.re, crea un asset da uno zip (massimo 1 GB); un nuovo caricamento sostituisce la versione per i nuovi download.
- **Vendita:** tramite un pacchetto Tebex che consegna l'asset; l'acquirente lo riceve nel suo account Cfx e via e-mail. Gli asset non possono essere trasferiti a un altro account; un asset in abbonamento si ferma quando l'abbonamento termina.
- Non serve offuscare ulteriormente il codice. L'Escrow non è ancora disponibile su FiveM per GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultato il 2026-12-13.</small>
