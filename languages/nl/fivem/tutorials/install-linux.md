---
title: "Een server installeren op Linux"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 2
permalink: "/nl/fivem/tutorials/install-linux.html"
description: "Draai FXServer op een Debian- of Ubuntu-machine (VPS of dedicated server), laat hem op de achtergrond draaien en beheer hem met txAdmin."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een server installeren op Linux

Draai FXServer op een Debian- of Ubuntu-machine (VPS of dedicated server), laat hem op de achtergrond draaien en beheer hem met txAdmin.

{: .note }
**Opmerking:** Cfx levert de Linuxserver als gunst: problemen worden op Windows waarschijnlijker verholpen. Veel hosts draaien toch zonder problemen Linux.

## Wat je nodig hebt

- Debian 12 of Ubuntu 22.04/24.04 (64-bit), met `sudo`.
- Een licentiesleutel van het [Cfx Portal](https://portal.cfx.re/).
- Een SSH-verbinding met de machine.

## 1. De afhankelijkheden en een gebruiker installeren

Draai de server nooit als `root`. Maak er een gebruiker voor aan:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. De artifacts downloaden en uitpakken

1. Open de [pagina met Linux-artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) en kopieer de link van **Latest Recommended** (`fx.tar.xz`).
2. Download en pak hem uit in een eigen map:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Je hebt nu `run.sh` en een map `alpine/`.

{: .note }
**Opmerking:** Bij FiveM voor GTAV Enhanced heet het archief `cfx-server-linux_x64`.

## 3. Eerste start met txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Zonder `+exec` start de server txAdmin. De console print een adres op poort **40120** en een pincode: open `http://YOUR-IP:40120` in een browser en volg dezelfde stappen als op Windows (Cfx-account koppelen, wachtwoord, recept, licentiesleutel). Zie [Een server op Windows installeren](install-windows.md), stap 3.

## 4. Hem laten draaien

Kies een van de twee manieren.

**screen (snel):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (start met de machine, herstart bij een crash):** maak als admin-gebruiker `/etc/systemd/system/fivem.service` aan:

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

Daarna:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tip:** Met systemd verlies je de interactieve console; gebruik in plaats daarvan de txAdmin-pagina *Live Console*.

## 5. De poorten openen

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Let op:** Poort 40120 (txAdmin) is standaard bereikbaar. Sta hem alleen toe vanaf je eigen IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) of gebruik een SSH-tunnel (`ssh -L 40120:localhost:40120 user@server`).

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| `tar: xz: Cannot exec` | Installeer `xz-utils`. |
| `Permission denied` op `run.sh` | Draai hem met `bash run.sh`, of met `chmod +x run.sh`. |
| De txAdmin-pagina opent niet | Poort 40120 is geblokkeerd door ufw of door het firewallpaneel van de host. |
| De server stopt als je SSH sluit | Start hem in `screen` of als systemd-service. |
| Databaseverbinding geweigerd | MariaDB is niet geïnstalleerd of niet gestart: zie [De database instellen](database.md). |

## Volgende stappen

- [Stel de database in](database.md) en [installeer een framework](framework.md).
- [Basisbeveiliging](security.md).

<small>Bronnen: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Geraadpleegd op 2026-12-13.</small>
