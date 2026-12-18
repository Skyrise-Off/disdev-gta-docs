---
title: "Harita ve MLO ekleme"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 7
permalink: "/tr/fivem/tutorials/maps.html"
description: "Haritalar dünyayı değiştirir: yeni binalar, prop'lar, yollar veya MLO'lar (içine yürüyebildiğin özel interior'lar). Araçlar gibi onlar da bir stream klasörü…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Harita ve MLO ekleme

Haritalar dünyayı değiştirir: yeni binalar, prop'lar, yollar veya **MLO**'lar (içine yürüyebildiğin özel interior'lar). Araçlar gibi onlar da bir `stream` klasörü olan resource'lardır.

## Dosyalar

| Dosya | Rol |
|---|---|
| `.ymap` | Yerleşim: hangi nesne nereye gider, entity'ler, LOD mesafeleri, timecycle bölgeleri |
| `.ytyp` | Archetype'lar: nesnelerin tanımları ve bir MLO için interior'un (odalar, portallar) tanımı |
| `.ydr` / `.ydd` / `.yft` | Modeller |
| `.ytd` | Dokular |
| `.ybn` | Çarpışmalar (bunlar olmadan zeminin içinden geçersin) |
| `.ymf` (isteğe bağlı) | Harita bağımlılıklarının manifesti, genellikle `_manifest.ymf` |

{: .note }
**Not:** FiveM, dosya adı `name.ymap` ise (sonunda `.xml` olmadan) ham XML olarak kaydedilmiş `.ymap` ve `.ytyp` dosyalarını da okur. Oyunun ayrıştırıcısı bunları okur; bu yüzden davranış CodeWalker'dan biraz farklı olabilir.

## 1. Resource'u oluştur

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

Çoğu harita bundan fazlasına ihtiyaç duymaz: `stream/` içindeki `.ytyp` dosyaları otomatik yüklenir. Bazı paketler `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'` gibi açık bir satır ister: yazarın manifestini izle.

## 2. Başlat

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Harita resource'larının yalnızca başlatılması gerekir; oyuncuların, server'dayken yapılan değişiklikleri görmek için yeniden bağlanması gerekir.

## 3. Oyunun IPL'leri ve interior'ları

GTA V'in birçok interior'u (apartmanlar, ofisler, sığınaklar, gece kulüpleri, North Yankton…) varsayılan olarak yüklenmez. Bunlar `RequestIpl` ile yüklenen **IPL**'lerdir (liste ve yükleyici kodu [IPL sayfalarımızda](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT), haritanın eksik parçalarını yükler ve kendi resource'larından birçok hikâye modu ve Online interior'unu stillendirmene izin verir:

1. En son release'i indir ve `bob74_ipl` klasörünü `resources/` içine kopyala.
2. Aynı yerleri değiştiren haritalardan önce `server.cfg`'ye `ensure bob74_ipl` ekle.

{: .warning }
**Dikkat:** Bir oyun interior'unun veya bir IPL'in zaten durduğu yere konan özel bir MLO, deliklere, titremeye veya çift duvarlara yol açar. MLO'nun README'sini oku: genellikle hangi IPL'in (`RemoveIpl` ile) devre dışı bırakılacağını veya hangi bob74_ipl seçeneğinin kapatılacağını söyler.

## 4. Oyunda kontrol et

1. Yere git (admin araçlarınla `/tp x y z` veya bir waypoint).
2. İçeri yürü: duvarlar sağlam, ışıklar ve sesler tutarlı olmalı.
3. F8'de stream uyarılarına bak.

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Harita görünmüyor | Resource başlatılmamış, dosyalar `stream/` dışında veya ona ihtiyaç duyan bir harita için `this_is_a_map` eksik. |
| Zeminin içinden geçiyorsun | `.ybn` collision eksik veya yüklenmemiş; tam paketi indir. |
| Titreyen veya çift binalar | İki harita aynı yeri düzenliyor ya da özgün bina hâlâ orada: birini veya çakışan IPL'i kaldır. |
| Interior karanlık veya boş | Oyun interior'u IPL'ine veya entity set'lerine ihtiyaç duyar: bob74_ipl veya `RequestIpl` ile yükle. |
| Harita yakınında dokular bulanık veya eksik | Aşırı büyük dokular: bkz. [Stream ve asset sınırları](streaming.md). |
| Yeni bir güncellemenin haritası eksik | [Oyun build'i](../basics/sv-enforcegamebuild.md) çok düşük. |

## Sonraki adımlar

- Harita düzenlemek veya oluşturmak için [Asset araçları](asset-tools.md) (CodeWalker, Sollumz'lu Blender).

<small>Kaynaklar: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Erişim tarihi: 2026-12-13.</small>
