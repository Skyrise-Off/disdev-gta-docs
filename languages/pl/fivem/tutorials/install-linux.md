---
title: "Instalacja serwera na Linuksie"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 2
permalink: "/pl/fivem/tutorials/install-linux.html"
description: "Uruchom FXServer na maszynie z Debianem lub Ubuntu (VPS lub serwer dedykowany), utrzymuj go w tle i zarządzaj nim przez txAdmin."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalacja serwera na Linuksie

Uruchom FXServer na maszynie z Debianem lub Ubuntu (VPS lub serwer dedykowany), utrzymuj go w tle i zarządzaj nim przez txAdmin.

{: .note }
**Informacja:** Cfx udostępnia serwer dla Linuksa jako przysługę: problemy częściej naprawia się na Windows. Wielu hostów nadal bez kłopotu używa Linuksa.

## Czego potrzebujesz

- Debian 12 lub Ubuntu 22.04/24.04 (64-bit), z `sudo`.
- Klucz licencyjny z [Cfx Portal](https://portal.cfx.re/).
- Połączenie SSH z maszyną.

## 1. Zainstaluj zależności i użytkownika

Nigdy nie uruchamiaj serwera jako `root`. Utwórz dla niego użytkownika:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Pobierz i wypakuj artifacts

1. Otwórz [stronę artifacts dla Linuksa](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) i skopiuj link do **Latest Recommended** (`fx.tar.xz`).
2. Pobierz i wypakuj do osobnego folderu:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Masz teraz `run.sh` i folder `alpine/`.

{: .note }
**Informacja:** W FiveM for GTAV Enhanced archiwum nazywa się `cfx-server-linux_x64`.

## 3. Pierwsze uruchomienie z txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Bez `+exec` serwer uruchamia txAdmin. Konsola wypisze adres na porcie **40120** i PIN: otwórz `http://YOUR-IP:40120` w przeglądarce i wykonaj te same kroki co na Windows (połącz konto Cfx, hasło, recepta, klucz licencyjny). Zobacz [Instalacja serwera na Windows](install-windows.md), krok 3.

## 4. Utrzymuj go w działaniu

Wybierz jeden z dwóch sposobów.

**screen (szybko):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (startuje z maszyną, restartuje po awarii):** jako użytkownik z uprawnieniami admina utwórz `/etc/systemd/system/fivem.service`:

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

Następnie:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Wskazówka:** Z systemd tracisz interaktywną konsolę; użyj zamiast niej strony txAdmin *Live Console*.

## 5. Otwórz porty

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Uwaga:** Port 40120 (txAdmin) jest domyślnie osiągalny. Zezwól na niego tylko z własnego IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) albo użyj tunelu SSH (`ssh -L 40120:localhost:40120 user@server`).

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| `tar: xz: Cannot exec` | Zainstaluj `xz-utils`. |
| `Permission denied` przy `run.sh` | Uruchom go przez `bash run.sh` albo `chmod +x run.sh`. |
| Strona txAdmin się nie otwiera | Port 40120 zablokowany przez ufw lub panel zapory hosta. |
| Serwer zatrzymuje się po zamknięciu SSH | Uruchom go w `screen` lub jako usługę systemd. |
| Połączenie z bazą odrzucone | MariaDB nie jest zainstalowana lub uruchomiona: zob. [Konfiguracja bazy danych](database.md). |

## Następne kroki

- [Skonfiguruj bazę danych](database.md) i [zainstaluj framework](framework.md).
- [Podstawy bezpieczeństwa](security.md).

<small>Źródła: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Sprawdzono 2026-12-13.</small>
