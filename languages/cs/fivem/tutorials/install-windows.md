---
title: "Instalace serveru na Windows"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 1
permalink: "/cs/fivem/tutorials/install-windows.html"
description: "Spusť server FiveM (FXServer) na Windows PC nebo Windows serveru s webovým panelem txAdmin, který je jeho součástí. Zabere to asi 15 minut."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalace serveru na Windows

Spusť server FiveM (FXServer) na Windows PC nebo Windows serveru s webovým panelem txAdmin, který je jeho součástí. Zabere to asi 15 minut.

## Co potřebuješ

- Windows 10 nebo 11 (64bit), nebo Windows Server.
- Bezplatný účet Cfx a **licenční klíč** z [Cfx Portalu](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) nebo jiný nástroj, který otevře soubory `.7z`.
- Pro server otevřený ostatním: pevnou veřejnou IP adresu nebo router, který můžeš nastavit (přesměrování portů).

{: .warning }
**Pozor:** Tvůj licenční klíč funguje jako heslo. Nikdy ho neposílej na snímku obrazovky, v kanálu Discordu ani ve veřejném repozitáři Gitu. Pokud unikne, vygeneruj ho znovu na Cfx Portalu.

## 1. Stažení souborů serveru (artifacts)

1. Otevři [stránku artifacts pro Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (je odkazována i ze stránky Cfx *Server Download*).
2. Vyber **Latest Recommended**. *Latest Optional* je novější, ale méně otestovaná: nech si ji pro testovací server.
3. Stáhni `server.7z`.

{: .note }
**Poznámka:** U serveru FiveM for GTAV Enhanced se archiv jmenuje `cfx-server_win_x64`, program je `cfx-server.exe` a nejdřív musí být nainstalován [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

## 2. Rozvržení složek

Drž program a data serveru odděleně, aby se aktualizací nikdy nedotkla tvých souborů:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Vytvoř `C:\FXServer\server`.
2. Rozbal do ní obsah `server.7z`. `FXServer.exe` musí ležet přímo ve složce `server\`.

{: .tip }
**Tip:** Vyhni se cestám s mezerami nebo diakritikou a server nedávej do `Program Files`, OneDrive ani na Plochu: oprávnění a synchronizace souborů způsobují zvláštní chyby.

## 3. První start s txAdmin

1. Dvakrát klikni na `FXServer.exe`. Otevře se konzole s adresou txAdmin (port **40120**) a 4místným PINem.
2. Prohlížeč otevře txAdmin. Zkontroluj PIN a klikni na **Link Account**, pak se přihlas účtem Cfx a povol přístup.
3. Zvol heslo pro účet správce txAdmin.
4. Pojmenuj svůj server.
5. Vyber nasazení: **Popular Recipes** → *CFX Default FiveM* pro prázdný server, nebo recept s frameworkem (ESX Legacy, QBCore, Qbox: viz [Instalace frameworku](framework.md)). Recepty s frameworkem potřebují databázi: nejdřív udělej [Nastavení databáze](database.md).
6. Ponech navrženou složku dat, přejdi do **Recipe Deployer** a klikni na **Next**.
7. Vlož svůj licenční klíč a klikni na **Run Recipe**.
8. Zkontroluj vygenerovaný `server.cfg`, pak **Save & Run Server**.

Příště server spusť znovu pomocí `FXServer.exe` (nebo `.bat`, který některé návody vytvářejí) a spravuj ho na `http://localhost:40120`.

## 4. Otevření portů

FiveM používá **30120** v **TCP i UDP**. V PowerShellu spuštěném jako správce:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Doma také přesměruj 30120 TCP a UDP z routeru na tento počítač.

{: .warning }
**Pozor:** Port 40120 (txAdmin) neotevírej do internetu, pokud nepotřebuješ vzdálený přístup; pokud ano, použij dlouhé unikátní heslo.

## 5. Připojení

1. Spusť FiveM, stiskni **F8** a napiš `connect localhost:30120` (nebo svou veřejnou IP z jiné sítě).
2. Server se také objeví v seznamu serverů, jakmile je veřejný a jeho licenční klíč je platný.

## Řešení potíží

| Problém | Oprava |
|---|---|
| „No license key was specified“ | Přidej `sv_licenseKey "..."` do `server.cfg` (txAdmin to udělá z receptu) a ověř, že se server při spuštění bez txAdmin startuje s `+exec server.cfg`. |
| Žádné resourcy nenalezeny, „Failed to start resource“ | Server nebyl spuštěn ze složky, která obsahuje `resources/`: spusť ho z txAdmin, nebo se nejdřív přepni (`cd`) do složky dat serveru. |
| Přátelé se nemohou připojit, ty ano | Chybí pravidla firewallu nebo přesměrování na routeru pro 30120 TCP **a** UDP. |
| Velmi pomalý start na Windows | Viz FAQ Cfx k problémům se serverem (častou příčinou je antivirus skenující složku serveru: přidej výjimku). |
| Hráči vidí varování „end of support“ nebo „end of life“ | Tvoje artifacts jsou zastaralé: [aktualizuj server](update.md). |

## Další kroky

- [Nastav databázi](database.md), pak [nainstaluj framework](framework.md).
- Než server otevřeš hráčům, přečti si [Základní zabezpečení](security.md).

<small>Zdroje: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Navštíveno 2026-12-13.</small>
