---
title: "Sorun giderme"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 5
permalink: "/tr/gta-v/places/guide/troubleshooting.html"
description: "Bir interior siyah, boş, zemini eksik, titreşen veya \"karışmış\" olduğunda neden neredeyse her zaman kısa bir listedendir. Bu sayfa önce belirti tablosunu,…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Sorun giderme

Bir interior siyah, boş, zemini eksik, titreşen veya "karışmış" olduğunda neden neredeyse her zaman kısa bir listedendir. Bu sayfa önce belirti tablosunu, sonra nedeni en hızlı bulduran sırayla kontrolleri verir.

> Yalnızca oyun verisinde, FiveM dokümanlarında veya çalışan kodda doğruladığımız nedenler gerçek olarak belirtilir. Makul ama doğrulanmamış nedenler **olası** der. Boşluklar **henüz doğrulanmadı** olarak işaretlenir.

## Belirti tablosu

| Belirti | Doğrulanmış veya olası neden | Kontrol | Çözüm |
|---|---|---|---|
| Interior **siyah veya boş**, prop yok | Oyun build'i o paket için çok eski | Client `GetGameBuildNumber()` ile paket tablosunu karşılaştır (sayfa 1) | `sv_enforceGameBuild`'i en az paketin build'ine yükselt veya interior'u eski build'lerde gizle |
| Aynı | IPL hiç istenmedi veya başka bir script tarafından kaldırıldı | F8 konsolunda `IsIplActive(name)` | İste; kimin kaldırdığını bul ("iki IPL resource'u" bölümüne bak) |
| Aynı | Interior hâlâ stream ediliyor | `IsInteriorReady(interior)` `false` | Bekle ve yeniden dene. DisDev IPL, oyuncu yakındayken en fazla 20 sn boyunca her 250 ms'de bir yeniden dener |
| Aynı | Interior'u yanlış koordinatta aradın | `GetInteriorAtCoords` `0` döndürür | Bir odanın ortasında bir nokta kullan |
| Aynı, yalnızca bir **oyun güncellemesinden** sonra | Koda gömülü bir interior id'si artık uyuşmuyor | Kodunda sayısal id ara | Id'yi çalışma zamanında bul (başka bir yükleyicideki aynı raporların olası nedeni, DisDev IPL araştırma notları, §2.6 madde 1; olası, kanıtlanmış değil) |
| Prop'lar veya mobilyalar **eksik**, duvarlar çıplak | Entity set'ler uygulanmadı veya interior hazır olmadan uygulandı | `IsInteriorEntitySetActive(interior, set)` | `IsInteriorReady` sonrası uygula, sonra bir kez `RefreshInterior` |
| **İki stil üst üste** | Dışlayıcı bir grup yarı açık bırakıldı | Grubun etkin set'lerini listele | Diğerlerini kapat (sayfa 3) |
| **Yanlış renk** veya tint yok | Renklendirilirken set etkin değildi, yanlış tür geçirildi veya indeks aralık dışı | Set adı bir string; indeks interior'un aralığı içinde | Etkinleştir, sonra `SetInteriorEntitySetColor`, sonra refresh |
| **Haritada delik**, zemin eksik, binalar yarım | Temel harita düzeltme IPL'leri yüklü değil veya bir "remove" IPL'i yedeği olmadan uygulandı | Bilinen bir yükleyicinin temel düzeltme listesiyle karşılaştır (`gtav/base.lua`, manifest yorumu "Base IPLs to fix holes" der) | Paketin düzeltme ve LOD IPL'lerini yükle; remove ve yedeği birlikte tut (sayfa 2) |
| **Çift bina**, kopya prop'lar, yeni olanın içinden eski cephe | Özgün durumun IPL'leri hâlâ yüklü | Eski durumun her IPL'i için `IsIplActive` | Eski durumun IPL'lerini kaldır (sayfa 2, "IPL'leri kaldır") |
| Bir villanın yakınında bozuk LOD'lar | Yakınındayken villanın "generic" IPL'i hâlâ yüklü | Villaya mesafe | Yaklaşık 200 m içinde kaldır, ötesinde yeniden iste (sayfa 2) |
| **Cephe titriyor** veya interior'u gizliyor (The Contract ajansları) | Bir cephe modeli interior'u örtüyor ve cull edilmesi gerekiyor | İçeridesin ve cephe hâlâ çiziliyor | Her karede, yalnızca içerideyken `EnableExteriorCullModelThisFrame(model)` ve `DisableOcclusionThisFrame()` (aşağıya bak) |
| Bir stili değiştirdikten sonra titreme | **Olası:** `RefreshInterior` çok kez çağrıldı veya eski bir durum hâlâ yüklü | `RefreshInterior` çağrılarını say | Grup başına bir refresh; önce eski IPL'i kaldır |
| **Eksik doku**, beyaz veya dokusuz prop'lar | **Henüz doğrulanmadı:** tek bir nedeni söyleyecek kadar doğrulanmış kanıt yok. Bir yükleyicinin takipçisindeki raporlar yeni build'lerden sonra LOD'lar ve dokularla ilgilidir (o projenin 123, 185, 187, 189, 192 numaralı issue'ları, DisDev IPL araştırma notları, §2.7) | Paketin `*_lod` / `*_legacy_fixes` IPL'i var mı? **Olası** | Paketin LOD ve düzeltme IPL'lerini yükle; tam build'de test et |
| Tabela veya ad ekranı **boş** | Render target kaydedilmedi/bağlanmadı, film yüklenmedi veya çizim interior dışında yapılıyor | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Sayfa 4'teki tarif 5'i izle |
| DisDev IPL'in debug panelinde archetype **DIFFERENT** | Aynı yerde özel bir MLO stream ediliyor (aşağıya bak) | Panel satırı `archetype <name> - DIFFERENT (custom MLO?)` | Yerin sahibi birinin olmasına izin ver; DisDev IPL interior'a dokunmaz |
| **İki IPL resource'u** çalışıyor | İkisi de aynı interior'ları yükler ve stiller, birbirinin işini bozar | Server konsolu, resource listesi | Biri hariç hepsini durdur (aşağıya bak) |
| Legacy'de çalışıyor, **Enhanced**'da hiçbir şey yok | İçerik Enhanced build'inde yok veya bir dosya `stream` içinde | Platformu algıla (sayfa 1) | Yalnızca Enhanced'a özel dosyaları `stream_enhanced` içinde gönder ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": bir oyun interior'unun üstünde özel bir MLO duruyor

