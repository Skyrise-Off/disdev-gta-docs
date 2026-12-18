---
title: "Server unter Linux installieren"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 2
permalink: "/de/fivem/tutorials/install-linux.html"
description: "Betreibe FXServer auf einem Debian- oder Ubuntu-Rechner (VPS oder dedizierter Server), lasse ihn im Hintergrund laufen und verwalte ihn mit txAdmin."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Server unter Linux installieren

Betreibe FXServer auf einem Debian- oder Ubuntu-Rechner (VPS oder dedizierter Server), lasse ihn im Hintergrund laufen und verwalte ihn mit txAdmin.

{: .note }
**Hinweis:** Cfx stellt den Linux-Server als Entgegenkommen bereit (Port): Probleme werden unter Windows eher behoben. Viele Hoster betreiben trotzdem problemlos Linux.

## Was du brauchst

- Debian 12 oder Ubuntu 22.04/24.04 (64 Bit), mit `sudo`.
- Einen Lizenzschlüssel vom [Cfx Portal](https://portal.cfx.re/).
- Eine SSH-Verbindung zum Rechner.

## 1. Abhängigkeiten und einen Benutzer installieren

Betreibe den Server nie als `root`. Lege dafür einen Benutzer an:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Die Artifacts herunterladen und entpacken

1. Öffne die [Seite mit den Linux-Artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) und kopiere den Link von **Latest Recommended** (`fx.tar.xz`).
2. Lade es herunter und entpacke es in einen eigenen Ordner:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Jetzt hast du `run.sh` und einen Ordner `alpine/`.

{: .note }
**Hinweis:** Bei FiveM for GTAV Enhanced heißt das Archiv `cfx-server-linux_x64`.

## 3. Erster Start mit txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Ohne `+exec` startet der Server txAdmin. Die Konsole gibt eine Adresse auf Port **40120** und eine PIN aus: Öffne `http://DEINE-IP:40120` im Browser und folge denselben Schritten wie unter Windows (Cfx-Konto verknüpfen, Passwort, Recipe, Lizenzschlüssel). Siehe [Einen Server unter Windows installieren](install-windows.md), Schritt 3.

## 4. Den Server dauerhaft laufen lassen

Wähle einen der beiden Wege.

**screen (schnell):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (startet mit dem Rechner, startet bei Absturz neu):** Lege als Admin-Benutzer `/etc/systemd/system/fivem.service` an:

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

Dann:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tipp:** Mit systemd verlierst du die interaktive Konsole; nutze stattdessen die txAdmin-Seite *Live Console*.

## 5. Die Ports öffnen

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Achtung:** Port 40120 (txAdmin) ist standardmäßig erreichbar. Erlaube ihn entweder nur von deiner eigenen IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) oder nutze einen SSH-Tunnel (`ssh -L 40120:localhost:40120 user@server`).

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| `tar: xz: Cannot exec` | Installiere `xz-utils`. |
| `Permission denied` bei `run.sh` | Führe es mit `bash run.sh` aus oder mit `chmod +x run.sh`. |
| Die txAdmin-Seite öffnet sich nicht | Port 40120 ist von ufw oder vom Firewall-Panel des Hosters blockiert. |
| Der Server stoppt, wenn du SSH schließt | Starte ihn in `screen` oder als systemd-Dienst. |
| Datenbankverbindung abgelehnt | MariaDB ist nicht installiert oder nicht gestartet: siehe [Die Datenbank einrichten](database.md). |

## Nächste Schritte

- [Die Datenbank einrichten](database.md) und [ein Framework installieren](framework.md).
- [Grundlegende Sicherheit](security.md).

<small>Quellen: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Abgerufen am 2026-12-13.</small>
