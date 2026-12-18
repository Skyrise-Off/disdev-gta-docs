---
title: "Performans ve iyi uygulamalar"
parent: "Geliştirici rehberi"
grand_parent: "Yerler"
nav_order: 6
permalink: "/tr/gta-v/places/guide/performance.html"
description: "Bir interior script'i, yakınında hiçbir interior yokken hiçbir şeye mal olmamalı, biri yakındayken az mal olmalı ve durduğunda dünyayı bulduğu gibi…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Performans ve iyi uygulamalar

Bir interior script'i, yakınında hiçbir interior yokken hiçbir şeye mal olmamalı, biri yakındayken az mal olmalı ve durduğunda dünyayı bulduğu gibi bırakmalıdır. Bu sayfa kuralları ve her birinin ardından gelen kod kalıbını listeler.

> Aşağıdaki sayılar DisDev IPL'in kendi tasarım hedeflerinden ve watcher tick'inin çevrimdışı bir benchmark'ından gelir; yayımlanmış bir oyun içi ölçümden değil. Oyun içi `resmon` değerleri hâlâ alınacak (**henüz doğrulanmadı**, DisDev IPL tasarım notlarında listelenir). Doğrulamak için kendi server'ında `resmon` kullan.

## Kurallar

### 1. Boştayken sıfır maliyet

Bir interior script'inin varsayılan durumu uykudur. "Yakınımda bir şey var mı?" diye sormak için her karede uyanan bir döngü, maliyetli bir resource'un olağan nedenidir.

- **O karede bir şey çizilmiyorsa `Wait(0)` yok.** Bir tabela çizmek, bir cepheyi cull etmek ve benzeri kare başına native'ler meşrudur; konum kontrolleri değildir.
- **Uzaktayken uzun uyu.** DisDev IPL, oyuncunun çevresindeki 9 ızgara hücresinde (her biri 256 m) hiç interior yoksa 1500 ms uyur ve yalnızca o hücreleri okur (`client/watcher.lua`). Bu tick'in çevrimdışı bir benchmark'ı tick başına yaklaşık 0,006 ms ölçtü; yani `resmon`'da yaklaşık 0,00 ms (`AUDIT-PERF.md`).
- **Yalnızca bir şey yüklenirken daha kısa uyu**: oyunun yüklemeyi bitirmediği bir interior'un yakınında 250 ms, en fazla 20 sn, sonra yeniden boşta.
- **Hiçbir şey yapılandırılmamışsa hiç döngü yok.** Bir tabela thread'i yalnızca tabela metni ayarlıysa başlar; culling thread'i yalnızca ona ihtiyaç duyan girdiler için vardır.

