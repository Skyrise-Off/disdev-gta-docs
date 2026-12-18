---
title: "Installare un server su Linux"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 2
permalink: "/it/fivem/tutorials/install-linux.html"
description: "Avvia FXServer su una macchina Debian o Ubuntu (VPS o server dedicato), mantienilo in esecuzione in background e gestiscilo con txAdmin."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installare un server su Linux

Avvia FXServer su una macchina Debian o Ubuntu (VPS o server dedicato), mantienilo in esecuzione in background e gestiscilo con txAdmin.

{: .note }
**Nota:** Cfx fornisce il server Linux come porting di cortesia: i problemi hanno più probabilità di essere risolti su Windows. Molti host usano comunque Linux senza problemi.

## Cosa ti serve

- Debian 12 o Ubuntu 22.04/24.04 (64 bit), con `sudo`.
- Una chiave di licenza dal [Cfx Portal](https://portal.cfx.re/).
- Una connessione SSH alla macchina.

## 1. Installa le dipendenze e un utente

Non eseguire mai il server come `root`. Crea un utente apposta:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Scarica ed estrai gli artifact

1. Apri la [pagina degli artifact per Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) e copia il link di **Latest Recommended** (`fx.tar.xz`).
2. Scaricalo ed estrailo nella sua cartella:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Ora hai `run.sh` e una cartella `alpine/`.

{: .note }
**Nota:** Su FiveM for GTAV Enhanced, l'archivio si chiama `cfx-server-linux_x64`.

## 3. Primo avvio con txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Senza `+exec`, il server avvia txAdmin. La console stampa un indirizzo sulla porta **40120** e un PIN: apri `http://YOUR-IP:40120` in un browser e segui gli stessi passaggi di Windows (collega il tuo account Cfx, password, recipe, chiave di licenza). Vedi [Installare un server su Windows](install-windows.md), passaggio 3.

## 4. Tienilo in esecuzione

Scegli uno dei due modi.

**screen (rapido):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (parte con la macchina, riparte dopo un crash):** da utente amministratore, crea `/etc/systemd/system/fivem.service`:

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

Poi:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Consiglio:** Con systemd perdi la console interattiva; usa invece la pagina *Live Console* di txAdmin.

## 5. Apri le porte

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Attenzione:** La porta 40120 (txAdmin) è raggiungibile di default. Consentila solo dal tuo IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) oppure usa un tunnel SSH (`ssh -L 40120:localhost:40120 user@server`).

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| `tar: xz: Cannot exec` | Installa `xz-utils`. |
| `Permission denied` su `run.sh` | Eseguilo con `bash run.sh`, oppure `chmod +x run.sh`. |
| La pagina di txAdmin non si apre | Porta 40120 bloccata da ufw o dal pannello firewall dell'host. |
| Il server si ferma quando chiudi SSH | Avvialo in `screen` o come servizio systemd. |
| Connessione al database rifiutata | MariaDB non installato o non avviato: vedi [Configurare il database](database.md). |

## Prossimi passi

- [Configura il database](database.md) e [installa un framework](framework.md).
- [Sicurezza di base](security.md).

<small>Fonti: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Consultato il 2026-12-13.</small>
