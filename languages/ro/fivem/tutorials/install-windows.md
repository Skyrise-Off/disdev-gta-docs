---
title: "Instalarea unui server pe Windows"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 1
permalink: "/ro/fivem/tutorials/install-windows.html"
description: "Rulează un server FiveM (FXServer) pe un PC sau un server Windows, cu panoul web txAdmin care vine inclus. Aproximativ 15 minute."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalarea unui server pe Windows

Rulează un server FiveM (FXServer) pe un PC sau un server Windows, cu panoul web txAdmin care vine inclus. Aproximativ 15 minute.

## Ce îți trebuie

- Windows 10 sau 11 (64 de biți) sau Windows Server.
- Un cont Cfx gratuit și o **cheie de licență** de pe [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) sau altă unealtă care deschide fișiere `.7z`.
- Pentru un server deschis altora: o adresă IP publică fixă sau un router pe care îl poți configura (port forwarding).

{: .warning }
**Atenție:** Cheia ta de licență funcționează ca o parolă. Nu o publica niciodată într-o captură de ecran, pe un canal Discord sau într-un depozit Git public. Dacă s-a scurs, regenereaz-o pe Cfx Portal.

## 1. Descarcă fișierele serverului (artifacts)

1. Deschide [pagina de artifacts pentru Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (legată și din pagina Cfx *Server Download*).
2. Alege **Latest Recommended**. *Latest Optional* este mai nou, dar mai puțin testat: păstrează-l pentru un server de test.
3. Descarcă `server.7z`.

{: .note }
**Notă:** Pentru un server FiveM for GTAV Enhanced, arhiva se numește `cfx-server_win_x64`, programul este `cfx-server.exe`, iar [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe) trebuie instalat mai întâi.

## 2. Organizează folderele

Ține programul și datele serverului separate, ca o actualizare să nu îți atingă niciodată fișierele:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Creează `C:\FXServer\server`.
2. Extrage în el conținutul din `server.7z`. `FXServer.exe` trebuie să fie direct în `server\`.

{: .tip }
**Sfat:** Evită căile cu spații sau diacritice și nu pune serverul în `Program Files`, OneDrive sau pe Desktop: permisiunile și sincronizarea fișierelor provoacă erori ciudate.

## 3. Prima pornire cu txAdmin

1. Dă dublu clic pe `FXServer.exe`. Se deschide o consolă care arată o adresă txAdmin (portul **40120**) și un PIN din 4 cifre.
2. Browserul deschide txAdmin. Verifică PIN-ul și apasă **Link Account**, apoi autentifică-te cu contul tău Cfx și permite accesul.
3. Alege o parolă pentru contul de admin txAdmin.
4. Dă un nume serverului tău.
5. Alege un deployment: **Popular Recipes** → *CFX Default FiveM* pentru un server gol sau o rețetă de framework (ESX Legacy, QBCore, Qbox: vezi [Instalează un framework](framework.md)). Rețetele de framework au nevoie de o bază de date: fă mai întâi [Configurează baza de date](database.md).
6. Păstrează folderul de date sugerat, mergi la **Recipe Deployer**, apasă **Next**.
7. Lipește cheia ta de licență și apasă **Run Recipe**.
8. Verifică `server.cfg` generat, apoi **Save & Run Server**.

Data viitoare, pornește serverul din nou cu `FXServer.exe` (sau cu fișierul `.bat` pe care îl creează unele ghiduri) și administrează-l de la `http://localhost:40120`.

## 4. Deschide porturile

FiveM folosește **30120** în **TCP și UDP**. Într-un PowerShell de administrator:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

Acasă, redirecționează și 30120 TCP și UDP de la router către acest PC.

{: .warning }
**Atenție:** Nu deschide portul 40120 (txAdmin) spre internet decât dacă ai nevoie de acces la distanță; dacă o faci, folosește o parolă lungă și unică.

## 5. Conectează-te

1. Pornește FiveM, apasă **F8** și scrie `connect localhost:30120` (sau IP-ul tău public, dintr-o altă rețea).
2. Serverul apare și în lista de servere odată ce este public și cheia lui de licență este validă.

## Depanare

| Problemă | Remediu |
|---|---|
| „No license key was specified" | Adaugă `sv_licenseKey "..."` în `server.cfg` (txAdmin o face din rețetă) și verifică dacă serverul pornește cu `+exec server.cfg` când îl rulezi fără txAdmin. |
| Nicio resursă găsită, „Failed to start resource" | Serverul nu a pornit din folderul care conține `resources/`: pornește-l din txAdmin sau fă mai întâi `cd` în folderul cu datele serverului. |
| Prietenii nu se pot conecta, tu poți | Lipsesc regulile de firewall sau redirecționarea din router pentru 30120 TCP **și** UDP. |
| Pornire foarte lentă pe Windows | Vezi FAQ-ul Cfx despre problemele serverului (un antivirus care scanează folderul serverului este o cauză frecventă: adaugă o excepție). |
| Jucătorii văd un avertisment „end of support" sau „end of life" | Artifacts-urile tale sunt depășite: [actualizează serverul](update.md). |

## Pașii următori

- [Configurează baza de date](database.md), apoi [instalează un framework](framework.md).
- Citește [Securitate de bază](security.md) înainte să deschizi serverul jucătorilor.

<small>Surse: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Consultat la 2026-12-13.</small>
