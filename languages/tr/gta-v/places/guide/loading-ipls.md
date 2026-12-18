---
title: "IPL yükleme ve kaldırma"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 2
permalink: "/tr/gta-v/places/guide/loading-ipls.html"
description: "Bir IPL, client'tan ad verilerek üç native ile yüklenir. Zor kısım çağrılar değildir: hangi IPL'lerin birlikte gittiğini, hangilerini kaldırman gerektiğini…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL yükleme ve kaldırma

Bir IPL, client'tan ad verilerek üç native ile yüklenir. Zor kısım çağrılar değildir: hangi IPL'lerin birlikte gittiğini, hangilerini kaldırman gerektiğini ve birden fazla script'in birbirini bozmasını nasıl önleyeceğini bilmektir. Bu sayfa native'leri, sıralamayı, eski binaların görünmesini engelleyen "kaldırma" IPL'lerini ve oyunun kendi script'lerinin bize söylediklerini kapsar.

## Üç native

| Native | İmza | Taraf | Dosya |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

Taraf (yalnızca client), native veri tabanıyla karşılaştırılan DisDev IPL araştırmasının native tablosundan gelir (DisDev IPL tasarım notları, §5; native veri tabanı). `natives-gta` içindeki sayfalar yalnızca adları ve bir örnek verir; bu yüzden aşağıdaki davranış, çalışan yükleyicilerin yaptığıdır.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

Yukarıdaki IPL adı, DisDev IPL'in `data/mpexecutive.json` dosyasındaki Arcadius ofisinin "rich" stilidir.

Native'lerin senin için **yapmadığı** şeyler:

- IPL listesi dokümanlarda yoktur: adları veri dökümlerinden alırsın. DisDev IPL, kataloğunda adreslenebilir 895 IPL adı taşır (DisDev IPL tasarım notları, §7.6).
- IPL yalnızca oyuncunun oyununda DLC varsa var olur. Eski bir build'de istek işe yaramaz; bu yüzden build'e göre kapıla (sayfa 1).
- Okuduğumuz her iki yükleyici de client başladığında gereken her IPL için `RequestIpl` çağırır ve oyunun onları mesafeye göre stream etmesine izin verir. DisDev IPL'in yorumu: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Sıralama ve bağımlılıklar

Native'ler her seferinde tek bir ad alır ve interior yerleşimi ile cephe arasında sıralama garantisi yoktur. Okuduğumuz kodun yaptığı:

1. **İstenen durumun her IPL'ini tek geçişte iste** (bir ad tablosu), sonra oyunun stream etmesine izin ver. İki yükleyicide de çağrılar arasında `Wait` gerekmedi.
2. **Bir durum iste, sonra interior'a dokun.** Entity set'ler ve tint'ler yalnızca var olan ve hazır olan bir interior'da ayarlanabilir. Bunları uygulamadan önce `IsInteriorReady(interior)` kontrol et (sayfa 3).
3. İki durum birbirini dışlıyorsa **önce kaldır, sonra yerine geçeni iste** (aşağıya bak); böylece eski yerleşim yenisiyle birlikte hiç görünmez.

> **Henüz doğrulanmadı:** elimizdeki hiçbir kaynak, `RequestIpl`'in hemen ardından aynı karede bir interior native'i çağırmanın başarısız olup olamayacağını söylemiyor. Her iki yükleyici de `IsInteriorReady`'i bekleyerek bundan kaçınır. Sen de aynısını yap.

### Durumsuzluk: ne yüklediğini takip et

`IsIplActive` ucuzdur ve yaygın yardımcı fonksiyon şudur:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Bu, server'ların çoğunda kullanılan yükleyicinin yardımcısıdır (`lib/common.lua`, `EnableIpl` fonksiyonu). DisDev IPL, istediklerinin kendi tablosunu tutar ve `RemoveIpl`'i yalnızca kendi istediği adlar için ve sıradaki açık "kaldırma" listeleri için çağırır. Neden: iki resource dünyayı paylaşıyorsa, "benimkine benzeyen her şeyi kaldır" diğerini bozar.

> **Henüz doğrulanmadı:** zaten yüklü bir IPL için tekrarlanan `RequestIpl` çağrılarının zararsız olup olmadığı belgelenmemiştir. Bunlardan kaçın.

## IPL'leri kaldır: eski binalar, kopyalar ve boşluklar

Bazı harita güncellemeleri bir binayı değiştirir. Yeni durum tek bir IPL'dir; eski durum ise **kaldırılması** gereken diğer IPL'lerdir; aksi halde üst üste binen geometri (kopyalar), titreme veya yeni interior'un içinden görünen eski interior ortaya çıkar.

