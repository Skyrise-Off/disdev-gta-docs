---
title: "Instalar un servidor en Linux"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 2
permalink: "/es/fivem/tutorials/install-linux.html"
description: "Ejecuta FXServer en una máquina Debian o Ubuntu (VPS o servidor dedicado), mantenlo funcionando en segundo plano y gestiónalo con txAdmin."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar un servidor en Linux

Ejecuta FXServer en una máquina Debian o Ubuntu (VPS o servidor dedicado), mantenlo funcionando en segundo plano y gestiónalo con txAdmin.

{: .note }
**Nota:** Cfx ofrece el servidor de Linux como una adaptación de cortesía: es más probable que los problemas se arreglen en Windows. Aun así, muchos hosts usan Linux sin problemas.

## Qué necesitas

- Debian 12 o Ubuntu 22.04/24.04 (64 bits), con `sudo`.
- Una clave de licencia del [Cfx Portal](https://portal.cfx.re/).
- Una conexión SSH a la máquina.

## 1. Instala las dependencias y un usuario

No ejecutes nunca el servidor como `root`. Crea un usuario para él:

```bash
sudo apt update && sudo apt install -y xz-utils git wget tar screen ca-certificates
sudo adduser --disabled-password --gecos "" fivem
sudo -iu fivem
```

## 2. Descarga y extrae los artifacts

1. Abre la [página de artifacts de Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/) y copia el enlace de **Latest Recommended** (`fx.tar.xz`).
2. Descárgalo y extráelo en su propia carpeta:

```bash
mkdir -p ~/FXServer/server && cd ~/FXServer/server
wget -O fx.tar.xz "PASTE-THE-ARTIFACT-LINK-HERE"
tar xf fx.tar.xz && rm fx.tar.xz
```

Ahora tienes `run.sh` y una carpeta `alpine/`.

{: .note }
**Nota:** En FiveM para GTAV Enhanced, el archivo se llama `cfx-server-linux_x64`.

## 3. Primer arranque con txAdmin

```bash
cd ~/FXServer/server
bash run.sh
```

Sin `+exec`, el servidor arranca txAdmin. La consola imprime una dirección en el puerto **40120** y un PIN: abre `http://YOUR-IP:40120` en un navegador y sigue los mismos pasos que en Windows (vincular tu cuenta de Cfx, contraseña, receta, clave de licencia). Consulta [Instalar un servidor en Windows](install-windows.md), paso 3.

## 4. Mantenlo en marcha

Elige una de las dos formas.

**screen (rápido):**

```bash
screen -S fivem bash ~/FXServer/server/run.sh
# leave the console: Ctrl+A then D     come back: screen -r fivem
```

**systemd (arranca con la máquina, se reinicia tras un crash):** como usuario administrador, crea `/etc/systemd/system/fivem.service`:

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

Después:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now fivem
sudo journalctl -u fivem -f      # follow the console output
```

{: .tip }
**Consejo:** Con systemd pierdes la consola interactiva; usa en su lugar la página *Live Console* de txAdmin.

## 5. Abre los puertos

```bash
sudo ufw allow 30120/tcp
sudo ufw allow 30120/udp
sudo ufw allow 22/tcp        # keep SSH open before enabling ufw
sudo ufw enable
```

{: .warning }
**Atención:** El puerto 40120 (txAdmin) es accesible por defecto. Permítelo solo desde tu propia IP (`sudo ufw allow from YOUR.IP to any port 40120 proto tcp`) o usa un túnel SSH (`ssh -L 40120:localhost:40120 user@server`).

## Resolución de problemas

| Problema | Solución |
|---|---|
| `tar: xz: Cannot exec` | Instala `xz-utils`. |
| `Permission denied` en `run.sh` | Ejecútalo con `bash run.sh`, o con `chmod +x run.sh`. |
| La página de txAdmin no se abre | El puerto 40120 está bloqueado por ufw o por el panel de firewall del host. |
| El servidor se detiene al cerrar SSH | Arráncalo en `screen` o como servicio de systemd. |
| Conexión a la base de datos rechazada | MariaDB no está instalada o no está arrancada: ver [Configurar la base de datos](database.md). |

## Siguientes pasos

- [Configurar la base de datos](database.md) e [instalar un framework](framework.md).
- [Seguridad básica](security.md).

<small>Fuentes: [Cfx: vanilla server (Linux)](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/#linux), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Linux artifacts](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/), [ESX: installation (Linux)](https://documentation.esx-framework.org/legacy/installation), [systemd.service manual](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). Consultado el 2026-12-13.</small>
