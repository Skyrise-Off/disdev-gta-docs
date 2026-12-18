---
title: "fxmanifest.lua"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 2
permalink: "/tr/fivem/basics/fxmanifest.html"
description: "FiveM betikleri ve GTA modları geliştiricileri için GTA oyunları hakkında, GTA V ile başlayan belgeler (bilgiler ve bağlantılar; Rockstar Games ile bağlantılı değildir)."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# fxmanifest.lua

| Alan | Anlamı |
|---|---|
| `fx_version` | Manifest sürümü: `cerulean` (güncel; güvenli bağlamda NUI, `https://` üzerinden NUI callback'leri), `bodacious`, `adamant`. |
| `game` | `gta5` (FiveM), `rdr3` (RedM) veya `common` (yalnızca CitizenFX API'leri). |
| `author / description / version` | Serbest üst veri; başka herhangi bir anahtar aynı şekilde eklenebilir. |
| `client_script(s)` | Client'ta çalışan dosyalar. Çalışma ortamını uzantı belirler: `.lua`, `.js`, `.net.dll`. Glob desenleri çalışır (`client/*.lua`). |
| `server_script(s)` | Server'da çalışan dosyalar. |
| `shared_script(s)` | İki tarafta da çalışan dosyalar (config, dil dosyaları, `@ox_lib/init.lua`). |
| `file(s)` | Çalıştırılmadan client'lara gönderilen dosyalar: NUI dosyaları, JSON, veri dosyaları. |
| `ui_page` | NUI'nin HTML sayfası (dosya ayrıca `files` içinde de olmalıdır). |
| `dependency / dependencies` | Önce başlaması gereken resource'lar ve kısıtlamalar: `/server:<build>`, `/onesync`, `/gameBuild:<build>`, `/native:<hash>`, `/policy:<name>`. |
| `provide` | Bu resource başka bir resource'un yerini alır (örneğin `provide 'mysql-async'`). |
| `data_file` | Belirli türde bir oyun veri dosyası: `data_file 'HANDLING_FILE' 'data/handling.meta'`. |
| `this_is_a_map` | Resource'u harita resource'u olarak işaretler (`this_is_a_map 'yes'`). |
| `loadscreen` | HTML yükleme ekranı; `loadscreen_manual_shutdown 'yes'` onu script kapatana kadar açık tutar. |
| `escrow_ignore` | Resource Asset Escrow'dan geçerken okunabilir bırakılan dosyalar. |
| `server_only` | Client'lar bu resource'tan hiçbir şey indirmez. |
| `node_version` | Server JS'nin Node.js sürümü: varsayılan `16`, `22` mevcut. |
| `lua54` | Kullanımdan kaldırıldı: artık her Lua script'i Lua 5.4 üzerinde çalışır. |

## Örnek

```lua
fx_version 'cerulean'
game 'gta5'

author 'You'
description 'Example resource'
version '1.0.0'

shared_scripts { '@ox_lib/init.lua', 'config.lua' }
client_scripts { 'client/*.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/*.lua' }

ui_page 'web/index.html'
files { 'web/index.html', 'web/assets/*' }

dependencies { 'ox_lib', 'oxmysql', '/onesync' }
```

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/scripting-reference/resource-manifest/resource-manifest/). Erişim tarihi: 2026-12-13.</small>
