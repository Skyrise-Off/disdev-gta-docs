---
title: "Instalarea unui server pe Linux"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 2
permalink: "/ro/fivem/tutorials/install-linux.html"
description: "Rulează FXServer pe o mașină Debian sau Ubuntu (VPS sau server dedicat), ține-l pornit în fundal și administrează-l cu txAdmin."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalarea unui server pe Linux

Rulează FXServer pe o mașină Debian sau Ubuntu (VPS sau server dedicat), ține-l pornit în fundal și administrează-l cu txAdmin.

{: .note }
**Notă:** Cfx oferă serverul Linux ca un port de curtoazie: problemele au mai multe șanse să fie rezolvate pe Windows. Multe hostinguri rulează totuși Linux fără probleme.

## Ce îți trebuie

- Debian 12 sau Ubuntu 22.04/24.04 (64 de biți), cu `sudo`.
- O cheie de licență de pe [Cfx Portal](https://portal.cfx.re/).
- O conexiune SSH la mașină.

## 1. Instalează dependențele și un utilizator

Nu rula niciodată serverul ca `root`. Creează un utilizator pentru el:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Descarcă și extrage artifacts

1. Deschide [pagina de artifacts pentru Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) și copiază linkul pentru **Latest Recommended** (`fx.tar.xz`).
2. Descarcă și extrage într-un folder propriu:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Acum ai `run.sh` și un folder `alpine/`.

{: .note }
**Notă:** Pe FiveM for GTAV Enhanced, arhiva se numește `cfx-server-linux_x64`.

## 3. Prima pornire cu txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Fără `+exec`, serverul pornește txAdmin. Consola afișează o adresă pe portul **40120** și un PIN: deschide `http://YOUR-IP:40120` într-un browser și urmează aceiași pași ca pe Windows (leagă contul Cfx, parolă, rețetă, cheie de licență). Vezi [Instalează un server pe Windows](install-windows.md), pasul 3.

## 4. Ține-l pornit

Alege una dintre cele două variante.

**screen (rapid):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (pornește odată cu mașina, repornește după o cădere):** ca utilizator admin, creează `/etc/systemd/system/fivem.service`:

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

Apoi:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Sfat:** Cu systemd pierzi consola interactivă; folosește în schimb pagina txAdmin *Live Console*.

## 5. Deschide porturile

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Atenție:** Portul 40120 (txAdmin) este accesibil implicit. Fie îl permiți doar de la IP-ul tău (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`), fie folosești un tunel SSH (`ssh -L 40120:localhost:40120 user@server`).

## Depanare

| Problemă | Remediu |
|---|---|
| `tar: xz: Cannot exec` | Instalează `xz-utils`. |
| `Permission denied` la `run.sh` | Rulează-l cu `bash run.sh` sau `chmod +x run.sh`. |
| Pagina txAdmin nu se deschide | Portul 40120 este blocat de ufw sau de panoul de firewall al hostului. |
| Serverul se oprește când închizi SSH | Pornește-l în `screen` sau ca serviciu systemd. |
| Conexiune la baza de date refuzată | MariaDB nu este instalat sau nu este pornit: vezi [Configurează baza de date](database.md). |

## Pașii următori

- [Configurează baza de date](database.md) și [instalează un framework](framework.md).
- [Securitate de bază](security.md).

<small>Surse: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Consultat la 2026-12-13.</small>