### 2. Kare başına iş yalnızca içerideyken

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Bu kontrol olmadan yalnızca mesafeyle kapılanan bir döngü, oyuncu yarıçap içinde sokakta dururken çizmeye devam eder (sayfa 4, tarif 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Farkı uygula, bir kez refresh et

- Hedef durumu `IsInteriorEntitySetActive` ile karşılaştır ve yalnızca farklı olanı değiştir (sayfa 3).
- Grup başına bir `RefreshInterior(interior)` ve hiçbir şey değişmediyse hiç.
- Server yazmalarını grupla: kaç değişiklik olursa olsun, tick başına veya en fazla 250 ms'de bir state bag yazması (sayfa 4, tarif 2).
- Hiçbir şeyi değiştirmeyen bir çağrı hemen dönmeli ve hiçbir şey yayımlamamalıdır (DisDev IPL'in API'si hiçbir şeyi değiştirmeyen bir çağrıyı yok sayar; README).

### 4. Oyuncunun göremediğini yükleme

- Uzak sahneleri varsayılan olarak kapalı tut (North Yankton, Cayo Perico adası: `config.lua` içinde `northyankton = false`, `cayoperico = false`).
- Entity set'leri, tint'leri ve timecycle'ları **yalnızca oyuncu yakındayken** iste (IPL'lerin kendisi erken istenir ve oyun tarafından mesafeye göre stream edilir; set'ler yaklaşınca uygulanır). Bu, `client/watcher.lua` ve `client/apply.lua` tasarımıdır.
- Build'in gösteremediği interior'ları atla (sayfa 1). Eksik bir paketi asla isteme.

### 5. Boşalt ve geri ver

Kaydettiğin her şey çıkışta veya resource durduğunda geri verilmelidir.

| Aldığın | Geri verme yolu |
|---|---|
| Bir render target | `ReleaseNamedRendertarget(name)`, yalnızca sen kaydettiysen ve son kullanıcısı durduğunda (sayfa 4) |
| Bir scaleform filmi | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| İstediğin bir model | `SetModelAsNoLongerNeeded(hash)` |
| Oluşturduğun bir nesne | `DeleteObject` / `onResourceStop` içinde sil |
| Kaldırdığın bir IPL (bir "eski durum") | Durumun kapatıldığında yeniden `RequestIpl(name)` (`client/apply.lua`: `removedIpls`) |
| İstediğin bir IPL | Artık istenmediğinde `RemoveIpl(name)`, yalnızca istediğin adlar için |
| Bir thread | Thread'in okuduğu bir `stop` bayrağı; çıkışta ayarla |
| Bir yer için ayarlanan bir dünya bayrağı | Ters bayrak (DisDev IPL'in ada ve prolog mini haritası yalnızca oyuncu yakındayken etkinleştirilir ve sonra kapatılır, `client/specials.lua`) |

Resource durduğunda yaptığın değişiklikleri geri al (`onResourceStop`): DisDev IPL tabelalarını durdurur ve değiştirdiklerini geri verir (`Watcher.stop`, `Signage.stopAll`).

> **Henüz doğrulanmadı:** oyunun kendisinin, oyuncu ayrıldığında bir interior'u kaldırıp yeniden yükleyip yüklemediği kaynaklarımızda belgelenmemiştir. DisDev IPL bunu yapabileceğini varsayar ("oyun onu kaldırabilir") ve dönüşte yeniden uygular. Sen de aynısını yap ve entity set durumunu ziyaretler arasında önbelleğe alma.

### 6. Kalıcılık

Seçilen durumun sahibi **server**'dır, **client** yalnızca gösterir.

- Seçimi server tarafında sakla: DisDev IPL resource key-value deposunu kullanır, değişen her interior için bir anahtar, boyutu sınırlı (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Küçük bir durum için SQL gerekmez; durum bir oyuncuya veya mülke aitse kendi veri tabanını kullan.
- Geri okuduğunu doğrula: bilinmeyen id'ler ve geçersiz değerler yok sayılır, kötü anahtarlar silinir (`Persist.readAll`).
- Seri değişikliklerde her değişiklikte kaydetme. Debounce uygula veya yalnızca varsayılandan farklı anahtarları kaydet.
- Kaydedilen durumu asla client belirlemez.

### 7. İyi bir komşu ol

- **Server başına bir IPL yükleyicisi** (sayfa 5).
- **İstemediğin IPL'lere dokunma.** Kendi kümeni takip et.
- **Resource'unda oyun dosyası yok.** DisDev IPL hiçbir Rockstar dosyası göndermez: IPL'ler, interior'lar ve entity set'ler oyuncunun kendi oyunundan adla yüklenir.
- **Testleri gönderilen client'ın parçası yapma**; debug aracını varsayılan olarak kapalı ve kapalıyken maliyetsiz tut (DisDev IPL: `disdev_ipl_debug` kapalıyken hiçbir thread çalışmaz).
- **Kullandığın her adı belgele** (IPL, set, archetype), gerektirdiği build ile birlikte; böylece sonraki geliştirici tahmin yürütmez.

## Ölçüm

- F8 konsolunda `resmon true` kaynak izleyiciyi açar (kullanım `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); client'ın geliştirici modunda olması gerekir). Resource'unun CPU sütununa sokakta, kapıda ve içeride dururken bak.
- Yalnızca kararlı durumu değil, değişikliklerin maliyetini görmek için bir seri deneme yap (art arda 40 stil değişikliği). DisDev IPL'in performans denetiminin öngördüğü plan budur.

> **Henüz doğrulanmadı:** denetim planı fonksiyon düzeyinde bir görünüm için `profiler` komutunu da kullanır. Bu komut yerel FiveM dokümanlarımızda yok; bu yüzden burada anlatılmaz; eklemeden önce resmî dokümanlara bak.

## Sık yapılan hatalar

- **Konumu algılamak için `Wait(0)`.** Yavaş yokla ve kare başına işi kapıla.
- **Her tick'te katalogdaki her interior'u kontrol etmek**, oyuncunun çevresindeki hücreler yerine.
- **Grup başına yerine set başına bir refresh.**
- **Oyuncu her hareket ettiğinde tam durumu yeniden yüklemek.** Farkı uygula.
- **Oyuncu ayrıldığında veya resource durduğunda bir render target'ı, bir filmi, bir modeli veya bir thread'i sızdırmak.**
- **"Temizlemek" için istemediğin IPL'leri kaldırmak.**
- **Kaydedilen durumu client'tan yazmak** veya her tuş vuruşunda kaydetmek.
- **Yalnızca çalışma zamanı değerlerini kalıcı kılmak** (handle'lar, thread id'leri). Yalnızca adları ve seçimleri kalıcı kıl.

## Kaynaklar

- DisDev IPL kaynağı: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- DisDev IPL tasarım notları (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