Bir harita paketi, tam bir oyun interior'unun bulunduğu yerde kendi interior'unu stream edebilir. O zaman `GetInteriorAtCoords` **onların** handle'ını döndürür ve oyunun entity set'lerini ona uygulamak işe yaramaz (veya onu bozar).

DisDev IPL, bulduğu interior'un archetype'ını beklediğiyle karşılaştırır:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Kontrol başarısız olduğunda resource **o interior'a dokunmaz** ve orada yüklediğini geri verir (`client/apply.lua`: `isOurs`, `markConflict`). Bir girdinin archetype'ı bilinmiyorsa kontrol atlanır; böylece asla yanlış alarm olmaz.

Nasıl görülür: DisDev IPL'in debug paneli (varsayılan olarak kapalı; `server.cfg` içinde `setr disdev_ipl_debug true`, sonra ACE `command.ipldebug` gerektiren `/ipldebug` komutu) id'yi, archetype'ı, hash'i, etkin set'leri ve build'i yazdırır ve archetype beklenen olmadığında `DIFFERENT (custom MLO?)` ekler.

Aynısını kendi script'inde yapmak için, oyun interior'unun archetype hash'ini bir kez not et (değiştirilmemiş bir server'da içinde `GetInteriorLocationAndNamehash` yazdır) ve çalışma zamanında karşılaştır. DisDev IPL'de bir interior'u id'siyle `Config.Disabled` ile de atlayabilirsin.

Bunun olduğu tipik kombinasyonlar: temel oyunun olanının yerine geçen bir polis karakolu, araç galerisi veya hastane MLO'su. Bir yükleyicinin takipçisinde bunun gibi birçok rapor vardır (DisDev IPL araştırma notları, §2.7, "Conflits avec des MLO").

## Aynı anda iki IPL resource'u

