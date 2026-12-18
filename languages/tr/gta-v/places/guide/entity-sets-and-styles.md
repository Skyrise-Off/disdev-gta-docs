---
title: "Entity set’ler, tonlar ve stiller"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 3
permalink: "/tr/gta-v/places/guide/entity-sets-and-styles.html"
description: "Bir interior var olduktan sonra görünümü çoğunlukla açıp kapattığın bir entity set listesinden ve bazıları için bir tint'ten oluşur. Bu sayfa interior…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Entity set’ler, tonlar ve stiller

Bir interior var olduktan sonra görünümü çoğunlukla açıp kapattığın bir **entity set** listesinden ve bazıları için bir **tint**'ten oluşur. Bu sayfa interior handle'ını bulmayı, set'leri değiştirmeyi, renklendirmeyi, `RefreshInterior`'ın ne zaman gerektiğini ve numaralı set kalıbını (`cash_set_01`'den `cash_set_24`'e) kapsar.

## Interior handle'ını bul

```lua
local interior = GetInteriorAtCoords(x, y, z)   -- 0 when there is no interior there
if interior ~= 0 and IsValidInterior(interior) and IsInteriorReady(interior) then
    -- safe to read or change entity sets
end
```

| Native | İmza | Notlar | Dosya |
|---|---|---|---|
| `GetInteriorAtCoords` | `(x, y, z) -> interior` | "Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0." Interior'un **içinde** bir nokta kullan. | [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3) |
| `GetInteriorAtCoordsWithType` | `(x, y, z, interiorType) -> interior` | Aynısı, ama interior tür adını sen verirsin. Doküman, `GetInteriorAtCoords`'un türsüz aynı sonucu döndürdüğünü not eder. Yalnızca paylaşılan bir yerde belirli bir archetype'ı hedeflemek için kullan. | [`GetInteriorAtCoordsWithType`](https://docs.fivem.net/natives/?_0x05B7A89BD78797FC) |
| `GetInteriorFromEntity` | `(entity) -> interior` | Entity dışarıdaysa `0`. | [`GetInteriorFromEntity`](https://docs.fivem.net/natives/?_0x2107BA504071A6BB) |
| `IsValidInterior` | `(interior) -> boolean` | Eskimiş handle'lara karşı koruma. | [`IsValidInterior`](https://docs.fivem.net/natives/?_0x26B0E73D7EAAF4D3) |
| `IsInteriorReady` | `(interior) -> boolean` | Interior değiştirilebilecek kadar yüklü. | [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E) |
| `GetInteriorLocationAndNamehash` | `(interior) -> position, nameHash` | Konum ve archetype ad hash'i; hangi interior'u aldığını kontrol etmek için kullan (sayfa 5). | [`GetInteriorLocationAndNamehash`](https://docs.fivem.net/natives/?_0x252BDC06B73FA6EA) |

Çalışan koddan notlar:

- Lua'da son native iki değer döndürür: `local _, hash = GetInteriorLocationAndNamehash(interior)` (DisDev IPL `client/apply.lua`).
- `GetInteriorAtCoords`, interior hâlâ stream edilirken `0` döndürebilir. DisDev IPL'in izleyicisi, oyuncu yakındayken en fazla 20 sn boyunca her 250 ms'de bir yeniden dener, sonra boşta tick'ine döner (`client/watcher.lua`: `LOADING_MS = 250`, `LOADING_TIMEOUT_MS = 20000`).
- Bir duvarda veya kapıda değil, **bir odanın ortasında** bir koordinat seç. DisDev'in kataloğu her girdi için "interior'un içinde bir nokta" kullanır (DisDev IPL araştırma notları, §7).

> **Henüz doğrulanmadı:** yukarıdaki native sayfaları `interiorType` string'inin anlamı hakkında bir şey söylemez. Doküman yorumu örnekler listeler (`"V_Michael"`, `"V_Franklins"`...) ama DisDev IPL kodu bu native'den kaçınır ve `GetInteriorAtCoords` artı bir archetype kontrolü kullanır.

## Entity set'leri değiştir

| Native | İmza | Dosya |
|---|---|---|
| `ActivateInteriorEntitySet` | `(interior, entitySetName)` | [`ActivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x55E86AF2712B36A1) |
| `DeactivateInteriorEntitySet` | `(interior, entitySetName)` | [`DeactivateInteriorEntitySet`](https://docs.fivem.net/natives/?_0x420BD37289EEE162) |
| `IsInteriorEntitySetActive` | `(interior, entitySetName) -> boolean` | [`IsInteriorEntitySetActive`](https://docs.fivem.net/natives/?_0x35F7DD45E8C0A16D) |
| `RefreshInterior` | `(interior)` | [`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) |

Hepsi client tarafı. Set adları tek bir interior'a ait düz string'lerdir (`walls_01`, `furnishings_02`, `cash_set_03`). Adlar interior'lar arasında paylaşılmaz; aynı ad birkaç interior'da bulunabilir.

```lua
local function setActive(interior, set, on)
    local active = IsInteriorEntitySetActive(interior, set)
    if on and not active then
        ActivateInteriorEntitySet(interior, set)
    elseif not on and active then
        DeactivateInteriorEntitySet(interior, set)
    end
end

setActive(interior, 'walls_02', true)
setActive(interior, 'walls_01', false)
RefreshInterior(interior)         -- once, after the batch
```

Neden önce `IsInteriorEntitySetActive` kontrol edilir: kodunu **idempotent** yapar. Aynı durumu iki kez uygulamak değişiklik maliyeti doğurmaz ve daha da önemlisi, bir refresh'e hiç gerek olup olmadığına karar vermeni sağlar.

### Stiller genellikle "dışlayıcı gruplardır"

Bir interior'un "stili" (tuğla veya düz duvarlar, üç mobilya paketi), pratikte **birinin** açık olması gereken bir entity set grubudur. Diğerlerini her zaman kapat:

```lua
-- Biker clubhouse 1, walls: exactly one of two
local WALLS = { 'walls_01', 'walls_02' }     -- from data/mpbiker.json, entry biker.clubhouse.1
for _, s in ipairs(WALLS) do setActive(interior, s, s == 'walls_02') end
```

"Kapatma" yarısını atlamak, iki duvar stilinin üst üste çizilmesinin en yaygın nedenidir.

## Tint'ler

Bazı entity set'ler bir renk indeksi kabul eder.

| Native | İmza | Dosya |
|---|---|---|
| `SetInteriorEntitySetColor` | `(interior, entitySetName, color)` | [`SetInteriorEntitySetColor`](https://docs.fivem.net/natives/?_0xC1F1920BAF281317) |

Dokümanlar dosyası eski native adına göre adlandırılmıştır (`_SET_INTERIOR_ENTITY_SET_COLOR`, takma ad `_SET_INTERIOR_PROP_COLOR`). Aynı native, native veri tabanında `SET_INTERIOR_ENTITY_SET_TINT_INDEX` adıyla görünür (native veri tabanı); DisDev IPL araştırması onu bu adla FiveM build 877'de eklenmiş olarak kaydeder ve citizenfx native dokümantasyonunun hâlâ `_COLOR` adını listelediğini not eder (DisDev IPL araştırma notları, §5). **Lua'da okuduğumuz her iki yükleyici de `SetInteriorEntitySetColor` çağırır** ve çalışır. Linter'ın veya editörün yalnızca `SetInteriorEntitySetTintIndex`'i biliyorsa, imza aynıdır.

```lua
setActive(interior, 'walls_01', true)
SetInteriorEntitySetColor(interior, 'walls_01', 4)   -- color index, interior-specific
RefreshInterior(interior)
```

Hatırlanacaklar:

- Renk indeksi bir RGB değeri değil, **interior'a özgü bir palet indeksidir**. Geçerli aralık interior'a bağlıdır: DisDev IPL her girdi için bir `max` saklar (`data/mp2025_02.json` içindeki Vinewood villası için 3, biker clubhouse duvarları için 9).
- **Set'i etkinleştir, sonra renklendir.** Okuduğumuz iki yükleyici de bu sırayla yapar. Etkin olmayan bir set'i renklendirmenin kalıcı olup olmadığı belgelenmemiştir (**henüz doğrulanmadı**; DisDev IPL'in kendi araştırması villa stilleri için "oyunda doğrulanacak" diye işaretler).
- **Tint'i geri okuyan bir native yoktur.** Ayarladığın değeri kendi tablonda tut (DisDev IPL araştırma notları, §5).
- Yanlış türü geçmek sessizdir: bir yükleyici set adının olması gereken yere bir boolean geçirdi ve tint hiç uygulanmadı (DisDev IPL araştırma notları, §2.6 madde 2).

## `RefreshInterior` ne zaman gerekir?

[`RefreshInterior`](https://docs.fivem.net/natives/?_0x41F37C3427C75AE0) için açıklama yoktur. Okuduğumuz kodun tutarlı olarak yaptığı:

- Bir **dizi** etkinleştirme, devre dışı bırakma ve renk değişikliğinden sonra interior için **bir kez** çağır.
- `SetInteriorRoomTimecycle`'dan sonra da çağır ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848) örneğinde gösterir).
- Hiçbir şey değişmediğinde çağırma. DisDev IPL hedef durumu etkin olanla karşılaştırır ve `RefreshInterior`'ı yalnızca bir şey değiştiyse çağırır (`client/apply.lua`, `Apply.interior`).
- Her karede veya tekil değişikliklerin döngüsünde çağırma.

> **Henüz doğrulanmadı:** kesin mekanizma (refresh'in neyi yeniden oluşturduğu) ve maliyeti. Bir DisDev araştırma notu, `RefreshInterior`'ın görsel maliyetini ölçülmemiş olarak işaretler: büyük bir set'i kaldırıp geri koymak interior'un titremesine neden olabilir (FiveM dokümantasyonu, "oyunda doğrulanacak"). Bir dekoru canlandırıyorsan, büyük bir entity set'i açıp kapatmak yerine küçük, hareketli nesneler spawn etmeyi tercih et.

## Numaralı set'ler: `cash_set_01`'den `cash_set_24`'e kalıbı

Birkaç interior, yalnızca bir sayıyla ayrılan bir set ailesi sunar. CEO ofislerinde `cash_set_01`'den `cash_set_24`'e kadar set bulunur; "swag" prop'ları üç doluluk seviyesinde gelir (`swag_art`, `swag_art2`, `swag_art3`). Adları elle yazma, üret:

```lua
local function cashSet(n) return ('cash_set_%02d'):format(n) end   -- cash_set_01 .. cash_set_24

--- Show "level" cash piles; everything above is hidden.
local function setCashLevel(interior, level)
    for n = 1, 24 do
        setActive(interior, cashSet(n), n <= level)
    end
    RefreshInterior(interior)
end
```

Cash set'lerin **kümülatif** olup olmadığı (set 03'ün 01 ve 02'yi içermesi) ya da her birinin ayrı bir yığın olup olmadığı kaynaklarımızda **doğrulanmamıştır** (DisDev IPL her birini bağımsız bir seçenek olarak modeller ve seviye başına mantığın doğrulanması için oyun script'lerine ihtiyaç duyulduğunu söyler: **henüz doğrulanmadı**). Yukarıdaki kod `n <= level`'ı "seviyeye kadar yığınları göster" olarak ele alır; bu bir görüntü tercihidir, oyun hakkında bir iddia değil.

Kümülatif davranışın **doğrulandığı** yerler:

- Biker clubhouse stash'leri: üç seviye, kümülatif: seviye 2 = `meth_stash1` + `meth_stash2` (`data/mpbiker.json`, `stash_meth` varyantı; FiveM dokümantasyonu, §3).
- Esrar çiftliği bitki aşamaları: aşama 1, sonra 1 ve 2, sonra 1'den 3'e (DisDev IPL araştırma notları, §6.1).
- Kokain lab'ı: oyun yükseltilmiş lab için `table_equipment` **ve** `table_equipment_upgrade`'i birlikte açar; başka bir yükleyici birini diğeriyle değiştirir (DisDev IPL araştırma notları, §6.1).

## Oda timecycle'ları (isteğe bağlı)

Tek bir odanın ışığını renklendirmek için (DisDev IPL bunu bazı lab'lar için yapar):

```lua
local room = GetInteriorRoomIndexByHash(interior, GetHashKey('room_name_here'))
if room ~= -1 and GetInteriorRoomTimecycle(interior, room) ~= GetHashKey('your_timecycle') then
    SetInteriorRoomTimecycle(interior, room, GetHashKey('your_timecycle'))
    RefreshInterior(interior)
end
```

Üçü de native'lerde bulunur. Timecycle modifier adlarını kullanmadan önce oyun verisinde kontrol et (oyun verisi).

## Sık yapılan hatalar

- Interior'un yanındaki **sokakta bir koordinat kullanmak**: `GetInteriorAtCoords` `0` döndürür.
- **`IsInteriorReady`'den önce set uygulamak.** Okuduğumuz iki yükleyici de önce geçerli ve hazır bir handle'ı bekler; çok erken çağırmanın etkisi belgelenmemiştir (**henüz doğrulanmadı**), bu yüzden buna güvenme.
- **Dışlayıcı bir grubun diğer üyelerini kapatmamak**, aynı anda iki stile yol açar.
- **24 set adını elle yazıp** birini yanlış yazmak. Üret.
- **Set başına bir `RefreshInterior`**: grupla, sonra bir kez refresh et.
- **Oyuncu her hareket ettiğinde her şeyi yeniden uygulamak.** **Farkı** uygula ve yalnızca bir şey değiştiğinde.
- **Sahibi olmadığın bir interior'a set uygulamak** (aynı yerdeki özel bir MLO): önce archetype'ı kontrol et (sayfa 5).
- **Durumun kalıcı olmasını beklemek.** Entity set'ler client'ta çalışma zamanı durumudur. DisDev IPL, oyuncu ayrıldığında uyguladığını unutur ("oyun onu kaldırabilir") ve dönüşte yeniden uygular (`client/apply.lua`, `Apply.forget`). Aynısını yap (sayfa 6).

## Kaynaklar

- native'ler `INTERIOR` (`GetInteriorAtCoords`, `GetInteriorAtCoordsWithType`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive`, `SetInteriorEntitySetColor`, `RefreshInterior`)
- native'ler (`GetInteriorRoomIndexByHash`, `SetInteriorRoomTimecycle`, `GetInteriorRoomTimecycle`)
- native veri tabanı
- DisDev IPL kaynağı: `client/apply.lua`, `client/watcher.lua`, `data/mpexecutive.json`, `data/mpbiker.json`, `data/mp2025_02.json`
- DisDev IPL tasarım notları, `bob74_ipl` (MIT, yalnızca okundu): `dlc_bikers/clubhouse1.lua`, `lib/common.lua`
