---
title: "DisDev IPL kullanımı"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 7
permalink: "/tr/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL, GTA V ve GTA Online interior'larını ve harita durumlarını bir katalogdan yükleyen, stil seçimlerini server'dan senkronize eden ve küçük bir…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# DisDev IPL kullanımı

DisDev IPL, GTA V ve GTA Online interior'larını ve harita durumlarını bir katalogdan yükleyen, stil seçimlerini server'dan senkronize eden ve küçük bir export kümesi sunan bağımsız bir resource'tur (framework yok, bağımlılık yok). 2 ila 6. sayfalarda anlatılan yükleme, sıralama, çakışma algılama ve senkronizasyonu kendin yazmak istemiyorsan, işi ondan isteyebilirsin. MIT lisanslıdır.

Bu sayfa hızlı bir başvurudur. Tam interior listesi ve her interior'un stilleri ile koordinatları DisDev IPL deposunun dokümantasyonundadır.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Hiçbir oyun dosyası göndermez: her IPL, interior ve entity set, oyuncunun kendi oyunundan adla yüklenir. Rockstar Games veya Take-Two Interactive ile bağlantılı değildir ve onlar tarafından onaylanmamıştır.

## Kurulum

1. `disdev-ipl` klasörünü `resources` içine koy.
2. `server.cfg` içine `ensure disdev-ipl` ekle, **diğer tüm IPL yükleyicilerini durdurduktan sonra** (sayfa 5).
3. Server'ı başlat. Konsol bir satır yazdırır, örneğin `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Başka hiçbir şey gerekmez. İsteğe bağlı `config.lua`, yüklenecek grupları (`world`, `online`, `northyankton`, `cayoperico`), interior başına seçimleri, asla dokunulmayacak interior'ların bir listesini, kalıcılığı ve tabelaları içerir. Bir server konsol komutu olan `ipl`, stilleri herkes için değiştirir ve yeniden başlatmadan sonra korur (ACE `command.ipl`).

## Interior id'leri

Interior'lar, katalogdaki bir string id ile adreslenir; örneğin `executive.office.arcadius` veya `biker.clubhouse.1`. Bunları koddan listele:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Server export'ları

| Export | Döndürür |
|---|---|
| `SetStyle(id, choices, opts?)` | `true` veya `false, reason, detail` |
| `GetStyle(id)` | etkin seçimler veya `nil, reason` |
| `ResetStyle(id)` | `true` veya `false, reason` |
| `SetEnabled(id, state)` | `true` veya `false, reason, detail` |
| `IsEnabled(id)` | `boolean` veya `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true` veya `false, reason, detail` (nil `choices` görünümü temizler) |
| `ListInteriors(filter?)` | `{ id, name, family, dlc, minBuild, available, reason?, enabled }` listesi |
| `GetInterior(id)` | katalog girdisi artı mevcut durum veya `nil, reason` |

`choices`, `style`, `tint`, `tints`, `variants`, `options` ve `sign` alanlarını kabul eder (başka her alan reddedilir). `options`, interior'un katalog girdisindeki seçenek adlarını kullanan bir `{ name = boolean }` tablosudur (Arcadius ofisi için: `chairs`, `booze`, `cash_01`'den `cash_24`'e, `swag_art`...). `sign`, tabelası olan interior'larda düz metindir. `opts.persist = false`, bir değişikliği kaydedilen durumun dışında tutar.

Başarısızlıkta dönen nedenler: `unknown_interior`, `invalid_choice`, `needs_build` (ayrıntı gereken build'dir), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Bilinmesi gereken davranışlar:

- Her çağrı doğrulanır; geçersiz bir çağrı hiçbir şeyi değiştirmez.
- Resource hazır olmadan yapılan bir çağrı kuyruğa alınır ve `true, 'queued'` döndürür (kuyruk sınırlıdır).
- `disdev-ipl:ready` yerel server event'i, durum hazır olduğunda, resource'un her başlamasından sonra tetiklenir.
- Hiçbir şeyi değiştirmeyen bir çağrı yok sayılır; gerçek değişiklikler en fazla her 250 ms'de bir yayımlanır.
- **Bir oyuncu çağrılarından birini tetikleyebiliyorsa** (bir düğme, bir menü), bunu kendi tarafında sınırla; örneğin oyuncu başına birkaç saniyede bir çağrı. Her gerçek değişiklik her oyuncuya ulaşır.
- Tabela metni düz metindir: `~`, `<` ve `>` (oyun biçimlendirme kodları) reddedilir.

## Client export'ları

Oyuncuya yereldir.

| Export | Rol |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Yerel önizleme, oyuncu interior'dan ayrıldığında kaldırılır (aynı anda en fazla 32) |
| `GetActive(id)` | Bu client'taki etkin seçimler veya `nil, reason` |
| `IsReady(id)` | Interior yüklenip ayarlandığında `true` |
| `OnReady(id, cb)` | Interior yüklenip ayarlandığında bir kez `cb(interiorHandle)` çağırır |
| `GetInteriorAt(coords)` | Bu koordinatlardaki yönetilen interior'un katalog id'si veya `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Oyunun herhangi bir IPL'i adıyla, build biliniyorsa build kontrolüyle |
| `ListInteriors(filter?)` / `GetInterior(id)` | Server'daki gibi, kullanılabilirlik bu client'ın oyununa göre kontrol edilir |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

`disdev-ipl:applied` (`id`, `choices`) yerel client event'i girişte ve her gerçek değişiklikten sonra tetiklenir; böylece nesne yerleştiren script'ler bunları boşuna yeniden yapmaz.

## Ne zaman kullanılır, ne zaman kullanılmaz

Yükleme mantığını yazmadan stilli, senkronize interior'lara ihtiyacın varsa kullan. Yalnızca tek build'de tek bir IPL'e ihtiyacın varsa ve sıfır ek bağımlılık istiyorsan kendininkini yaz: 2. ve 3. sayfalar yeterlidir. Her iki durumda da **bir** IPL yükleyicisi çalıştır (sayfa 5).

## Sık yapılan hatalar

- **DisDev IPL'i başka bir IPL yükleyicisiyle birlikte çalıştırmak.** Uyarır ama diğerini durdurmaz.
- **`SetStyle`'ı bir döngüde** veya kendi tarafında sınır olmadan bir client tetikli event'ten çağırmak.
- **Prop'ları `OnReady`'den önce yerleştirmek** (interior henüz yüklenmemiş olabilir).
- **Interior'un her build'de var olduğunu varsaymak.** `ListInteriors` veya `GetInterior`'dan `available` / `reason` değerini kontrol et.
- **Başka bir yükleyiciden id'leri koda gömmek.** Katalog id'lerini kullan.

## Kaynaklar

DisDev IPL kaynağı: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
