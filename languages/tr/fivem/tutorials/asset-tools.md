---
title: "Asset araçları"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 10
permalink: "/tr/fivem/tutorials/asset-tools.html"
description: "Topluluğun GTA V asset'lerini açmak, düzenlemek ve oluşturmak için kullandığı programlar ve her birinin ne işe yaradığı. Daha fazla bağlantı Geliştirici…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset araçları

Topluluğun GTA V asset'lerini açmak, düzenlemek ve oluşturmak için kullandığı programlar ve her birinin ne işe yaradığı. Daha fazla bağlantı [Geliştirici araçları](../tools.md) sayfasında.

| Araç | Ne için kullanılır | Fiyat, lisans |
|---|---|---|
| **CodeWalker** | Oyun dosyalarını keşfet (RPF Explorer), haritayı 3D görüntüle ve düzenle, prop yerleştir, `.ymap`/`.ytyp` düzenle, dokuları görüntüle ve düzenle, XML dışa ve içe aktar | Ücretsiz, açık kaynak (GitHub); release'ler ve nametable'lar Discord'unda |
| **OpenIV** | Oyun arşivlerine göz at ve çıkar, modelleri ve dokuları görüntüle, `.ytd` ve meta dosyalarını düzenle | Ücretsiz indirme, kapalı kaynak; son sürüm 4.1 (Ocak 2022) |
| **Blender + Sollumz** | Modeller (araçlar, prop'lar, MLO'lar, kıyafetler), collision'lar ve LOD'lar oluştur veya değiştir ve GTA biçimlerinde dışa aktar | İkisi de ücretsiz; Blender GPL, Sollumz açık kaynaklı bir Blender eklentisi (GitHub) |
| **Alchemist** (Cfx) | Legacy asset'leri GTAV Enhanced için FiveM'e dönüştür ve eski Legacy asset'leri düzelt ("refine") | Ücretsiz, Windows 11, Cfx Portal'dan |
| **Catalyst** (Cfx) | Legacy ve Enhanced için canlı önizlemeli node grafikleri olarak parçacık efektleri (`.ypt`) oluştur | Cfx'ten |
| **Kıyafet araçları** (grzyClothTool, durty-cloth-tool) | Add-on kıyafet paketlerini ve `.ymt` dosyalarını oluştur | Topluluk araçları; her lisansı oku |

## Bir çalışma alanı kur (Cfx asset kılavuzu, bölüm 1)

1. **CodeWalker:** en son sürümü Discord'undan (`#releases`) indir, çıkar, *CodeWalker RPF Explorer*'ı başlat, GTA V klasörüne yönlendir ve *Options → Start in Edit Mode*'u etkinleştir. Asset adlarının çözülmesi için bağlantısını verdiği güncel `nametables.rpf` dosyasını indir.
2. **Blender:** güncel sürümü [blender.org](https://www.blender.org/download/) adresinden kur.
3. **Sollumz:** `Sollumz.zip` dosyasını [release'lerden](https://github.com/Sollumz/Sollumz/releases) indir, sonra Blender'da *Edit → Preferences → Get Extensions → Install from Disk*. İstenirse isteğe bağlı native kütüphaneyi kabul et: doğrudan binary içe ve dışa aktarmayı etkinleştirir.

{: .warning }
**Dikkat:** Kopyalar üzerinde çalış. FiveM'i oynadığın GTA V kurulumunun RPF arşivlerini asla düzenleme: FiveM değişikliklerini resource'lardan stream eder ve değiştirilmiş bir oyun kurulumu bozulabilir veya işaretlenebilir. İhtiyacın olanı dışa aktar, düzenle ve sonucu bir resource'un `stream/` klasörüne koy.

{: .note }
**Not:** OpenIV ve CodeWalker oyun dosyalarını senin için okur; çıkardığın asset'ler yine Rockstar Games'e aittir. Oyunun dosyalarını değil, kendi yaratımlarını paylaş.

## Hangi iş için hangi araç

| İş | Araç |
|---|---|
| Bir prop'un adını ve konumunu bul | CodeWalker (dünya görünümü, seçim) |
| Aşırı büyük bir dokuyu küçült | CodeWalker veya OpenIV doku düzenleyicisi (bkz. [Stream ve asset sınırları](streaming.md)) |
| Haritada nesne taşı veya ekle | CodeWalker (ymap düzenleme), sonra `.ymap`'i bir resource'a kaydet |
| Bir MLO veya yeni bir model oluştur | Blender + Sollumz, sonra yerleştirmek için CodeWalker |
| Bir kıyafet paketi yap | Modeller için Blender + Sollumz, paket için bir kıyafet aracı |
| Legacy asset'leri Enhanced'da çalıştır | Alchemist |

## Sonraki adımlar

- [Harita ve MLO ekle](maps.md), [Araç ekle](vehicles.md), [Kıyafet ekle](clothing.md).

<small>Kaynaklar: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Erişim tarihi: 2026-12-13.</small>
