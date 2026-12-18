---
title: "Kaynak yapısı"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 1
permalink: "/tr/fivem/basics/resource-structure.html"
description: "Resource (kaynak), resources/ içinde fxmanifest.lua dosyası bulunan bir klasördür. Sunucu onu istediği zaman başlatabilir, durdurabilir ve yeniden…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kaynak yapısı

Resource (kaynak), `resources/` içinde `fxmanifest.lua` dosyası bulunan bir klasördür. Sunucu onu istediği zaman başlatabilir, durdurabilir ve yeniden başlatabilir. `[gameplay]` gibi köşeli parantezli klasörler kategoridir: `ensure [gameplay]` içindeki her şeyi başlatır.

- **Client script'ler** her oyuncunun oyununda çalışır: çizim, kontroller, NUI, yerel dünyayı etkileyen native'ler.
- **Server script'ler** sunucuda bir kez çalışır: veritabanı, para, eşyalar, yetkiler. Sunucu, client'ın gönderdiği her şeyi doğrulamalıdır.
- **Shared script'ler** iki tarafta da çalışır: yapılandırma, dil dosyaları, sabitler.

Client ve server birbiriyle event'ler (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`) ve callback'ler (ox_lib `lib.callback` veya framework'ün kendisi) üzerinden konuşur; durumu state bag'lerle paylaşır. Resource'lar birbirini export'larla çağırır.

Çalışma ortamları: **Lua** (CfxLua, vektörleri, quaternion'ları ve `` `adder` `` gibi ters tırnaklı hash'leri olan Lua 5.4), **JavaScript** (client'ta ES2017; server'da Node.js 16, ya da `node_version '22'` ile 22) ve **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Erişim tarihi: 2026-12-13.</small>
