---
title: "Asset Escrow"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 9
permalink: "/hu/fivem/basics/asset-escrow.html"
description: "Az Asset Escrow a Cfx védelme a fizetős resource-okhoz: a kód titkosított, és az a szerver, amely nem birtokolja az assetet, nem tudja elindítani (konzol:…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Az Asset Escrow a Cfx védelme a fizetős resource-okhoz: a kód titkosított, és az a szerver, amely nem birtokolja az assetet, nem tudja elindítani (konzol: "You lack the required entitlement").

- **Titkosított:** a Lua fájlok, valamint az YFT, YDD és YDR modellek. A NUI-fájlok nem titkosítottak.
- **Nyitva marad:** az `fxmanifest.lua`, a nem Lua fájlok és minden az `escrow_ignore`-ban felsorolt útvonal (egyes fájlok vagy globok, például `'stream/**/*.yft'`).
- **Feltöltés:** a portal.cfx.re-n hozz létre egy assetet egy zipből (legfeljebb 1 GB); az újrafeltöltés az új letöltésekre cseréli a verziót.
- **Értékesítés:** egy Tebex-csomagon keresztül, amely kézbesíti az assetet; a vásárló a Cfx-fiókjában és e-mailben kapja meg. Az assetek nem vihetők át másik fiókra; az előfizetéses asset az előfizetés lejártakor leáll.
- A kód további obfuszkálása nem szükséges. Az Escrow a FiveM for GTA V Enhanced-en még nem érhető el.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Megtekintve: 2026-12-13.</small>
