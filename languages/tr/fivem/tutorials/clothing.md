---
title: "Kıyafet ekleme"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 8
permalink: "/tr/fivem/tutorials/clothing.html"
description: "Add-on kıyafetler, oyunun kendi kıyafetlerini değiştirmeden çok oyunculu karakterlere (erkekler için mp_m_freemode_01, kadınlar için mp_f_freemode_01) yeni…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kıyafet ekleme

Add-on kıyafetler, oyunun kendi kıyafetlerini değiştirmeden çok oyunculu karakterlere (erkekler için `mp_m_freemode_01`, kadınlar için `mp_f_freemode_01`) yeni parçalar ekler. Üniforma paketleri (genellikle EUP tarzı paketler denir) bu şekilde çalışır.

{: .warning }
**Dikkat:** Yalnızca kullanma hakkın olan paketleri kullan. Birçok üniforma paketi yazarlarının şartları altındadır; ücretli veya sızdırılmış paketlerden çalınan içeriği stream etme.

## Bir add-on paketi nasıl adlandırılır

Her paketin bir **koleksiyon adı** vardır, örneğin `mp_m_freemode_01_mypack`. Paketin her dosyası onunla başlar:

| Dosya | Rol |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Erkek modeli için paketin drawable ve doku listesi |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | `jbib` bileşeninin (üstler) drawable 0'ı |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | O drawable'ın `a` dokusu |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Bir prop (şapkalar: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (isteğe bağlı) | Mağaza verisi (`SHOP_PED_APPAREL_META_FILE`) |

Aynı küme kadın modeli için `mp_f_freemode_01` ile de bulunur. Adların hepsi küçük harflidir.

## 1. Resource'u oluştur

grzyClothTool veya durty-cloth-tool gibi araçlar, modellerinden resource'un tamamını üretir. Tipik bir sonuç:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Not:** `.meta` dosyaları yalnızca mağaza verisi için gereklidir (oyunun kendi mağazalarının kullandığı adlar, fiyatlar, kombinler). Onlar olmadan da parçalar stream edilir ve indeksle seçilebilir.

## 2. Başlat

```cfg
ensure mypack
```

Kıyafet paketlerini kıyafet menüsü resource'undan önce başlat. Yüklemek için yeniden bağlan.

## 3. Sınırları bil

| Sınır | Değer (toplulukça test edilmiş, build'e göre değişir) |
|---|---|
| Bileşen başına, `.ymt` başına drawable | 128 (`000`'dan `127`'ye); daha büyük kümeleri birkaç pakete böl |
| Drawable başına doku | 26 (`a`'dan `z`'ye) |
| Cinsiyet başına `.ymt` dosyası | oyun dahil toplamda yaklaşık 80 ila 100; çok fazlası `SetPlayerModel`'i çökertir |
| Tüm oyunda cinsiyet başına prop | yaklaşık 255 (oyun ve add-on'lar birlikte) |

{: .tip }
**İpucu:** Küçük paketleri bir kıyafet aracıyla birkaç büyük pakete birleştir: server'ların ilk ulaştığı sınır `.ymt` dosyası sayısıdır.

## 4. Script'lerde kıyafetleri doğru kaydet

Her oyun güncellemesi resmî koleksiyonları özel olanlardan **önce** ekler; bu yüzden bir [build](../basics/sv-enforcegamebuild.md) değişikliğinden sonra bir add-on parçasının global indeksi değişir. Bir parçayı koleksiyon native'leriyle (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`) **koleksiyon adı + yerel indeks** olarak kaydet; kombinler güncellemelerden sonra da çalışmaya devam eder.

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Parçalar menüde görünmüyor | Paket başlatılmamış, adlar `.ymt` koleksiyon adıyla eşleşmiyor veya menü eski sayıları önbelleğe almış: yeniden başlat. |
| Oyuncu modeli değişirken çökme | Cinsiyet başına çok fazla `.ymt` dosyası: paketleri birleştir. |
| Görünmez vücut parçaları veya delikler | Parça gizlememesi gereken teni gizliyor veya yanlış bir `_u`/`_r` varyantı var; kıyafet aracında düzelt. |
| Bir oyun build değişikliğinden sonra yanlış parçalar | Global indeksler kaydı: koleksiyon tabanlı kayıt kullan (adım 4). |
| Dokular bulanık veya eksik | Aşırı büyük `.ytd`: bkz. [Stream ve asset sınırları](streaming.md). |

## Sonraki adımlar

- [Stream ve asset sınırları](streaming.md).

<small>Kaynaklar: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Erişim tarihi: 2026-12-13.</small>
