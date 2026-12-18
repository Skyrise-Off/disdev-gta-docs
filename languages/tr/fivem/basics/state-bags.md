---
title: "State bags"
parent: "FiveM temelleri"
grand_parent: "FiveM"
nav_order: 3
permalink: "/tr/fivem/basics/state-bags.html"
description: "State bag'ler, bir entity'ye, bir oyuncuya veya tüm sunucuya bağlı anahtar/değer çiftleridir ve OneSync ile senkronize edilir. Paylaşılan durum için art…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# State bags

State bag'ler, bir entity'ye, bir oyuncuya veya tüm sunucuya bağlı anahtar/değer çiftleridir ve OneSync ile senkronize edilir. Paylaşılan durum için art arda gönderilen event'lerin yerini alır.

| Bag | Kod | Kim yazabilir (varsayılan) |
|---|---|---|
| Entity | `Entity(vehicle).state.fuel` | server ve entity'nin sahibi |
| Oyuncu | `Player(source).state.job` (server), `LocalPlayer.state.job` (client) | server ve o oyuncu |
| Global | `GlobalState.weather` | yalnızca server |

- Server'ın ayarladığı durum çoğaltılır; client'ın ayarladığı durum, `state:set(key, value, true)` kullanmıyorsa çoğaltılmaz.
- Yalnızca en üst düzey anahtar çoğaltılır: `state.x.y = 1` gönderilmez. `state['x:y']` gibi düz anahtarlar kullan.
- `setr sv_stateBagStrictMode true` (server 12739+) yalnızca server'ın yazmasına izin verir. Bir client'ın yazabileceği hiçbir değere güvenme: yetkileri server belleğinde kontrol et.

## Örnek

```lua
-- server: the value is replicated to every client
Entity(vehicle).state:set('locked', true, true)

-- client: react to the change
AddStateBagChangeHandler('locked', nil, function(bagName, key, value)
  local entity = GetEntityFromStateBagName(bagName)
  if entity == 0 then return end
  -- the old value is still in the bag here; the handler cannot refuse the change
end)
```

<small>Kaynaklar: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/networking/state-bags/). Erişim tarihi: 2026-12-13.</small>
