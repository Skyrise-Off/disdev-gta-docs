---
title: "Kavramlar"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 1
permalink: "/tr/gta-v/places/guide/concepts.html"
description: "Her IPL veya interior konusunda altı sözcükle karşılaşırsın: IPL, interior, entity set, MLO, ytyp ve archetype. Bunları karıştırmak, \"benim server'ımda…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kavramlar

Her IPL veya interior konusunda altı sözcükle karşılaşırsın: IPL, interior, entity set, MLO, ytyp ve archetype. Bunları karıştırmak, "benim server'ımda çalışıyor ama seninkinde çalışmıyor" durumunun ilk nedenidir. Bu sayfa her sözcüğe tek ve kesin bir anlam verir, birbirleriyle nasıl bağlandıklarını gösterir ve bir interior'un var olup olmadığına karar veren oyun build kurallarıyla biter.

> Yalnızca doğrulanmış bilgiler. Oyun verisinde, FiveM dokümanlarında veya çalışan kodda doğrulayamadığımız her şey **henüz doğrulanmadı** olarak işaretlenir.

## Sözlük

| Sözcük | Ne olduğu | Lua'dan nasıl dokunulur |
|---|---|---|
| **IPL** | Oyunun stream ettiği adlandırılmış bir harita dosyası. Yüklemek harita içeriği ekler (ya da "kaldırma" IPL'lerinde kaldırır): bir interior yerleşimi, bir cephe, prop'lar, bir LOD düzeltmesi. | `RequestIpl(name)`, `RemoveIpl(name)`, `IsIplActive(name)` (client) |
| **Interior** | Oyunun bir harita interior tanımından çalışma zamanında oluşturduğu nesne. Ona bir tam sayı **interior id** (bir handle) ile başvurulur. `0`, "yok / dışarıda" anlamına gelir. | `GetInteriorAtCoords`, `GetInteriorFromEntity`, `IsValidInterior`, `IsInteriorReady` (client) |
| **Oda** | Bir interior'un alt bölümü (oturma odası, banyo). Odaların bir interior içinde bir indeksi ve bir ad hash'i vardır. | `GetInteriorRoomIndexByHash`, `GetInteriorRoomName`, `GetInteriorRoomCount` |
| **Entity set** | Tek bir interior'a ait olan ve çalışma zamanında açılıp kapatılabilen adlandırılmış prop, duvar veya mobilya grubu (`walls_01`, `cash_set_03`...). | `ActivateInteriorEntitySet`, `DeactivateInteriorEntitySet`, `IsInteriorEntitySetActive` |
| **MLO** | "Map LOcation" interior: odaları, portalları ve kendi çarpışması olan bir interior'un dosya biçimi. Rockstar'ın interior'ları MLO'dur; harita yapımcılarından satın aldıkların da öyle. | Onu çağırmazsın; stream edersin (resource'un `stream/` klasörü) |
| **ytyp / archetype** | Bir `.ytyp` dosyası **archetype**'ları bildirir: oyunun harita nesneleri (bir MLO dahil) oluşturmak için kullandığı tanımlar (ad, model, flag'ler). Bir harita yerleşimi (`.ymap` veya bir IPL) sonra bir archetype'a adıyla işaret eder. | `GetInteriorLocationAndNamehash` bir interior'un archetype ad hash'ini döndürür |

FiveM asset kılavuzu aynı ytyp ve archetype ilişkisini harita yapımcısı tarafından anlatır: ytyp araçta oluşturulur, içine archetype'lar eklenir ve yerleştirilen entity'ler bir archetype'ı adıyla seçer ([docs.fivem.net/docs/assets-manual/beginner-series/part-3/](https://docs.fivem.net/docs/assets-manual/beginner-series/part-3/), `part-4.md`).

### Nasıl bağlanırlar

```
IPL "bkr_biker_interior_placement_interior_0_biker_dlc_int_01_milo"   <- the placement file
   |  places one instance of
   v
MLO archetype "bkr_biker_dlc_int_01"                                  <- declared in a ytyp
   |  the game builds, at runtime
   v
interior id 246273 (example value, never hardcode it)                 <- the handle you use
   |  which exposes
   +-- rooms (by index / name hash)
   +-- entity sets: "walls_01", "walls_02", "furnishings_01", ...    <- what you switch
```

Yukarıdaki "IPL adı + archetype adı" eşleşmesi, oyunla karşılaştırılarak doğrulanan DisDev IPL katalog girdisi `biker.clubhouse.1`'den (`mpbiker.json`: `ipls.base` ve `archetype`) gelir. IPL liste verisi ayrıca her yerleşim IPL'sinin MLO adını da taşır (DisDev IPL tasarım notları, §1, kaynak D1).

## Interior id ve oda

**Interior id**, interior'un tamamını tanımlar. Bir **oda** yalnızca bir interior'a göre var olur:

```lua
local ped = PlayerPedId()
local interior = GetInteriorFromEntity(ped)           -- 0 when outside
local roomHash = GetRoomKeyFromEntity(ped)
local room     = GetInteriorRoomIndexByHash(interior, roomHash)  -- -1 on failure
if room ~= -1 then print(GetInteriorRoomName(interior, room)) end
```

([`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8) ve `GetInteriorRoomName.md` içindeki örnekten uyarlanmıştır.)

Odalar, timecycle modifier gibi oda düzeyindeki efektler için önemlidir: `SetInteriorRoomTimecycle(interior, roomIndex, timecycleHash)` ardından `RefreshInterior(interior)` ([`SetInteriorRoomTimecycle`](https://docs.fivem.net/natives/?_0x31C9A848)).

**Bir interior id'sini asla koda gömme.** DisDev IPL araştırması en çok kullanılan yükleyicinin kodunu okudu ve id'lerin sabit değer olarak yazıldığını buldu (`interiorId = 246273`). Id'ler build'e ve yükleme sırasına bağlıdır ve yükleyicinin issue takipçisinde yeni oyun build'lerinden sonra bozulan interior'lara dair raporlar vardır (o projenin 183 ve 186 numaralı issue'ları). Olası neden bu sabit değerlerdir (DisDev IPL tasarım notları, §2.6 madde 1 ve §2.7; "olası", kanıtlanmış değil). Id'yi çalışma zamanında `GetInteriorAtCoords(x, y, z)` ve interior'un içinde kalan bir koordinatla bul (bkz. sayfa 3).

## Bazı interior'lar neden hiçbir IPL olmadan var olur

Her interior bir IPL ile açılmaz. İki durum doğrulanmıştır:

1. **Temel haritanın parçası olan interior'lar.** Üç kahramanın evleri, ilkinin garajı ve diğerleri için istenecek bir IPL yoktur. DisDev kataloğunda bunlar boş bir IPL listesi (`"ipls": { "base": [], "byStyle": {} }`) ve `data/basegame.json` içinde yalnızca bir archetype (`v_michael`, `v_franklinshouse`, `v_trevors`...) olan girdilerdir. Dünya stream edilir edilmez var olurlar; içlerindeki entity set'ler yine de değiştirilebilir.
2. **Özel bir MLO resource'unun eklediği interior'lar.** Bir `.ytyp` ve `.ymap` stream eden bir harita resource'u, interior'unu hiçbir IPL olmadan oluşturur (oyunun IPL listesinde değildir). Böyle bir MLO'nun bir oyun interior'unun olacağı yere konması durumunda ne olduğunu sayfa 5'te gör.

Tersine, bir katalog girdisinin **hiç entity set'i olmayabilir** ve yalnızca IPL'lerden oluşabilir (bir cephe, bir tabela, bir harita düzeltmesi). DisDev kodu bu durumda interior handle'ı istemeyerek bunu ele alır.

> **Henüz doğrulanmadı:** oyunun bir yerleşimden bir interior'u ne zaman oluşturduğuna karar veren kesin dahili kural (mesafe, stream önceliği). Kaynaklarımızda belgelenmemiştir; gözlenen davranış sayfa 2'dedir.

## Build gereksinimleri: `minBuild`, Legacy ve Enhanced

Her DLC interior ekler. Bir FiveM server'ı, client'ların çalıştırdığı oyun build'ini `sv_enforceGameBuild` ile seçer ve "her build, kendisinden öncekilerin tüm içerik ve değişikliklerini içerir" ([docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), `sv_enforceGameBuild`). Yani bir paketle gelen bir interior, **en az** o paketin build'ini gerektirir:

| `sv_enforceGameBuild` | Paket | Pazarlama adı |
|---|---|---|
| 1 | base | Hiçbir DLC olmadan temel oyun |
| 1604 | mpchristmas2018 | Arena War (ve öncesindeki her paket) |
| 2060 | mpsum | Summer Special (kumarhane ve kumarhane soygunu içeriği dahil) |
| 2189 | mpheist4 | Cayo Perico Heist |
| 2372 | mptuner | Los Santos Tuners |
| 2545 | mpsecurity | The Contract |
| 2612 | mpg9ec | (FiveM tablosunda adı yok) |
| 2699 | mpsum2 | The Criminal Enterprises |
| 2802 | mpchristmas3 | Los Santos Drug Wars |
| 2944 | mp2023_01 | San Andreas Mercenaries |
| 3095 | mp2023_02 | The Chop Shop |
| 3258 | mp2024_01 | Bottom Dollar Bounties |
| 3407 | mp2024_02 | Agents of Sabotage |
| 3570 | mp2025_01 | Money Fronts |
| 3751 | mp2025_02 | A Safehouse in the Hills |
| 3889 | mp2026_01 | The Kortz Center Heist |

Kaynak: [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/). `GetGameBuildNumber` ayrıca olası FiveM değerleri arasında 3323 ve 3788'i de listeler ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)); ancak bunlar o tablodaki `sv_enforceGameBuild` seçenekleri değildir. Bazı veri dökümlerinde ve bir yükleyicinin manifest yorumunda görülen 3717 değeri bir server seçeneği değildir (DisDev IPL tasarım notları, §3).

Build bir script'te nasıl okunur:

| Taraf | Çağrı | Sonuç |
|---|---|---|
| İstemci | `GetGameBuildNumber()` | Çalışan build. `>=` ile karşılaştır: herkese açık olanlardan daha yüksek dahili build'ler vardır (DisDev IPL araştırma notları, §3). |
| Sunucu | `GetGameBuildNumber()` | Her zaman `0` ([`GetGameBuildNumber`](https://docs.fivem.net/natives/?_0x804B9F7B)). Bunun yerine convar'ı oku: `GetConvarInt('sv_enforceGameBuild', 0)`; `0` veya tanımsız, FiveM'in varsayılan build'i anlamına gelir (DisDev IPL'in `shared/build.lua` dosyasında 1604). |

`GetConvarInt` [`GetConvarInt`](https://docs.fivem.net/natives/?_0x935C0AB2) içinde belgelenmiştir.

### Legacy ve Enhanced

GTA V Enhanced için FiveM yalnızca en son build'i destekler (yazı sırasında The Kortz Center Heist); bu build varsayılan olarak yüklenir ve `sv_enforceGameBuild 1`, DLC'siz temel oyunu yükler. Tablodaki eski build'ler yalnızca Legacy için geçerlidir ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), "Gamebuilds"; [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)).

Interior'lar için bu şu anlama gelir: Enhanced'da en son build'in her interior'u kullanılabilir ve bir resource, Enhanced client'larında `stream` yerine geçen bir `stream_enhanced` klasöründe yalnızca Enhanced'a özel stream dosyaları gönderebilir (`legacy-vs-enhanced.md`, "stream_enhanced Folder").

**Kaynaklarımızda "bu client Enhanced mı?" diye soran resmî bir native yoktur.** DisDev IPL bunu client'ta, yalnızca Enhanced paketinde bulunan bir modelin oyun verisinde olup olmadığını sorarak algılar:

```lua
local isEnhanced = IsModelInCdimage(GetHashKey('s95'))  -- model name used by DisDev IPL (shared/build.lua)
```

`IsModelInCdimage` [`IsModelInCdimage`](https://docs.fivem.net/natives/?_0x35B9E0803292B641) içinde belgelenmiştir. Server, client oyun dosyalarını göremez; bu yüzden Legacy varsayar ve her client'ın gösteremediğini atlamasına izin verir.

> **Henüz doğrulanmadı:** `s95`'in en son build'de hâlâ en iyi yoklama modeli olduğunu gerçek bir Enhanced client ile doğrula; DisDev IPL henüz yalnızca Enhanced'a özel bir interior bildirmedi (DisDev IPL araştırma notları, §4).

## Sık yapılan hatalar

- **"Interior" ile "IPL"i aynı şey sanmak.** Bir IPL yalnızca bir cephe veya bir düzeltme olabilir; bir interior hiçbir IPL olmadan var olabilir.
- **Bir koordinat listesinden veya başka bir script'ten kopyalanan interior id'sini koda gömmek.** Çalışma zamanında koordinatlardan bul.
- **Bir DLC interior'unu, ona sahip olmayan bir build'de istemek.** Önce build'i kontrol et. `GetInteriorAtCoords`, koordinatlarda interior yoksa `0` döndürür ([`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3)); handle'ı kullanmadan önce her zaman `0` kontrolü yap.
- **Server'da `GetGameBuildNumber()` çağırıp "build 0" sonucuna varmak.**
- **Build'i `==` ile karşılaştırmak.** `>=` kullan.
- **Özel bir MLO ile oyun interior'unun aynı yeri paylaşabileceğini varsaymak.** Paylaşamazlar; bkz. sayfa 5.

## Kaynaklar

- [`GetInteriorAtCoords`](https://docs.fivem.net/natives/?_0xB0F7F8663821D9C3), `GetInteriorFromEntity.md`, `IsValidInterior.md`, `IsInteriorReady.md`, `ActivateInteriorEntitySet.md`, `GetRoomKeyFromEntity.md`
- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`, `IsModelInCdimage.md`
- [`GetInteriorRoomIndexByHash`](https://docs.fivem.net/natives/?_0xE0EE05F8), `GetInteriorRoomName.md`, `GetInteriorRoomCount.md`, `SetInteriorRoomTimecycle.md`, `GetGameBuildNumber.md`, `GetConvarInt.md`
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [docs.fivem.net/docs/assets-manual/beginner-series/](https://docs.fivem.net/docs/assets-manual/beginner-series/)
- DisDev IPL kaynağı (`shared/build.lua`, `data/basegame.json`, `data/mpbiker.json`) ve DisDev IPL tasarım notları
