---
title: "Instalacja serwera na Windows"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 1
permalink: "/pl/fivem/tutorials/install-windows.html"
description: "Uruchom serwer FiveM (FXServer) na komputerze z Windows lub na serwerze Windows, z panelem webowym txAdmin, który jest w zestawie. Około 15 minut."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalacja serwera na Windows

Uruchom serwer FiveM (FXServer) na komputerze z Windows lub na serwerze Windows, z panelem webowym txAdmin, który jest w zestawie. Około 15 minut.

## Czego potrzebujesz

- Windows 10 lub 11 (64-bit) albo Windows Server.
- Darmowe konto Cfx i **klucz licencyjny** z [Cfx Portal](https://portal.cfx.re/) (*Server Registration Keys*).
- [7-Zip](https://www.7-zip.org/) lub inne narzędzie otwierające pliki `.7z`.
- Dla serwera otwartego dla innych: stały publiczny adres IP albo router, który możesz skonfigurować (przekierowanie portów).

{: .warning }
**Uwaga:** Twój klucz licencyjny działa jak hasło. Nigdy nie publikuj go na zrzucie ekranu, kanale Discord ani w publicznym repozytorium Git. Jeśli wycieknie, wygeneruj go ponownie w Cfx Portal.

## 1. Pobierz pliki serwera (artifacts)

1. Otwórz [stronę artifacts dla Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) (link jest też na stronie Cfx *Server Download*).
2. Wybierz **Latest Recommended**. *Latest Optional* jest nowszy, ale mniej testowany: zostaw go na serwer testowy.
3. Pobierz `server.7z`.

{: .note }
**Informacja:** Dla serwera FiveM for GTAV Enhanced archiwum nazywa się `cfx-server_win_x64`, program to `cfx-server.exe`, a wcześniej trzeba zainstalować [Microsoft Visual C++ 2017 Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe).

## 2. Przygotuj foldery

Trzymaj program i dane serwera osobno, żeby aktualizacja nigdy nie dotykała twoich plików:

```text
C:\FXServer\
├── server\         ← the artifacts (FXServer.exe, citizen\, …) - replaced at each update
├── txData\         ← created by txAdmin: profiles, server data, resources, server.cfg
```

1. Utwórz `C:\FXServer\server`.
2. Wypakuj do niego zawartość `server.7z`. `FXServer.exe` musi leżeć bezpośrednio w `server\`.

{: .tip }
**Wskazówka:** Unikaj ścieżek ze spacjami lub polskimi znakami i nie umieszczaj serwera w `Program Files`, OneDrive ani na Pulpicie: uprawnienia i synchronizacja plików powodują dziwne błędy.

## 3. Pierwsze uruchomienie z txAdmin

1. Kliknij dwukrotnie `FXServer.exe`. Otworzy się konsola z adresem txAdmin (port **40120**) i 4-cyfrowym PIN-em.
2. Przeglądarka otworzy txAdmin. Sprawdź PIN i kliknij **Link Account**, potem zaloguj się kontem Cfx i zezwól na dostęp.
3. Wybierz hasło dla konta administratora txAdmin.
4. Nadaj serwerowi nazwę.
5. Wybierz wdrożenie: **Popular Recipes** → *CFX Default FiveM* dla pustego serwera albo recepta frameworka (ESX Legacy, QBCore, Qbox: zob. [Instalacja frameworka](framework.md)). Recepty frameworków wymagają bazy danych: najpierw wykonaj [Konfigurację bazy danych](database.md).
6. Zostaw proponowany folder danych, przejdź do **Recipe Deployer**, kliknij **Next**.
7. Wklej klucz licencyjny i kliknij **Run Recipe**.
8. Sprawdź wygenerowany `server.cfg`, potem **Save & Run Server**.

Następnym razem uruchom serwer ponownie przez `FXServer.exe` (lub plik `.bat`, który tworzą niektóre poradniki) i zarządzaj nim pod adresem `http://localhost:40120`.

## 4. Otwórz porty

FiveM używa portu **30120** w **TCP i UDP**. W PowerShell uruchomionym jako administrator:

```powershell
New-NetFirewallRule -DisplayName "FiveM TCP 30120" -Direction Inbound -Protocol TCP -LocalPort 30120 -Action Allow
New-NetFirewallRule -DisplayName "FiveM UDP 30120" -Direction Inbound -Protocol UDP -LocalPort 30120 -Action Allow
```

W domu przekieruj też 30120 TCP i UDP z routera na ten komputer.

{: .warning }
**Uwaga:** Nie otwieraj portu 40120 (txAdmin) na internet, chyba że potrzebujesz zdalnego dostępu; jeśli to robisz, użyj długiego, unikalnego hasła.

## 5. Połącz się

1. Uruchom FiveM, naciśnij **F8** i wpisz `connect localhost:30120` (lub swój publiczny IP z innej sieci).
2. Serwer pojawi się też na liście serwerów, gdy będzie publiczny, a jego klucz licencyjny prawidłowy.

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| "No license key was specified" | Dodaj `sv_licenseKey "..."` do `server.cfg` (txAdmin robi to z recepty) i sprawdź, czy serwer startuje z `+exec server.cfg`, gdy uruchamiasz go bez txAdmin. |
| Nie znaleziono resource'ów, "Failed to start resource" | Serwer nie wystartował z folderu zawierającego `resources/`: uruchom go z txAdmin albo najpierw przejdź (`cd`) do folderu danych serwera. |
| Znajomi nie mogą się połączyć, ty możesz | Brakuje reguł zapory lub przekierowania na routerze dla 30120 TCP **i** UDP. |
| Bardzo wolny start na Windows | Zobacz FAQ problemów serwera Cfx (częsta przyczyna to antywirus skanujący folder serwera: dodaj wyjątek). |
| Gracze widzą ostrzeżenie "end of support" lub "end of life" | Twoje artifacts są nieaktualne: [zaktualizuj serwer](update.md). |

## Następne kroki

- [Skonfiguruj bazę danych](database.md), potem [zainstaluj framework](framework.md).
- Przeczytaj [Podstawy bezpieczeństwa](security.md), zanim otworzysz serwer dla graczy.

<small>Źródła: [Cfx: setting up a server](https://docs.fivem.net/docs/server-manual/setting-up-a-server/), [Cfx: setting up a server using txAdmin](https://docs.fivem.net/docs/server-manual/setting-up-a-server-txadmin/), [Cfx: vanilla server](https://docs.fivem.net/docs/server-manual/setting-up-a-server-vanilla/), [Cfx: txAdmin](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx Portal](https://portal.cfx.re/). Sprawdzono 2026-12-13.</small>
