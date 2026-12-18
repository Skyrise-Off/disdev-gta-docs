---
title: "Streaming ve asset sınırları"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 9
permalink: "/tr/fivem/tutorials/streaming.html"
description: "\"Streaming\", FiveM'in özel oyun dosyalarını (modeller, dokular, haritalar, collision'lar) oyunculara göndermesi ve onları oyunun kendi dosyaları gibi…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming ve asset sınırları

"Streaming", FiveM'in özel oyun dosyalarını (modeller, dokular, haritalar, collision'lar) oyunculara göndermesi ve onları oyunun kendi dosyaları gibi yüklemesidir. Kullanımı basittir, ama ağır asset'ler görünmez arabaların, eksik dokuların ve uzun indirmelerin ilk nedenidir.

## Stream klasörü nasıl çalışır

- Bir resource'un `stream/` klasöründeki her dosya (alt klasörler dahil) client'lara gönderilir ve oyuna kaydedilir. Manifest satırı gerekmez.
- GTAV Enhanced için FiveM'de, varsa bir `stream_enhanced/` klasörü `stream/` **yerine** yüklenir. Bir resource, Legacy ve Enhanced'ı desteklemek için ikisini birden gönderebilir.
- Dosyalar **adla** eşleştirilir. `police.yft`'yi stream eden iki resource çekişir: en son başlayan kazanır. Bir oyun dosyası gibi adlandırılmış bir dosya onun yerine geçer.
- Veri dosyaları (`.meta`) stream edilmez: onları `files` ve `data_file` ile bildir (bkz. [Araç ekle](vehicles.md)).

| Uzantı | İçerik |
|---|---|
| `.yft` | Fragment model (araçlar, kırılabilir nesneler) |
| `.ydr` | Drawable model (prop'lar) |
| `.ydd` | Drawable sözlüğü (kıyafetler, ped parçaları) |
| `.ytd` | Doku sözlüğü |
| `.ybn` | Çarpışma |
| `.ymap` / `.ytyp` | Harita yerleşimi / archetype'lar |
| `.ymt` | Ped varyasyon verisi (kıyafetler) |
| `.ypt` | Parçacık efektleri |

## 1. Boyut uyarılarını izle

Bir resource başladığında server konsolu stream edilen her asset'i kontrol eder. Bir boyutun üstünde şu gibi bir uyarı yazdırır:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Dikkat:** Her uyarıyı bir hata olarak ele al. Topluluk hedefi **asset başına 16 MiB fiziksel belleğin altı**dır; uyarılar 32 ve 48 MiB üstünde daha sertleşir. Bu eşikler topluluk testlerinden gelir, resmî bir Cfx tablosundan değil.

## 2. Dokuları optimize et

Dokular (`.ytd`) neredeyse her zaman sorundur: tek bir 4096×4096 doku, iyi yapılmış bir arabanın tamamından daha ağırdır.

1. `.ytd` dosyasını bir doku düzenleyicisinde aç ([Asset araçları](asset-tools.md): CodeWalker veya OpenIV) ve dokuları dışa aktar.
2. Büyük olanları küçült: 4096 → 2048 veya 1024, çoğu yüzey için oyunda fark edilmez. Boyutları 2'nin kuvveti olarak tut (512, 1024, 2048).
3. Sıkıştırılmış DXT biçimlerinde kaydet: saydamlık olmadan DXT1 (BC1), saydamlıkla DXT5 (BC3). Sıkıştırılmamış biçimler (A8R8G8B8) dört ila sekiz kat daha büyüktür.
4. Mipmap'leri üret; aksi halde doku uzaktan titrer ve daha fazla bellek harcar.
5. `.ytd` içine yeniden aktar ve konsolu yeniden kontrol et.

{: .tip }
**İpucu:** Her server'ı değil, kaynak paketi bir kez düzelt: asset satıyor veya paylaşıyorsan, onları zaten 16 MiB altında gönder.

## 3. İndirmeleri makul tut

- Her oyuncu, ilk katıldığında stream ettiğin her şeyi indirir ve her değişiklikten sonra yeniden indirir. Kullanmadığını kaldır.
- Yüzlerce küçük resource yerine birçok küçük dosyayı birkaç resource içinde grupla.
- Belleği az olan oyuncular, araç dokularını sınırlamak için kaliteden ödün vererek `str_maxVehicleTextureRes` değerini (client konsolu, varsayılan `1024`) düşürebilir.

## 4. Legacy ve Enhanced

GTA V Legacy (Gen8) için yapılan asset'ler, GTAV Enhanced (Gen9) için FiveM'e dönüştürülmelidir. Cfx'in **Alchemist** aracı (Windows 11, [Cfx Portal](https://portal.cfx.re/)'dan), bir Legacy asset klasörünü dönüştürür ve eski araçlarla yapılmış Legacy asset'leri temizleyebilir ("refine"). Dönüştürülen dosyaları `stream_enhanced/` içine koy.

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Araba veya prop görünmez ya da yalnızca düşük detaylı | Aşırı büyük asset: dokularını küçült. |
| Sürerken dokular beliriyor ve kayboluyor | Oyuncunun çevresinde çok fazla stream edilen bellek: önce en büyük `.ytd` dosyalarını optimize et. |
| Aynı ad için iki farklı model görünüyor | İki resource aynı ada sahip bir dosyayı stream ediyor: birini yeniden adlandır veya kaldır. |
| Değişiklikler görünmüyor | `refresh`, resource'u yeniden başlat ve yeniden bağlan (client'lar stream edilen dosyaları önbelleğe alır). |
| Asset Legacy'de çalışıyor, Enhanced'da çalışmıyor | Dönüştürülmedi: Alchemist'ten geçir ve `stream_enhanced/` kullan. |

## Sonraki adımlar

- [Asset araçları](asset-tools.md).

<small>Kaynaklar: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Erişim tarihi: 2026-12-13.</small>
