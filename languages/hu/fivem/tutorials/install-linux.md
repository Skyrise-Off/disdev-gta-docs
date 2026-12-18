---
title: "Szerver telepítése Linuxra"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 2
permalink: "/hu/fivem/tutorials/install-linux.html"
description: "Futtass FXServert Debian vagy Ubuntu gépen (VPS vagy dedikált szerver), tartsd a háttérben futva, és kezeld txAdminnal."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Szerver telepítése Linuxra

Futtass FXServert Debian vagy Ubuntu gépen (VPS vagy dedikált szerver), tartsd a háttérben futva, és kezeld txAdminnal.

{: .note }
**Megjegyzés:** A Cfx a Linux szervert szívességi portként nyújtja: a problémák nagyobb valószínűséggel Windowson kapnak javítást. Sok tárhelyszolgáltató mégis gond nélkül Linuxot futtat.

## Amire szükséged van

- Debian 12 vagy Ubuntu 22.04/24.04 (64 bites), `sudo`-val.
- Egy licenckulcs a [Cfx Portalról](https://portal.cfx.re/).
- SSH-kapcsolat a géphez.

## 1. A függőségek és egy felhasználó telepítése

Soha ne futtasd a szervert `root`-ként. Hozz létre neki egy felhasználót:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Az artifactok letöltése és kicsomagolása

1. Nyisd meg a [Linux artifacts oldalt](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), és másold ki a **Latest Recommended** linkjét (`fx.tar.xz`).
2. Töltsd le, és csomagold ki egy saját mappába:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Most van egy `run.sh` fájlod és egy `alpine/` mappád.

{: .note }
**Megjegyzés:** A FiveM for GTAV Enhanced esetén az archívum neve `cfx-server-linux_x64`.

## 3. Első indítás txAdminnal

```bash
cd ~/FXServer/server
bash run.sh
```

`+exec` nélkül a szerver a txAdmint indítja. A konzol kiír egy címet a **40120**-as porton és egy PIN-t: nyisd meg a `http://YOUR-IP:40120` címet egy böngészőben, és kövesd ugyanazokat a lépéseket, mint Windowson (Cfx-fiók összekötése, jelszó, recept, licenckulcs). Lásd: [Szerver telepítése Windowson](install-windows.md), 3. lépés.

## 4. Futásban tartás

Válaszd a két mód egyikét.

**screen (gyors):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (a géppel indul, összeomláskor újraindul):** admin felhasználóként hozd létre az `/etc/systemd/system/fivem.service` fájlt:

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

Majd:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tipp:** Systemd-vel elveszíted az interaktív konzolt; használd helyette a txAdmin *Live Console* oldalát.

## 5. A portok megnyitása

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Figyelem:** A 40120-as port (txAdmin) alapból elérhető. Vagy engedélyezd csak a saját IP-dről (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`), vagy használj SSH-alagutat (`ssh -L 40120:localhost:40120 user@server`).

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| `tar: xz: Cannot exec` | Telepítsd az `xz-utils` csomagot. |
| `Permission denied` a `run.sh`-nál | Futtasd `bash run.sh`-val, vagy `chmod +x run.sh`. |
| A txAdmin oldal nem nyílik meg | A 40120-as portot az ufw vagy a tárhely tűzfalpanelje blokkolja. |
| A szerver leáll, amikor bezárod az SSH-t | Indítsd `screen`-ben vagy systemd szolgáltatásként. |
| Az adatbázis-kapcsolat elutasítva | A MariaDB nincs telepítve vagy nem fut: lásd [Adatbázis beállítása](database.md). |

## Következő lépések

- [Állítsd be az adatbázist](database.md) és [telepíts egy frameworköt](framework.md).
- [Alapvető biztonság](security.md).

<small>Források: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Megtekintve: 2026-12-13.</small>
