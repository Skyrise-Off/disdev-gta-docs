---
title: "Sunucuyu güncelleme"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 11
permalink: "/tr/fivem/tutorials/update.html"
description: "Bir server'ı güncel tutmak üç şey demektir: server programı (içinde txAdmin olan artifact'lar), resource'ların ve oyuncuların yüklediği oyun build'i."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Sunucuyu güncelleme

Bir server'ı güncel tutmak üç şey demektir: server programı (içinde txAdmin olan artifact'lar), resource'ların ve oyuncuların yüklediği oyun build'i.

## Neden önemli

- Cfx, bir **recommended** artifact'ı bir sonrakinden altı hafta sonrasına kadar, bir **latest** olanı bir sonrakinden iki hafta sonrasına kadar destekler.
- Güncel olmayan server'lar oyunculara bir destek sonu (gri) veya ömür sonu (kırmızı) uyarısı gösterir. Üç aydan eski desteklenmeyen artifact'lar artık server tarayıcısından katılınamaz.

## 1. Artifact'ları (ve txAdmin'i) güncelle

txAdmin, FXServer'ın içinde gelir: artifact'ları güncellemek txAdmin'i de günceller.

1. Bir yeniden başlatma duyur ve server'ı durdur (txAdmin → *Stop*).
2. Artifact klasörünü (`server/`), `txData/` klasörünü ve veri tabanını **yedekle**.
3. Yeni **Latest Recommended** build'i indir ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) veya [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. `server/` klasörünün **içeriğini** sil ve yeni build'i içine çıkar. Linux'ta: o klasörde `rm -rf alpine run.sh`, sonra `tar xf fx.tar.xz`.
5. Server'ı eskisi gibi başlat ve konsolu ve txAdmin'in gösterdiği sürümü kontrol et.

{: .warning }
**Dikkat:** Yalnızca artifact klasörünü değiştir. Resource'ların, `server.cfg` ve txAdmin verileri `txData/` içinde (veya server-data klasöründe) durur ve silinmemelidir.

{: .tip }
**İpucu:** Yeni bir artifact'ı, özellikle bir *Latest Optional* olanı, önce bir test kopyasında dene. Bir şey bozulursa `server/` yedeğini geri koy: geri dönmek yalnızca klasör değiştirmektir.

## 2. Resource'larını güncelle

1. Güncellemeden önce her resource'un changelog'unu veya sürüm notlarını oku: **kırıcı değişiklikleri**, yeni bağımlılıkları ve SQL migration'larını ara.
2. Mümkün olduğunda kendi değişikliklerini özgün dosyaların dışında tut (config dosyaları, `editable` dosyalar); böylece bir güncelleme onların üzerine yazmaz.
3. Klasörü yeni release ile değiştir, config'ini koru, varsa SQL migration'ını çalıştır.
4. Önce çekirdeği sırayla güncelle: oxmysql → ox_lib → framework → ox_inventory/ox_target → gerisi.
5. Server'ı yeniden başlat ve konsolu oku.

{: .note }
**Not:** Git ile kurulan resource'lar, klasörlerinde `git pull` ile güncellenebilir; önce yerel düzenlemelerinle çakışma olup olmadığını kontrol et.

## 3. Oyun build'ini seç

Oyun build'i, server'ında hangi DLC içeriğinin (araçlar, kıyafetler, interior'lar) var olduğuna karar verir. Yalnızca başlangıçta okunur:

```cfg
sv_enforceGameBuild 3889
```

1. Resource'larının istediğin build'i desteklediğini kontrol et (haritalar ve kıyafet paketleri genellikle bir asgari build belirtir).
2. Satırı değiştir, tüm server'ı yeniden başlat, bir kez bağlan: oyuncular build'i otomatik değiştirir.
3. Bir build değişikliğinden sonra add-on kıyafetleri ve kıyafet indekslerini saklayan her şeyi kontrol et.

Tüm build'ler, takma adlar ve her birinin eklediği şeyler: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| Server bir güncellemeden sonra başlamıyor | Önceki `server/` klasörünü geri yükle, sonra başarısız olan resource'u güncelle (çoğunlukla kaldırılmış bir özelliği kullanan eski bir resource). |
| txAdmin yeniden kurulum istiyor | `txData/` klasörünü sildin veya konumunu değiştirdin: geri yükle veya aynı `txDataPath` ile başlat. |
| Bir resource güncellemesinden sonra SQL hataları | Bir migration çalıştırılmadı: resource'un SQL güncellemesini uygula. |
| Yeni DLC araçları spawn olmuyor | Oyun build'i çok düşük: `sv_enforceGameBuild` değerini yükselt. |
| Oyuncular bir ömür sonu uyarısı görüyor | Artifact'lar çok eski: güncelle (adım 1). |

<small>Kaynaklar: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Erişim tarihi: 2026-12-13.</small>
