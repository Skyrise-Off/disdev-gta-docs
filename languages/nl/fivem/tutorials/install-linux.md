---
title: "Een server installeren op Linux"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 2
permalink: "/nl/fivem/tutorials/install-linux.html"
description: "Run FXServer on a Debian or Ubuntu machine (VPS or dedicated server), keep it running in the background, and manage it with txAdmin."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een server installeren op Linux

Run FXServer on a Debian or Ubuntu machine (VPS or dedicated server), keep it running in the background, and manage it with txAdmin.

{: .note }
**Opmerking:** Cfx provides the Linux server as a courtesy port: problems are more likely to be fixed on Windows. Many hosts still run Linux without trouble.

## What you need

- Debian 12 or Ubuntu 22.04/24.04 (64-bit), with `sudo`.
- A license key from the [Cfx Portal](https://portal.cfx.re/).
- An SSH connection to the machine.

## 1. Install the dependencies and a user

Never run the server as `root`. Create a user for it:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Download and extract the artifacts

1. Open the [Linux artifacts page](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) and copy the link of **Latest Recommended** (`fx.tar.xz`).
2. Download and extract it into its own folder:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

You now have `run.sh` and an `alpine/` folder.

{: .note }
**Opmerking:** On FiveM for GTAV Enhanced, the archive is named `cfx-server-linux_x64`.

## 3. First start with txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Without `+exec`, the server starts txAdmin. The console prints an address on port **40120** and a PIN: open `http://YOUR-IP:40120` in a browser and follow the same steps as on Windows (link your Cfx account, password, recipe, license key). See [Install a server on Windows](install-windows.md), step 3.

## 4. Keep it running

Pick one of the two ways.

**screen (quick):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (starts with the machine, restarts on crash):** as an admin user, create `/etc/systemd/system/fivem.service`:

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

Then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tip:** With systemd you lose the interactive console; use the txAdmin *Live Console* page instead.

## 5. Open the ports

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Let op:** Port 40120 (txAdmin) is reachable by default. Either allow it only from your own IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) or use an SSH tunnel (`ssh -L 40120:localhost:40120 user@server`).

## Troubleshooting

| Problem | Fix |
|---|---|
| `tar: xz: Cannot exec` | Install `xz-utils`. |
| `Permission denied` on `run.sh` | Run it with `bash run.sh`, or `chmod +x run.sh`. |
| txAdmin page does not open | Port 40120 blocked by ufw or by the host's firewall panel. |
| Server stops when you close SSH | Start it in `screen` or as a systemd service. |
| Database connection refused | MariaDB not installed or not started: see [Set up the database](database.md). |

## Next steps

- [Set up the database](database.md) and [install a framework](framework.md).
- [Basic security](security.md).

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Geraadpleegd op 2026-12-13.</small>