DisDev kataloğundan doğrulanmış bir örnek (`data/basegame.json`, `world.fix.fibfountain` girdisi):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Anlamı: "remove" yerleşimini iste ve iki inşaat alanı IPL'ini kaldır. Daha büyük bir örnek (`data/mp2025_02.json`, `mansions.villa.vinewood` girdisi) yeni villayı ve LOD'larını ister; özgün konağı, özgün prop'ları, özgün korkulukları, panjurları ve özgün yolları kaldırır:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

DisDev IPL'in uyguladığı kurallar (`client/apply.lua`, `Apply.iplPlan` ve `Apply.syncIpls`):

- herhangi bir aktif durumun istediği bir IPL, başka bir durum tarafından asla kaldırılmaz (isteyen kazanır);
- `remove` içinde listelenen bir IPL yalnızca kendi interior'u aktifken kaldırılır ve interior kapatıldığında **yeniden istenir**;
- aynı yerin diğer dışlayıcı durumlarının IPL'leri yüklüyse kaldırılır (`exclusiveWith`); böylece bir yerde aynı anda iki durum hiç olmaz.

### "Generic" IPL takası (LOD boşlukları)

Bazı villaların, oyuncu yakındayken kaldırılması gereken bir "generic" IPL'i vardır; aksi halde LOD'lar bozulur. Bir yükleyici bunu oyuncu 200 m içindeyken kaldırır ve bunun ötesinde yeniden ister. Bu elle yazılmış bir kuraldır (`client/specials.lua`, `mansionGenericSwap` etiketi; diğer yükleyicide aynı kural `lib/observers/mansionCullHandler.lua` içindedir ve 1000 ms'de bir yoklar). Yalnızca yavaş bir tick'te kontrol edilir, her karede değil.

## Oyunun kendi script'lerinin yaptıkları

Decompile edilmiş oyun script'lerini yalnızca bilgi için okuduk (hiçbir kod kopyalanmaz). Yüklemeyle ilgili doğrulanmış bilgiler:

- Interior'ları çalıştıran oyun script'leri (örneğin biker lab'ları için `am_mp_biker_warehouse`) interior üzerindeki **entity set'leri** değiştirir ve oda timecycle'ları ekler; esrar bitkisi aşamaları **kümülatiftir** (aşama 1, sonra 1 ve 2, sonra 1'den 3'e) (DisDev IPL tasarım notları, §6.1, FiveM dokümantasyonundan).
- Oyun, organizasyon ve kulüp adlarını render target'lar üzerinde scaleform filmleriyle çizer (sayfa 4); `am_mp_property_int` gibi script'lerde (`client/signage.lua` başlığı).

> **Henüz doğrulanmadı:** freemode script'inin oturum başında hangi IPL'leri istediği veya kaldırdığı ve hangi sırayla. Bu listeyi decompile edilmiş script'lerden çıkarmadık (dosyalar çok büyük; bkz. DisDev IPL araştırma notları, §1 "Limite de cette session"). O okunana kadar bu konudaki bir iddiaya güvenme.

## Sık yapılan hatalar

- **Aynı IPL'leri yükleyen iki resource** (klasik bir yükleyici artı seninki). Birbirleriyle çatışırlar: biri diğerinin istediğini kaldırır. Tek bir IPL resource'u çalıştır (sayfa 5).
- **İstemediğin bir IPL'i kaldırmak**; bu başka bir resource'u veya haritanın kendi düzeltme IPL'lerini bozar.
- **Bir yedek için kaldırma listesini unutmak**; sonra çift bina veya yeni olanın içinden özgün cepheyi görmek.
- **Bir IPL'i ona sahip olmayan bir build'de istemek**, sonra "boş" bir interior'da hata ayıklamak (sayfa 5).
- **Dışlayıcı bir durumu geri vermemek**: bir ofis stilini yalnızca yeni IPL'i isteyerek değiştirmek, eskisini yüklü bırakır. Önce eski stilin IPL'ini kaldır.
- **Her oyuncu için her şeyi yüklemek**, uzak sahneler dahil (North Yankton, Cayo Perico adası). DisDev IPL bunları varsayılan olarak kapalı tutar (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Kaynaklar

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- DisDev IPL tasarım notları
- DisDev IPL kaynağı: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, DisDev IPL katalog biçimi
- `bob74_ipl` (MIT, yalnızca okundu): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- FiveM dokümantasyonu
