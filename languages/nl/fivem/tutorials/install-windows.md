---
title: "Een server installeren op Windows"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 1
permalink: "/nl/fivem/tutorials/install-windows.html"
description: "Run a FiveM server (FXServer) on a Windows PC or a Windows server, with the txAdmin web panel that comes inside it. About 15 minutes."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een server installeren op Windows

Run a FiveM server (FXServer) on a Windows PC or a Windows server, with the txAdmin web panel that comes inside it. About 15 minutes.

## What you need

- Windows 10 or 11 (64-bit), or Windows Server.
- A free Cfx account and a **license key** from the [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) or another tool that opens `.7z` files.
- For a server open to others: a fixed public IP or a router you can configure (port forwarding).

{: .warning }
**Let op:** Your license key works like a password. Never post it in a screenshot, a Discord channel or a public Git repository. If it leaks, regenerate it on the Cfx Portal.

## 1. Download the server files (artifacts)

1. Open the [Windows artifacts page](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (also linked from the Cfx *Server Download* page).
2. Pick **Latest Recommended**. *Latest Optional* is newer but less tested: keep it for a test server.
3. Download `server.7z`.

{: .note }
**Opmerking:** For a FiveM for GTAV Enhanced server, the archive is named `cfx-server_win_x64`, the program is `cfx-server.exe`, and the [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) must be installed first.

## 2. Lay out the folders

Keep the program and your server data apart, so an update never touches your files:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Create `C:\FXServer\server`.
2. Extract the content of `server.7z` into it. `FXServer.exe` must be directly inside `server\`.

{: .tip }
**Tip:** Avoid paths with spaces or accents, and do not put the server in `Program Files`, OneDrive or the Desktop: permissions and file sync cause odd errors.

## 3. First start with txAdmin

1. Double-click `FXServer.exe`. A console opens and shows a txAdmin address (port **40120**) and a 4-digit PIN.
2. The browser opens txAdmin. Check the PIN and click **Link Account**, then log in with your Cfx account and allow access.
3. Choose a password for the txAdmin admin account.
4. Give your server a name.
5. Choose a deployment: **Popular Recipes** → *CFX Default FiveM* for an empty server, or a framework recipe (ESX Legacy, QBCore, Qbox: see [Install a framework](framework.md)). Framework recipes need a database: do [Set up the database](database.md) first.
6. Keep the suggested data folder, go to the **Recipe Deployer**, click **Next**.
7. Paste your license key and click **Run Recipe**.
8. Check the generated `server.cfg`, then **Save & Run Server**.

Next time, start the server again with `FXServer.exe` (or the `.bat` some guides create) and manage it from `http://localhost:40120`.

## 4. Open the ports

FiveM uses **30120** in **TCP and UDP**. In an administrator PowerShell:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

At home, also forward 30120 TCP and UDP from your router to this PC.

{: .warning }
**Let op:** Do not open port 40120 (txAdmin) to the internet unless you need remote access; if you do, use a long unique password.

## 5. Connect

1. Start FiveM, press **F8** and type `connect localhost:30120` (or your public IP from another network).
2. The server also appears in the server list once it is public and its license key is valid.

## Troubleshooting

| Problem | Fix |
|---|---|
| "No license key was specified" | Add `sv_licenseKey "..."` to `server.cfg` (txAdmin does it from the recipe), and check the server starts with `+exec server.cfg` when you run it without txAdmin. |
| No resources found, "Failed to start resource" | The server did not start from the folder that holds `resources/`: start it from txAdmin, or `cd` to the server data folder first. |
| Friends cannot connect, you can | Firewall rules or router forwarding are missing for 30120 TCP **and** UDP. |
| Very slow start on Windows | See the Cfx server issues FAQ (antivirus scanning the server folder is a frequent cause: add an exclusion). |
| Players see an "end of support" or "end of life" warning | Your artifacts are outdated: [update the server](update.md). |

## Next steps

- [Set up the database](database.md), then [install a framework](framework.md).
- Read [Basic security](security.md) before you open the server to players.

<small>Technische beschrijvingen zijn in het Engels.</small>

<small>Bronnen: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Geraadpleegd op 2026-12-13.</small>
