---
title: "Installera en server på Linux"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 2
permalink: "/sv/fivem/tutorials/install-linux.html"
description: "Kör FXServer på en Debian- eller Ubuntu-maskin (VPS eller dedikerad server), låt den gå i bakgrunden och sköt den med txAdmin."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installera en server på Linux

Kör FXServer på en Debian- eller Ubuntu-maskin (VPS eller dedikerad server), låt den gå i bakgrunden och sköt den med txAdmin.

{: .note }
**Obs:** Cfx tillhandahåller Linux-servern som en tjänst i mån av tid: problem åtgärdas oftare på Windows. Många hosts kör ändå Linux utan problem.

## Det här behöver du

- Debian 12 eller Ubuntu 22.04/24.04 (64-bit), med `sudo`.
- En licensnyckel från [Cfx Portal](https://portal.cfx.re/).
- En SSH-anslutning till maskinen.

## 1. Installera beroenden och en användare

Kör aldrig servern som `root`. Skapa en användare för den:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Ladda ner och packa upp artifacts

1. Öppna [sidan med Linux-artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) och kopiera länken till **Latest Recommended** (`fx.tar.xz`).
2. Ladda ner och packa upp i en egen mapp:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Nu har du `run.sh` och en mapp `alpine/`.

{: .note }
**Obs:** På FiveM för GTAV Enhanced heter arkivet `cfx-server-linux_x64`.

## 3. Första starten med txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Utan `+exec` startar servern txAdmin. Konsolen skriver ut en adress på port **40120** och en PIN-kod: öppna `http://YOUR-IP:40120` i en webbläsare och följ samma steg som på Windows (länka ditt Cfx-konto, lösenord, recipe, licensnyckel). Se [Installera en server på Windows](install-windows.md), steg 3.

## 4. Håll den igång

Välj ett av de två sätten.

**screen (snabbt):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (startar med maskinen, startar om vid krasch):** skapa `/etc/systemd/system/fivem.service` som admin-användare:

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

Kör sedan:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tips:** Med systemd förlorar du den interaktiva konsolen; använd txAdmins sida *Live Console* i stället.

## 5. Öppna portarna

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Varning:** Port 40120 (txAdmin) är nåbar som standard. Tillåt den antingen bara från din egen IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) eller använd en SSH-tunnel (`ssh -L 40120:localhost:40120 user@server`).

## Felsökning

| Problem | Åtgärd |
|---|---|
| `tar: xz: Cannot exec` | Installera `xz-utils`. |
| `Permission denied` på `run.sh` | Kör den med `bash run.sh`, eller `chmod +x run.sh`. |
| txAdmin-sidan öppnas inte | Port 40120 är blockerad av ufw eller av hostens brandväggspanel. |
| Servern stannar när du stänger SSH | Starta den i `screen` eller som en systemd-tjänst. |
| Databasanslutningen nekas | MariaDB är inte installerad eller startad: se [Ställ in databasen](database.md). |

## Nästa steg

- [Ställ in databasen](database.md) och [installera ett framework](framework.md).
- [Grundläggande säkerhet](security.md).

<small>Källor: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Hämtad 2026-12-13.</small>
