---
title: "Installer un serveur sous Linux"
parent: "Tutoriels"
grand_parent: "FiveM"
nav_order: 2
permalink: "/fr/fivem/tutorials/install-linux.html"
description: "Faire tourner FXServer sur une machine Debian ou Ubuntu (VPS ou serveur dédié), le garder actif en arrière-plan et le gérer avec txAdmin."
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer un serveur sous Linux

Faire tourner FXServer sur une machine Debian ou Ubuntu (VPS ou serveur dédié), le garder actif en arrière-plan et le gérer avec txAdmin.

{: .note }
**À savoir :** Cfx fournit le serveur Linux par courtoisie : les problèmes ont plus de chances d'être corrigés sous Windows. Beaucoup d'hébergeurs tournent pourtant sous Linux sans souci.

## Ce qu'il vous faut

- Debian 12 ou Ubuntu 22.04/24.04 (64 bits), avec `sudo`.
- Une clé de licence depuis le [Cfx Portal](https://portal.cfx.re/).
- Une connexion SSH à la machine.

## 1. Installer les dépendances et un utilisateur

Ne lancez jamais le serveur en `root`. Créez-lui un utilisateur :

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Télécharger et extraire les artifacts

1. Ouvrez la [page des artifacts Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) et copiez le lien de **Latest Recommended** (`fx.tar.xz`).
2. Téléchargez-le et extrayez-le dans son propre dossier :

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "COLLEZ-ICI-LE-LIEN-DE-L-ARTIFACT"
tar xf fx.tar.xz && rm fx.tar.xz
```

Vous avez maintenant `run.sh` et un dossier `alpine/`.

{: .note }
**À savoir :** Sur FiveM pour GTAV Enhanced, l'archive s'appelle `cfx-server-linux_x64`.

## 3. Premier démarrage avec txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Sans `+exec`, le serveur lance txAdmin. La console affiche une adresse sur le port **40120** et un PIN : ouvrez `http://VOTRE-IP:40120` dans un navigateur et suivez les mêmes étapes que sous Windows (lien du compte Cfx, mot de passe, recette, clé de licence). Voir [Installer un serveur sous Windows](install-windows.md), étape 3.

## 4. Le garder en marche

Choisissez l'une des deux façons.

**screen (rapide) :**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# quitter la console : Ctrl+A puis D     revenir : screen -r fivem
```

**systemd (démarre avec la machine, redémarre en cas de plantage) :** avec un utilisateur administrateur, créez `/etc/systemd/system/fivem.service` :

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

Puis :

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # suivre la sortie de la console
```

{: .tip }
**Astuce :** Avec systemd, vous perdez la console interactive ; utilisez plutôt la page *Live Console* de txAdmin.

## 5. Ouvrir les ports

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # gardez SSH ouvert avant d'activer ufw
sudo ufw enable
```

{: .warning }
**Attention :** Le port 40120 (txAdmin) est joignable par défaut. Autorisez-le seulement depuis votre IP (`sudo ufw allow from VOTRE.IP to any port 40120 proto tcp`) ou passez par un tunnel SSH (`ssh -L 40120:localhost:40120 user@serveur`).

## Dépannage

| Problème | Solution |
|---|---|
| `tar: xz: Cannot exec` | Installez `xz-utils`. |
| `Permission denied` sur `run.sh` | Lancez-le avec `bash run.sh`, ou `chmod +x run.sh`. |
| La page txAdmin ne s'ouvre pas | Port 40120 bloqué par ufw ou par le pare-feu du panneau de l'hébergeur. |
| Le serveur s'arrête quand vous fermez SSH | Lancez-le dans `screen` ou comme service systemd. |
| Connexion à la base refusée | MariaDB pas installé ou pas démarré : voir [Préparer la base de données](database.md). |

## Ensuite

- [Préparer la base de données](database.md) et [installer un framework](framework.md).
- [Sécurité de base](security.md).

<small>Sources: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Consulté le 2026-12-13.</small>
