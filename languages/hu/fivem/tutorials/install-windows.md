---
title: "Szerver telepítése Windowsra"
parent: "Útmutatók"
grand_parent: "FiveM"
nav_order: 1
permalink: "/hu/fivem/tutorials/install-windows.html"
description: "Futtass egy FiveM szervert (FXServer) Windows PC-n vagy Windows szerveren, a beépített txAdmin webpanellel. Körülbelül 15 perc."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Szerver telepítése Windowsra

Futtass egy FiveM szervert (FXServer) Windows PC-n vagy Windows szerveren, a beépített txAdmin webpanellel. Körülbelül 15 perc.

## Amire szükséged van

- Windows 10 vagy 11 (64 bites), vagy Windows Server.
- Egy ingyenes Cfx-fiók és egy **licenckulcs** a [Cfx Portalról](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) vagy más, `.7z` fájlokat megnyitó eszköz.
- Másoknak nyitott szerverhez: fix publikus IP vagy egy beállítható router (port forwarding).

{: .warning }
**Figyelem:** A licenckulcsod jelszóként működik. Soha ne tedd ki képernyőképen, Discord-csatornán vagy nyilvános Git-tárolóban. Ha kiszivárog, generálj újat a Cfx Portalon.

## 1. A szerverfájlok (artifactok) letöltése

1. Nyisd meg a [Windows artifacts oldalt](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (a Cfx *Server Download* oldaláról is elérhető).
2. Válaszd a **Latest Recommended** verziót. A *Latest Optional* újabb, de kevésbé tesztelt: tartogasd tesztszerverre.
3. Töltsd le a `server.7z` fájlt.

{: .note }
**Megjegyzés:** FiveM for GTAV Enhanced szerver esetén az archívum neve `cfx-server_win_x64`, a program `cfx-server.exe`, és előbb telepíteni kell a [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) csomagot.

## 2. A mappák kialakítása

Tartsd külön a programot és a szerver adatait, hogy egy frissítés sosem nyúljon a fájljaidhoz:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Hozd létre a `C:\FXServer\server` mappát.
2. Csomagold ki bele a `server.7z` tartalmát. A `FXServer.exe`-nek közvetlenül a `server\` mappában kell lennie.

{: .tip }
**Tipp:** Kerüld a szóközt vagy ékezetet tartalmazó útvonalakat, és ne tedd a szervert a `Program Files`, a OneDrive vagy az Asztal mappába: a jogosultságok és a fájlszinkron furcsa hibákat okoznak.

## 3. Első indítás txAdminnal

1. Kattints duplán a `FXServer.exe` fájlra. Megnyílik egy konzol, amely kiír egy txAdmin-címet (**40120**-as port) és egy 4 számjegyű PIN-kódot.
2. A böngésző megnyitja a txAdmint. Ellenőrizd a PIN-t, kattints a **Link Account** gombra, majd jelentkezz be a Cfx-fiókoddal, és engedélyezd a hozzáférést.
3. Válassz jelszót a txAdmin admin fiókhoz.
4. Adj nevet a szervernek.
5. Válassz telepítést: **Popular Recipes** → *CFX Default FiveM* üres szerverhez, vagy egy framework recept (ESX Legacy, QBCore, Qbox: lásd [Framework telepítése](framework.md)). A framework receptekhez adatbázis kell: előbb csináld meg az [Adatbázis beállítása](database.md) lépéseit.
6. Tartsd meg a javasolt adatmappát, menj a **Recipe Deployer** részre, kattints a **Next** gombra.
7. Illeszd be a licenckulcsodat, és kattints a **Run Recipe** gombra.
8. Ellenőrizd a generált `server.cfg` fájlt, majd **Save & Run Server**.

Legközelebb a szervert újra a `FXServer.exe`-vel indítsd (vagy a `.bat` fájllal, amelyet néhány útmutató létrehoz), és a `http://localhost:40120` címről kezeld.

## 4. A portok megnyitása

A FiveM a **30120**-as portot használja **TCP-n és UDP-n** is. Rendszergazdai PowerShellben:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Otthon továbbítsd (forward) a 30120 TCP és UDP portot a routerről erre a PC-re is.

{: .warning }
**Figyelem:** Ne nyisd meg a 40120-as portot (txAdmin) az internet felé, hacsak nincs szükséged távoli hozzáférésre; ha mégis, használj hosszú, egyedi jelszót.

## 5. Csatlakozás

1. Indítsd el a FiveM-et, nyomd meg az **F8** gombot, és írd be: `connect localhost:30120` (vagy a publikus IP-d egy másik hálózatról).
2. A szerver a szerverlistában is megjelenik, amint nyilvános és a licenckulcsa érvényes.

## Hibaelhárítás

| Probléma | Megoldás |
|---|---|
| „No license key was specified” | Add hozzá az `sv_licenseKey "..."` sort a `server.cfg`-hez (a txAdmin megteszi a receptből), és ellenőrizd, hogy a szerver `+exec server.cfg`-vel indul, ha txAdmin nélkül futtatod. |
| „No resources found”, „Failed to start resource” | A szerver nem abból a mappából indult, amelyben a `resources/` van: indítsd txAdminból, vagy előbb `cd`-zz a szerver adatmappájába. |
| A barátaid nem tudnak csatlakozni, te igen | Hiányoznak a tűzfalszabályok vagy a router továbbítása a 30120 TCP **és** UDP portra. |
| Nagyon lassú indulás Windowson | Lásd a Cfx szerverproblémák GYIK-jét (gyakori ok, hogy a vírusirtó átvizsgálja a szervermappát: adj hozzá kivételt). |
| A játékosok „end of support” vagy „end of life” figyelmeztetést látnak | Az artifactjaid elavultak: [frissítsd a szervert](update.md). |

## Következő lépések

- [Állítsd be az adatbázist](database.md), majd [telepíts egy frameworköt](framework.md).
- Olvasd el az [Alapvető biztonság](security.md) oldalt, mielőtt megnyitod a szervert a játékosok előtt.

<small>Források: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Megtekintve: 2026-12-13.</small>
