---
title: "Kaynak kurulumu"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 5
permalink: "/tr/fivem/tutorials/resource.html"
description: "Bir resource, fxmanifest.lua içeren bir klasördür (bkz. Resource yapısı). Birini kurmak şu demektir: klasörü doğru yere koy, ihtiyaç duyduğu şeylerden sonra…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kaynak kurulumu

Bir resource, `fxmanifest.lua` içeren bir klasördür (bkz. [Resource yapısı](../basics/resource-structure.md)). Birini kurmak şu demektir: klasörü doğru yere koy, ihtiyaç duyduğu şeylerden sonra başlat ve konsolu oku.

## 1. Klasörü yerine koy

1. Resource'u indir. Yazar yayımlıyorsa bir **release** zip'ini al: deponun kaynak kodunun derlenmesi gerekebilir (NUI) veya dokümanlardan daha yeni olabilir.
2. Çıkar. İçinde `fxmanifest.lua` bulunan klasör resource'tur; adı resource adıdır.
3. Gerekirse klasörü yeniden adlandır: README veya diğer resource'lar `mything`'e başvuruyorsa `mything-main`, `mything` olmalıdır.
4. `resources/` içine taşı, isteğe bağlı olarak köşeli parantezli bir kategori klasörünün içine:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Dikkat:** Klasörü iki kez iç içe koyma (`resources/mything/mything/fxmanifest.lua`): server bu durumda manifest görmez ve resource var olmaz.

## 2. Bağımlılıkları oku

`fxmanifest.lua` dosyasını ve README'yi aç. Şunlara bak:

- `dependencies { ... }` veya `dependency '...'`: önce çalışması gereken resource'lar (`ox_lib`, `oxmysql`, bir framework);
- script listelerinde `'@ox_lib/init.lua'` veya `'@oxmysql/lib/MySQL.lua'`: aynı şey;
- içe aktarılacak bir `.sql` dosyası ([Veri tabanını kur](database.md), adım 4);
- envanterine eklenecek eşyalar, doldurulacak bir `config.lua`.

## 3. server.cfg'ye ekle

Bağımlılıklarından **sonra** bir `ensure` satırı ekle:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]`, bir kategori klasörünün her resource'unu alfabetik sırayla başlatır. Sıra önemli olduğunda birbirine bağımlı resource'ları tek tek yaz.

## 4. Tam yeniden başlatma olmadan başlat

Server konsolunda veya txAdmin *Live Console*'da:

```cfg
refresh
ensure mything
```

`refresh`, server'ın yeni veya değişmiş manifestleri okumasını sağlar; `ensure` resource'u başlatır veya zaten çalışıyorsa yeniden başlatır (`restart mything` çalışan biri için aynısını yapar, `stop mything` onu durdurur).

{: .tip }
**İpucu:** `fxmanifest.lua`'yı değiştirmek, dosya veya stream edilen asset eklemek `refresh` ve ardından resource'un yeniden başlatılmasını gerektirir. Oyuncuların yeni stream edilen modelleri görmek için yeniden bağlanması gerekebilir.

## 5. Hataları oku

- **Server konsolu** (veya txAdmin): server script'lerinin hataları, SQL hataları, eksik bağımlılıklar.
- **Client konsolu**: client script'lerinin ve NUI hataları için oyunda **F8**'e bas.
- Hatalar dosyayı ve satırı belirtir: `@mything/client/main.lua:42: attempt to index a nil value`.

## Sorun giderme

| Konsol mesajı | Anlamı | Çözüm |
|---|---|---|
| `Couldn't find resource mything` | O adla `fxmanifest.lua` içeren bir klasör yok | Klasör adını ve iç içe yerleşimi kontrol et, sonra `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Bir bağımlılık eksik veya başlatılmamış | Kur ve daha erken `ensure` et. |
| `attempt to index a nil value (global 'ESX')` (veya `QBCore`, `lib`) | Framework veya ox_lib resource'tan sonra yüklendi ya da manifestinde bildirilmedi | Başlangıç sırasını düzelt; resource'un framework'üne göre yapıldığını kontrol et. |
| `No such export ... in resource ...` | Yanlış resource adı veya sürümü | README'nin istediği sürümü kur. |
| `Table ... doesn't exist` | SQL içe aktarılmadı | Resource'un `.sql` dosyasını içe aktar. |
| NUI boş kalıyor | NUI dosyaları derlenmedi veya `files` içinde eksik | Ham kaynak yerine release zip'ini kullan. |

## Sonraki adımlar

- [Araç ekle](vehicles.md), [harita](maps.md) veya [kıyafet](clothing.md).

<small>Kaynaklar: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Erişim tarihi: 2026-12-13.</small>
