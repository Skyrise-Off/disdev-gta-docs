---
title: "Instalar un servidor en Windows"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 1
permalink: "/es/fivem/tutorials/install-windows.html"
description: "Ejecuta un servidor de FiveM (FXServer) en un PC o servidor Windows, con el panel web txAdmin que viene incluido. Unos 15 minutos."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalar un servidor en Windows

Ejecuta un servidor de FiveM (FXServer) en un PC o servidor Windows, con el panel web txAdmin que viene incluido. Unos 15 minutos.

## Qué necesitas

- Windows 10 u 11 (64 bits), o Windows Server.
- Una cuenta de Cfx gratuita y una **clave de licencia** del [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) u otra herramienta que abra archivos `.7z`.
- Para un servidor abierto a otras personas: una IP pública fija o un router que puedas configurar (redirección de puertos).

{: .warning }
**Atención:** Tu clave de licencia funciona como una contraseña. No la publiques nunca en una captura de pantalla, un canal de Discord ni un repositorio Git público. Si se filtra, regénerala en el Cfx Portal.

## 1. Descarga los archivos del servidor (artifacts)

1. Abre la [página de artifacts de Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (también enlazada desde la página *Server Download* de Cfx).
2. Elige **Latest Recommended**. *Latest Optional* es más reciente pero está menos probada: resérvala para un servidor de pruebas.
3. Descarga `server.7z`.

{: .note }
**Nota:** Para un servidor de FiveM para GTAV Enhanced, el archivo se llama `cfx-server_win_x64`, el programa es `cfx-server.exe` y antes hay que instalar el [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

## 2. Organiza las carpetas

Mantén el programa y los datos de tu servidor separados, para que una actualización nunca toque tus archivos:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Crea `C:\FXServer\server`.
2. Extrae dentro el contenido de `server.7z`. `FXServer.exe` debe quedar directamente dentro de `server\`.

{: .tip }
**Consejo:** Evita las rutas con espacios o acentos, y no pongas el servidor en `Program Files`, OneDrive ni el Escritorio: los permisos y la sincronización de archivos causan errores raros.

## 3. Primer arranque con txAdmin

1. Haz doble clic en `FXServer.exe`. Se abre una consola que muestra una dirección de txAdmin (puerto **40120**) y un PIN de 4 dígitos.
2. El navegador abre txAdmin. Comprueba el PIN y haz clic en **Link Account**, luego inicia sesión con tu cuenta de Cfx y permite el acceso.
3. Elige una contraseña para la cuenta de administrador de txAdmin.
4. Ponle un nombre a tu servidor.
5. Elige un despliegue: **Popular Recipes** → *CFX Default FiveM* para un servidor vacío, o una receta de framework (ESX Legacy, QBCore, Qbox: ver [Instalar un framework](framework.md)). Las recetas de framework necesitan una base de datos: haz antes [Configurar la base de datos](database.md).
6. Mantén la carpeta de datos sugerida, ve al **Recipe Deployer** y haz clic en **Next**.
7. Pega tu clave de licencia y haz clic en **Run Recipe**.
8. Comprueba el `server.cfg` generado y luego **Save & Run Server**.

La próxima vez, arranca el servidor de nuevo con `FXServer.exe` (o el `.bat` que crean algunas guías) y gestiónalo desde `http://localhost:40120`.

## 4. Abre los puertos

FiveM usa el **30120** en **TCP y UDP**. En un PowerShell de administrador:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

En casa, redirige también el 30120 TCP y UDP desde tu router a este PC.

{: .warning }
**Atención:** No abras el puerto 40120 (txAdmin) a internet salvo que necesites acceso remoto; si lo haces, usa una contraseña larga y única.

## 5. Conéctate

1. Arranca FiveM, pulsa **F8** y escribe `connect localhost:30120` (o tu IP pública desde otra red).
2. El servidor también aparece en la lista de servidores una vez que es público y su clave de licencia es válida.

## Resolución de problemas

| Problema | Solución |
|---|---|
| "No license key was specified" | Añade `sv_licenseKey "..."` a `server.cfg` (txAdmin lo hace desde la receta) y comprueba que el servidor arranca con `+exec server.cfg` cuando lo ejecutas sin txAdmin. |
| No se encuentran recursos, "Failed to start resource" | El servidor no arrancó desde la carpeta que contiene `resources/`: arráncalo desde txAdmin, o haz antes `cd` a la carpeta de datos del servidor. |
| Tus amigos no pueden conectarse, tú sí | Faltan reglas de firewall o redirección del router para el 30120 TCP **y** UDP. |
| Arranque muy lento en Windows | Consulta la FAQ de problemas del servidor de Cfx (una causa frecuente es el antivirus analizando la carpeta del servidor: añade una exclusión). |
| Los jugadores ven un aviso de "end of support" o "end of life" | Tus artifacts están desactualizados: [actualiza el servidor](update.md). |

## Siguientes pasos

- [Configurar la base de datos](database.md) y después [instalar un framework](framework.md).
- Lee [Seguridad básica](security.md) antes de abrir el servidor a los jugadores.

<small>Fuentes: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Consultado el 2026-12-13.</small>