Aynı interior'lar için hem IPL isteyen ve kaldıran hem de entity set'leri değiştiren iki resource, başlangıç zamanlamasına bağlı bir sırayla birbirinin işini bozar: sonuçlar bir yeniden başlatmadan diğerine değişir.

- DisDev IPL, başlangıçta ve herhangi bir resource başladığında şu tam resource adlarını kontrol eder: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs` ve `<name> is also running: both will fight over the same interiors. Stop one of them.` uyarısını yazdırır (`server/conflicts.lua`). Onları **durdurmaz** ve adı değiştirilmiş bir klasör algılanmaz. Yalnızca `bob74_ipl` adı bir resource olarak doğrulanmıştır; diğer adlar topluluk listelerinden kaydedilmiştir ve yeniden kontrol edilmesi gerekir (DisDev IPL araştırma notları, §2.8).
- **Yap:** tam olarak bir IPL yükleyicisi çalıştır. Diğerini `server.cfg`'den kaldır (`ensure`) ve yeniden başlat.
- Diğer yükleyiciye **bağımlı** bir resource (listedeki biri `bob74_ipl`'in bir uzantısı olarak tanımlanır) basitçe durdurulamaz; önce kendi notlarını oku.
- Bir IPL yükleyicisi değil ama ilgili: senin de istediğin adlar için `RemoveIpl` çağıran her script.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) başka bir resource'un çalışıp çalışmadığını söyler (`started`, `starting`).

## Build çok eski

Eski bir build'e sahip bir client'ta, daha yeni bir paketin interior'u hiç var olmayabilir. DisDev IPL, interior'un `minBuild`'ini build ile karşılaştırır (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) ve:

- o interior için hiçbir şey yapmaz (yarım yüklü durum yok, Lua hatası yok);
- server konsolunda bir kez bildirir: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- onu `needs_build` nedeniyle kullanılamaz olarak listeler (`ListInteriors` ve `GetInterior` bunu döndürür).

Çözüm: `server.cfg` içinde `sv_enforceGameBuild <build>` ayarla (yalnızca başlangıçta, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) ve yeniden başlat.

## Cephe culling (The Contract ajansları ve benzerleri)

Bir cephe modeli bir interior'u örttüğünde, oyuncu içerideyken her karede render'a bildir:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Bunu **yalnızca oyuncu o interior'un içindeyken** var olan bir thread'de çalıştır (sayfa 4, tarif 3). DisDev IPL bunun için her katalog girdisinde bir `exteriorCull:<model>` etiketi kullanır. Başka bir yükleyici, oyuncu yerdeyken aynı döngüyü `Wait(0)` ile çalıştırır; kaçınılması gereken kısım budur.

> **Henüz doğrulanmadı:** ajans başına cephe model adları DisDev IPL'in `data/mpsecurity.json` dosyasındadır; yalnızca o DLC için geçerli oldukları için burada listelemedik.

## Hızlı tanı sırası

1. Build yeterince yüksek mi? (client `GetGameBuildNumber()`)
2. IPL etkin mi? (`IsIplActive`)
3. Bir interior alıyor musun? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Doğru interior mu? (`GetInteriorLocationAndNamehash`, hash'i karşılaştır)
5. Set'ler açık mı? (`IsInteriorEntitySetActive`)
6. Başka bir resource onu değiştiriyor mu? (resource listesi; yalnızca bir yükleyici)

## Sık yapılan hatalar

- **Interior'un doğru olduğunu kontrol etmeden önce set'lerde hata ayıklamak.**
- **Sorunun her client'ta aynı olduğunu varsaymak.** Legacy ve Enhanced client'ları ve farklı build'lerdeki client'lar farklı olabilir.
- **Bir çakışmayı her şeyi iki kez yükleyerek "düzeltmek".** Bunun yerine iki resource'tan birini durdur.
- **Build'i kontrol etmek yerine hatayı susturmak.** Eksik bir paket bir yapılandırma gerçeğidir, script'teki bir hata değil.
- **Debug aracını üretimde açık bırakmak**; DisDev IPL'inki varsayılan olarak kapalıdır ve kapalıyken hiçbir maliyeti yoktur.

## Kaynaklar

- native'ler `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- DisDev IPL kaynağı: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- DisDev IPL tasarım notları (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, yalnızca okundu): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
