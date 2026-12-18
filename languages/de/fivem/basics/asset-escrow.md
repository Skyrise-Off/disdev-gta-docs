---
title: "Asset Escrow"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 9
permalink: "/de/fivem/basics/asset-escrow.html"
description: "Asset Escrow ist der Schutz von Cfx für kostenpflichtige Resources: Der Code ist verschlüsselt, und ein Server, der das Asset nicht besitzt, kann es nicht…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow ist der Schutz von Cfx für kostenpflichtige Resources: Der Code ist verschlüsselt, und ein Server, der das Asset nicht besitzt, kann es nicht starten (Konsole: "You lack the required entitlement").

- **Verschlüsselt:** Lua-Dateien und die YFT-, YDD- und YDR-Modelle. NUI-Dateien werden nicht verschlüsselt.
- **Offen:** `fxmanifest.lua`, Nicht-Lua-Dateien und jeder in `escrow_ignore` aufgeführte Pfad (einzelne Dateien oder Globs wie `'stream/**/*.yft'`).
- **Upload:** Auf portal.cfx.re ein Asset aus einem Zip erstellen (maximal 1 GB); erneutes Hochladen ersetzt die Version für neue Downloads.
- **Verkauf:** über ein Tebex-Paket, das das Asset liefert; der Käufer erhält es in seinem Cfx-Konto und per E-Mail. Assets lassen sich nicht auf ein anderes Konto übertragen; ein Abo-Asset endet mit dem Abo.
- Zusätzliches Obfuskieren deines Codes ist nicht nötig. Escrow ist für FiveM für GTA V Enhanced noch nicht verfügbar.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Abgerufen am 2026-12-13.</small>
