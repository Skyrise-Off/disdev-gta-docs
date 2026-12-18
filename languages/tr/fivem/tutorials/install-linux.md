---
title: "Linux’ta sunucu kurulumu"
parent: "Eğitimler"
grand_parent: "FiveM"
nav_order: 2
permalink: "/tr/fivem/tutorials/install-linux.html"
description: "Bir Debian veya Ubuntu makinesinde (VPS veya dedicated server) FXServer çalıştır, arka planda çalışır durumda tut ve txAdmin ile yönet."
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Linux’ta sunucu kurulumu

Bir Debian veya Ubuntu makinesinde (VPS veya dedicated server) FXServer çalıştır, arka planda çalışır durumda tut ve txAdmin ile yönet.

{: .note }
**Not:** Cfx, Linux server'ını bir nezaket portu olarak sunar: sorunların Windows'ta düzeltilme olasılığı daha yüksektir. Birçok host yine de Linux'u sorunsuz çalıştırır.

## Neye ihtiyacın var

- `sudo` yetkisi olan Debian 12 veya Ubuntu 22.04/24.04 (64 bit).
- [Cfx Portal](https://portal.cfx.re/)'dan bir lisans anahtarı.
- Makineye bir SSH bağlantısı.

## 1. Bağımlılıkları ve bir kullanıcı kur

Server'ı asla `root` olarak çalıştırma. Onun için bir kullanıcı oluştur:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Artifact'ları indir ve çıkar

1. [Linux artifact sayfasını](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) aç ve **Latest Recommended** bağlantısını kopyala (`fx.tar.xz`).
2. Kendi klasörüne indir ve çıkar:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Artık `run.sh` ve bir `alpine/` klasörün var.

{: .note }
**Not:** GTAV Enhanced için FiveM'de arşivin adı `cfx-server-linux_x64`'tür.

## 3. txAdmin ile ilk başlatma

```bash
cd ~/FXServer/server
bash run.sh
```

`+exec` olmadan server txAdmin'i başlatır. Konsol **40120** portunda bir adres ve bir PIN yazdırır: tarayıcıda `http://YOUR-IP:40120` adresini aç ve Windows'takiyle aynı adımları izle (Cfx hesabını bağla, parola, recipe, lisans anahtarı). Bkz. [Windows'ta server kur](install-windows.md), adım 3.

## 4. Çalışır durumda tut

İki yoldan birini seç.

**screen (hızlı):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (makineyle birlikte başlar, çökünce yeniden başlar):** bir yönetici kullanıcıyla `/etc/systemd/system/fivem.service` dosyasını oluştur:

```ini
[Unit]
Description=FiveM server (txAdmin)
After=network-online.target mariadb.service
Wants=network-online.target

[Service]
Type=simple
User=fivem
WorkingDirectory=/home/fivem/FXServer/server
ExecStart=/bin/bash /home/fivem/FXServer/server/run.sh
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Sonra:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**İpucu:** systemd ile etkileşimli konsolu kaybedersin; bunun yerine txAdmin *Live Console* sayfasını kullan.

## 5. Portları aç

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Dikkat:** 40120 portu (txAdmin) varsayılan olarak erişilebilirdir. Ya yalnızca kendi IP'nden izin ver (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) ya da bir SSH tüneli kullan (`ssh -L 40120:localhost:40120 user@server`).

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| `tar: xz: Cannot exec` | `xz-utils` kur. |
| `run.sh` üzerinde `Permission denied` | `bash run.sh` ile çalıştır veya `chmod +x run.sh`. |
| txAdmin sayfası açılmıyor | 40120 portu ufw veya host'un güvenlik duvarı paneli tarafından engelleniyor. |
| SSH'ı kapatınca server duruyor | Onu `screen` içinde veya bir systemd servisi olarak başlat. |
| Veri tabanı bağlantısı reddedildi | MariaDB kurulu değil veya başlatılmadı: bkz. [Veri tabanını kur](database.md). |

## Sonraki adımlar

- [Veri tabanını kur](database.md) ve [bir framework kur](framework.md).
- [Temel güvenlik](security.md).

<small>Kaynaklar: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Erişim tarihi: 2026-12-13.</small>
