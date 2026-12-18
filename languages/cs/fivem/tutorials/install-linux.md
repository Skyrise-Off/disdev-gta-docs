---
title: "Instalace serveru na Linuxu"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 2
permalink: "/cs/fivem/tutorials/install-linux.html"
description: "Spusť FXServer na stroji s Debianem nebo Ubuntu (VPS nebo dedikovaný server), nech ho běžet na pozadí a spravuj ho přes txAdmin."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalace serveru na Linuxu

Spusť FXServer na stroji s Debianem nebo Ubuntu (VPS nebo dedikovaný server), nech ho běžet na pozadí a spravuj ho přes txAdmin.

{: .note }
**Poznámka:** Cfx poskytuje linuxový server jako službu navíc: chyby se častěji opravují na Windows. Mnoho hostingů přesto Linux provozuje bez potíží.

## Co potřebuješ

- Debian 12 nebo Ubuntu 22.04/24.04 (64bit) s `sudo`.
- Licenční klíč z [Cfx Portalu](https://portal.cfx.re/).
- Připojení SSH ke stroji.

## 1. Instalace závislostí a uživatele

Nikdy nespouštěj server jako `root`. Vytvoř pro něj uživatele:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Stažení a rozbalení artifacts

1. Otevři [stránku artifacts pro Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) a zkopíruj odkaz na **Latest Recommended** (`fx.tar.xz`).
2. Stáhni a rozbal do vlastní složky:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Nyní máš `run.sh` a složku `alpine/`.

{: .note }
**Poznámka:** U FiveM for GTAV Enhanced se archiv jmenuje `cfx-server-linux_x64`.

## 3. První start s txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Bez `+exec` server spustí txAdmin. Konzole vypíše adresu na portu **40120** a PIN: otevři `http://YOUR-IP:40120` v prohlížeči a postupuj stejně jako na Windows (propoj účet Cfx, heslo, recept, licenční klíč). Viz [Instalace serveru na Windows](install-windows.md), krok 3.

## 4. Nechat ho běžet

Vyber jeden ze dvou způsobů.

**screen (rychlé):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (startuje se strojem, po pádu se restartuje):** jako správce vytvoř `/etc/systemd/system/fivem.service`:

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

Poté:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Tip:** Se systemd ztratíš interaktivní konzoli; použij místo ní stránku txAdmin *Live Console*.

## 5. Otevření portů

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Pozor:** Port 40120 (txAdmin) je ve výchozím stavu dostupný. Buď ho povol jen z vlastní IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`), nebo použij tunel SSH (`ssh -L 40120:localhost:40120 user@server`).

## Řešení potíží

| Problém | Oprava |
|---|---|
| `tar: xz: Cannot exec` | Nainstaluj `xz-utils`. |
| `Permission denied` u `run.sh` | Spusť ho pomocí `bash run.sh`, nebo `chmod +x run.sh`. |
| Stránka txAdmin se neotevře | Port 40120 je blokován ufw nebo firewallovým panelem hostingu. |
| Server se zastaví, když zavřeš SSH | Spusť ho ve `screen` nebo jako službu systemd. |
| Odmítnuté připojení k databázi | MariaDB není nainstalovaná nebo nespuštěná: viz [Nastavení databáze](database.md). |

## Další kroky

- [Nastav databázi](database.md) a [nainstaluj framework](framework.md).
- [Základní zabezpečení](security.md).

<small>Zdroje: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Navštíveno 2026-12-13.</small>
