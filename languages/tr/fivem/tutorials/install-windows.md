---
title: "Windows’ta sunucu kurulumu"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 1
permalink: "/tr/fivem/tutorials/install-windows.html"
description: "Bir Windows PC'de veya Windows server'da, içinde gelen txAdmin web paneliyle bir FiveM server'ı (FXServer) çalıştır. Yaklaşık 15 dakika."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Windows’ta sunucu kurulumu

Bir Windows PC'de veya Windows server'da, içinde gelen txAdmin web paneliyle bir FiveM server'ı (FXServer) çalıştır. Yaklaşık 15 dakika.

## Neye ihtiyacın var

- Windows 10 veya 11 (64 bit) ya da Windows Server.
- Ücretsiz bir Cfx hesabı ve [Cfx Portal](https://portal.cfx.re/)'dan bir **lisans anahtarı** (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) veya `.7z` dosyalarını açan başka bir araç.
- Başkalarına açık bir server için: sabit bir genel IP veya yapılandırabildiğin bir router (port yönlendirme).

{: .warning }
**Dikkat:** Lisans anahtarın bir parola gibi çalışır. Onu asla bir ekran görüntüsünde, bir Discord kanalında veya herkese açık bir Git deposunda paylaşma. Sızarsa Cfx Portal'da yeniden oluştur.

## 1. Server dosyalarını indir (artifact'lar)

1. [Windows artifact sayfasını](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) aç (Cfx *Server Download* sayfasından da bağlantılıdır).
2. **Latest Recommended**'ı seç. *Latest Optional* daha yenidir ama daha az test edilmiştir: onu bir test server'ı için sakla.
3. `server.7z` dosyasını indir.

{: .note }
**Not:** GTAV Enhanced için FiveM server'ında arşivin adı `cfx-server_win_x64`, programın adı `cfx-server.exe`'dir ve önce [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) kurulmalıdır.

## 2. Klasörleri düzenle

Program ile server verilerini ayrı tut; böylece bir güncelleme dosyalarına asla dokunmaz:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. `C:\FXServer\server` klasörünü oluştur.
2. `server.7z` içeriğini içine çıkar. `FXServer.exe` doğrudan `server\` içinde olmalıdır.

{: .tip }
**İpucu:** Boşluk veya aksan içeren yollardan kaçın ve server'ı `Program Files`, OneDrive veya Masaüstü içine koyma: izinler ve dosya senkronizasyonu garip hatalara yol açar.

## 3. txAdmin ile ilk başlatma

1. `FXServer.exe`'ye çift tıkla. Bir konsol açılır ve bir txAdmin adresi (port **40120**) ile 4 haneli bir PIN gösterir.
2. Tarayıcı txAdmin'i açar. PIN'i kontrol et ve **Link Account**'a tıkla, sonra Cfx hesabınla giriş yap ve erişime izin ver.
3. txAdmin yönetici hesabı için bir parola seç.
4. Server'ına bir ad ver.
5. Bir dağıtım seç: boş bir server için **Popular Recipes** → *CFX Default FiveM* veya bir framework recipe'i (ESX Legacy, QBCore, Qbox: bkz. [Framework kur](framework.md)). Framework recipe'leri bir veri tabanı gerektirir: önce [Veri tabanını kur](database.md) adımını yap.
6. Önerilen veri klasörünü koru, **Recipe Deployer**'a git, **Next**'e tıkla.
7. Lisans anahtarını yapıştır ve **Run Recipe**'e tıkla.
8. Oluşturulan `server.cfg`'yi kontrol et, sonra **Save & Run Server**.

Bir dahaki sefere server'ı yeniden `FXServer.exe` ile (veya bazı rehberlerin oluşturduğu `.bat` ile) başlat ve `http://localhost:40120` üzerinden yönet.

## 4. Portları aç

FiveM, **TCP ve UDP** üzerinde **30120**'yi kullanır. Yönetici olarak açılmış bir PowerShell'de:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Evde ayrıca router'ından bu PC'ye 30120 TCP ve UDP'yi yönlendir.

{: .warning }
**Dikkat:** Uzaktan erişime ihtiyacın yoksa 40120 portunu (txAdmin) internete açma; açarsan uzun ve benzersiz bir parola kullan.

## 5. Bağlan

1. FiveM'i başlat, **F8**'e bas ve `connect localhost:30120` yaz (veya başka bir ağdan genel IP'ni).
2. Server herkese açık olduğunda ve lisans anahtarı geçerli olduğunda server listesinde de görünür.

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| "No license key was specified" | `server.cfg`'ye `sv_licenseKey "..."` ekle (txAdmin bunu recipe'den yapar) ve txAdmin olmadan çalıştırdığında server'ın `+exec server.cfg` ile başladığını kontrol et. |
| Resource bulunamadı, "Failed to start resource" | Server, `resources/` klasörünü barındıran klasörden başlamadı: txAdmin'den başlat veya önce server veri klasörüne `cd` yap. |
| Arkadaşların bağlanamıyor, sen bağlanabiliyorsun | 30120 TCP **ve** UDP için güvenlik duvarı kuralları veya router yönlendirmesi eksik. |
| Windows'ta çok yavaş başlangıç | Cfx server sorunları SSS'ine bak (server klasörünü tarayan antivirüs sık görülen bir nedendir: bir istisna ekle). |
| Oyuncular bir "end of support" veya "end of life" uyarısı görüyor | Artifact'ların eski: [server'ı güncelle](update.md). |

## Sonraki adımlar

- [Veri tabanını kur](database.md), sonra [bir framework kur](framework.md).
- Server'ı oyunculara açmadan önce [Temel güvenlik](security.md) sayfasını oku.

<small>Kaynaklar: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Erişim tarihi: 2026-12-13.</small>
