---
title: "Araç ekleme"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 6
permalink: "/tr/fivem/tutorials/vehicles.html"
description: "Özel araçlar bir resource tarafından stream edilir: oyuncular katıldıklarında onları indirir. İki tür vardır:"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Araç ekleme

Özel araçlar bir resource tarafından stream edilir: oyuncular katıldıklarında onları indirir. İki tür vardır:

| Tür | Ne yapar | Dosyalar |
|---|---|---|
| **Add-on** | Oyunun araçlarının yanına kendi spawn adıyla yeni bir model ekler | `stream/` içinde modeller **ve** `data_file` ile bildirilen meta dosyaları |
| **Replace** | Mevcut bir oyun modelinin görünümünü değiştirir (aynı spawn adı, örneğin `police`) | Yalnızca `stream/` içindeki modeller, tam olarak özgünleri gibi adlandırılmış |

{: .tip }
**İpucu:** Add-on'ları tercih et: oyunun kendi araçlarını değiştirmezler ve yan etkisiz kaldırabilirsin. Bir model eklemeden önce onun oyunda [araç kataloğumuzda](../../gta-v/vehicles/catalogue/index.md) zaten var olmadığını kontrol et; yeni bir model için yalnızca daha yüksek bir [oyun build'i](../basics/sv-enforcegamebuild.md) gerekebilir.

## 1. Aldığın dosyalara bak

Bir add-on araç genellikle şunlarla gelir:

| Dosya | Rol |
|---|---|
| `name.yft`, `name_hi.yft` | Model (normal ve yüksek detay) |
| `name.ytd` | Dokular |
| `name+hi.ytd` (isteğe bağlı) | Yüksek detay dokuları |
| `vehicles.meta` | Model adı, handling adı, sınıf, sesler, yerleşim, tekerlekler |
| `carvariations.meta` | Renk kombinasyonları, livery'ler, ekstralar, kit'ler |
| `handling.meta` | Sürüş davranışı (hız, tutuş, kütle) |
| `carcols.meta` (isteğe bağlı) | Mod kit'leri, sirenler ve ışıklar |
| `vehiclelayouts.meta` (isteğe bağlı) | Alışılmadık araçların koltuk ve kapı animasyonları |

## 2. Resource'u oluştur

```text
resources/[vehicles]/myvehicle/
├── fxmanifest.lua
├── stream/
│   ├── myvehicle.yft
│   ├── myvehicle_hi.yft
│   └── myvehicle.ytd
└── data/
    ├── vehicles.meta
    ├── carvariations.meta
    ├── handling.meta
    └── carcols.meta
```

`fxmanifest.lua`:

```lua
fx_version 'cerulean'
game 'gta5'

files {
  'data/vehicles.meta',
  'data/carvariations.meta',
  'data/handling.meta',
  'data/carcols.meta',
}

data_file 'HANDLING_FILE' 'data/handling.meta'
data_file 'VEHICLE_METADATA_FILE' 'data/vehicles.meta'
data_file 'CARCOLS_FILE' 'data/carcols.meta'
data_file 'VEHICLE_VARIATION_FILE' 'data/carvariations.meta'
-- data_file 'VEHICLE_LAYOUTS_FILE' 'data/vehiclelayouts.meta'
```

{: .note }
**Not:** `data_file` içinde adı geçen her dosya ayrıca `files` içinde listelenmelidir; aksi halde client'lar onu asla almaz. `stream` klasörü için satır gerekmez: içindeki her şey otomatik stream edilir.

Bir **replace** için resource yalnızca `fx_version`, `game` ve özgünleri gibi adlandırılmış dosyalar (`police.yft`, `police_hi.yft`, `police.ytd`) içeren `stream/` klasörüne ihtiyaç duyar.

## 3. Başlat

```cfg
ensure myvehicle
```

Sonra konsolda `refresh` ve `ensure myvehicle` yap veya server'ı yeniden başlat. Yeni modeli yüklemek için yeniden bağlan.

## 4. Spawn'ı test et

1. Model adını bul: `vehicles.meta` içindeki `<modelName>` değeri (bir zip'in dosya adı değil).
2. Framework'ünün admin komutuyla (ESX, QBCore ve Qbox'ta admin yetkisiyle `/car myvehicle`) veya küçük bir test script'iyle spawn et:

```lua
RegisterCommand('testveh', function(_, args)
  local model = joaat(args[1] or 'myvehicle')
  if not IsModelInCdimage(model) or not IsModelAVehicle(model) then
    return print('Model not found: check the stream folder, the manifest and the game build')
  end
  RequestModel(model)
  while not HasModelLoaded(model) do Wait(0) end
  local ped = PlayerPedId()
  local veh = CreateVehicle(model, GetEntityCoords(ped), GetEntityHeading(ped), true, false)
  SetPedIntoVehicle(ped, veh, -1)
  SetModelAsNoLongerNeeded(model)
end, false)
```

3. `NULL` veya `CARNOTFOUND` yerine düzgün bir ad göstermek için client'ta bir metin girdisi ekle: `AddTextEntry('MYVEHICLE', 'My Vehicle')`; anahtar `vehicles.meta` içindeki `<gameName>`'dir.

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| "Model not found" / hiçbir şey spawn olmuyor | Klasör başlatılmamış, dosyalar `stream/` dışında, yanlış model adı veya daha yüksek bir [build](../basics/sv-enforcegamebuild.md) gerektiren bir oyun modeli. |
| Araç görünmez veya dokular eksik | Aşırı büyük dokular: bkz. [Stream ve asset sınırları](streaming.md). |
| Başka bir araba gibi sürülüyor | `vehicles.meta` içindeki `handlingName`, `handling.meta` içindeki bir `handlingName` ile eşleşmiyor veya iki resource aynı handling adını tanımlıyor. |
| Ad `NULL` görünüyor | Metin girdisini ekle (adım 4.3). |
| Araba göründüğünde oyun çöküyor | Bozuk model veya meta dosyası; bulmak için resource'ları tek tek kaldır ve `carcols.meta` kit ID'lerinin benzersiz olduğunu kontrol et. |
| İki paket aynı arabayı çekişiyor | İki resource aynı dosya adını stream ediyor: birini tut. |

## Sonraki adımlar

- [Stream ve asset sınırları](streaming.md).

<small>Kaynaklar: [Cfx: resource manifest (data_file)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: data files](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: vehicle models](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-models/). Erişim tarihi: 2026-12-13.</small>
