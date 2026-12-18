---
title: "Installer en server på Linux"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 2
permalink: "/da/fivem/tutorials/install-linux.html"
description: "Kør FXServer på en Debian- eller Ubuntu-maskine (VPS eller dedikeret server), hold den kørende i baggrunden, og administrér den med txAdmin."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer en server på Linux

Kør FXServer på en Debian- eller Ubuntu-maskine (VPS eller dedikeret server), hold den kørende i baggrunden, og administrér den med txAdmin.

{: .note }
**Bemærk:** Cfx leverer Linux-serveren som en imødekommenhed: problemer bliver mere sandsynligt rettet på Windows. Mange hosts kører stadig Linux uden problemer.

## Hvad du skal bruge

- Debian 12 eller Ubuntu 22.04/24.04 (64-bit) med `sudo`.
- En licensnøgle fra [Cfx Portal](https://portal.cfx.re/).
- En SSH-forbindelse til maskinen.

## 1. Installér afhængigheder og en bruger

Kør aldrig serveren som `root`. Opret en bruger til den:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Download og udpak artifacts

1. Åbn [siden med Linux-artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), og kopiér linket til **Latest Recommended** (`fx.tar.xz`).
2. Download og udpak det i en mappe for sig:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Nu har du `run.sh` og en mappe `alpine/`.

{: .note }
**Bemærk:** På FiveM for GTAV Enhanced hedder arkivet `cfx-server-linux_x64`.

## 3. Første start med txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Uden `+exec` starter serveren txAdmin. Konsollen udskriver en adresse på port **40120** og en PIN-kode: åbn `http://YOUR-IP:40120` i en browser, og følg de samme trin som på Windows (link din Cfx-konto, adgangskode, opskrift, licensnøgle). Se [Installér en server på Windows](install-windows.md), trin 3.

## 4. Hold den kørende

Vælg en af de to måder.

**screen (hurtigt):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (starter med maskinen, genstarter ved nedbrud):** som en administratorbruger skal du oprette `/etc/systemd/system/fivem.service`:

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

Derefter:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tip:** Med systemd mister du den interaktive konsol; brug i stedet txAdmins side *Live Console*.

## 5. Åbn portene

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Advarsel:** Port 40120 (txAdmin) er som standard tilgængelig. Tillad den enten kun fra din egen IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`), eller brug en SSH-tunnel (`ssh -L 40120:localhost:40120 user@server`).

## Fejlfinding

| Problem | Løsning |
|---|---|
| `tar: xz: Cannot exec` | Installér `xz-utils`. |
| `Permission denied` på `run.sh` | Kør den med `bash run.sh`, eller `chmod +x run.sh`. |
| txAdmin-siden åbner ikke | Port 40120 er blokeret af ufw eller af hostens firewallpanel. |
| Serveren stopper, når du lukker SSH | Start den i `screen` eller som en systemd-tjeneste. |
| Databaseforbindelse afvist | MariaDB er ikke installeret eller ikke startet: se [Opsæt databasen](database.md). |

## Næste skridt

- [Opsæt databasen](database.md), og [installér et framework](framework.md).
- [Grundlæggende sikkerhed](security.md).

<small>Kilder: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Set den 2026-12-13.</small>
