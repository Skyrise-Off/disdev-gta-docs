---
title: "Asset Escrow"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 9
permalink: "/tr/fivem/basics/asset-escrow.html"
description: "Asset Escrow, Cfx'in ücretli resource'lar için koruma sistemidir: kod şifrelenir ve asset'e sahip olmayan bir server onu başlatamaz (konsol: \"You lack the…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow, Cfx'in ücretli resource'lar için koruma sistemidir: kod şifrelenir ve asset'e sahip olmayan bir server onu başlatamaz (konsol: "You lack the required entitlement").

- **Şifrelenen:** Lua dosyaları ile YFT, YDD ve YDR modelleri. NUI dosyaları şifrelenmez.
- **Açık kalan:** `fxmanifest.lua`, Lua olmayan dosyalar ve `escrow_ignore` içinde listelenen her yol (tek dosyalar veya `'stream/**/*.yft'` gibi glob'lar).
- **Yükleme:** portal.cfx.re üzerinde bir zip'ten asset oluştur (en fazla 1 GB); yeniden yükleme, yeni indirmeler için sürümü değiştirir.
- **Satış:** asset'i teslim eden bir Tebex paketi ile; alıcı onu Cfx hesabında ve e-postayla alır. Asset'ler başka bir hesaba taşınamaz; abonelik asset'i abonelik bitince durur.
- Üstüne ayrıca kodu karıştırmak (obfuscation) gerekmez. Escrow henüz GTA V Enhanced için FiveM'de kullanılamıyor.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Erişim tarihi: 2026-12-13.</small>
