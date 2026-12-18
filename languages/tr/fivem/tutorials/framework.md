---
title: "Framework kurulumu"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 4
permalink: "/tr/fivem/tutorials/framework.html"
description: "Bir framework, server'ına karakterler, meslekler, para ve eşyalar verir. Server başına bir tane seç: ESX Legacy, QBCore veya Qbox (Framework karşılaştırması…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Framework kurulumu

Bir framework, server'ına karakterler, meslekler, para ve eşyalar verir. Server başına **bir** tane seç: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) veya [Qbox](../frameworks/qbox.md) ([Framework karşılaştırması](../frameworks/comparison.md) sayfasında karşılaştırılmıştır). En hızlı ve en güvenli yol bir txAdmin recipe'idir.

## Başlamadan önce

- txAdmin'li bir server ([Windows](install-windows.md) veya [Linux](install-linux.md)).
- Bir MariaDB veri tabanı ve kullanıcısı ([Veri tabanını kur](database.md)).
- [Cfx Portal](https://portal.cfx.re/)'dan lisans anahtarın.

## 1. Bir txAdmin recipe'iyle (önerilen)

1. txAdmin'de yeni bir server profili başlat (ilk başlatma veya yeni bir kurulumda *Settings* → *Master Actions* → reset).
2. **Popular Recipes**'i ve framework'ü seç: *ESX Legacy*, *QBCore Framework* veya *QBox Framework*.
3. Önerilen veri klasörünü koru ve **Recipe Deployer**'ı aç.
4. Lisans anahtarını yapıştır. Veri tabanı seçeneklerini aç: host `localhost`, port `3306`, veri tabanı kullanıcın, parolan ve veri tabanı adın.
5. **Run Recipe**'e tıkla. Recipe resource'ları indirir, SQL'i içe aktarır ve `server.cfg`'yi yazar.
6. Oluşturulan `server.cfg`'yi oku, bir kopyasını sakla, sonra **Save & Run Server**.
7. QBCore'da ilk başlatmanın bitmesine izin ver: Node paketlerini (yarn) bir kez kurar.

{: .tip }
**İpucu:** Bir recipe, doğru sırada başlayan tutarlı bir sürüm kümesi verir. Aynı şeyi elle yeniden kurmak, "başlamıyor" sorularının ana kaynağıdır.

## 2. Elle

En son release'leri GitHub'dan indir (bir release varken yeşil *Code* düğmesinden değil), `resources/` içine koy, SQL dosyalarını içe aktar, sonra bu sırayla başlat.

**ESX Legacy** (`es_extended.sql`'i, sonra her addon'un SQL'ini içe aktar):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (`qbcore.sql`'i içe aktar):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync ve güncel ox_lib ile ox_inventory gereklidir):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Dikkat:** Framework, onu kullanan her resource'tan önce, oxmysql ise framework'ten önce başlamalıdır. Çok erken başlatılan bir resource `attempt to index a nil value (global 'ESX')` gibi hatalarla başarısız olur.

## 3. ox resource'ları

Çoğu modern script, framework ne olursa olsun Overextended resource'larına dayanır (ayrıntılar [Resource'lar](../resources.md) ve [Kütüphaneler](../libraries.md) sayfalarında):

| Resource | Ne yapar | Not |
|---|---|---|
| `ox_lib` | Paylaşılan arayüz ve yardımcı kütüphane (menüler, bildirimler, callback'ler, bölgeler) | Bir manifestte `shared_script '@ox_lib/init.lua'` ile yükle |
| `oxmysql` | Veri tabanı erişimi | İlk başlar, `mysql_connection_string` gerekir |
| `ox_inventory` | Slotlu envanter, eşyalar, mağazalar, stash'ler | Eşyalar `ox_inventory/data/items.lua` içinde; framework'ten hemen sonra başlar |
| `ox_target` | "Üçüncü göz" etkileşim hedefleme | Hedef ekleyen script'lerden önce başlar |

## 4. Kontrol et

1. Başlatma sırasında konsolu izle: her resource satırı kırmızı hata olmadan bitmeli.
2. Bağlan, bir karakter oluştur, envanteri aç.
3. ACE ile kendine yönetici hakları ver (bkz. [Temel güvenlik](security.md)).

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Recipe indirirken başarısız oluyor | GitHub hız sınırı veya ağ sorunu: biraz sonra yeniden çalıştır. |
| `Table 'fivem.users' doesn't exist` (ESX) veya `players` (QBCore) | Framework SQL'i doğru veri tabanına içe aktarılmadı. |
| Qbox başlamayı reddediyor | OneSync kapalı, `inventory:framework` ayarlanmamış veya ox_lib/ox_inventory çok eski. |
| Envanter boş veya eşyalar eksik | ox_inventory framework'ten önce başladı veya eşya `items.lua` içinde tanımlı değil. |
| Karakter oluşturmada siyah ekran | Başka bir framework'ün skin veya multicharacter resource'u karışmış: recipe'in kümesini kullan. |

## Sonraki adımlar

- [Bir resource kur](resource.md).

<small>Kaynaklar: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Erişim tarihi: 2026-12-13.</small>
