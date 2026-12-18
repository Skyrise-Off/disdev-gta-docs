---
title: "Instalacja frameworka"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 4
permalink: "/pl/fivem/tutorials/framework.html"
description: "Framework daje twojemu serwerowi postacie, prace, pieniądze i przedmioty. Wybierz jeden na serwer: ESX Legacy, QBCore lub Qbox (porównane w Porównaniu…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalacja frameworka

Framework daje twojemu serwerowi postacie, prace, pieniądze i przedmioty. Wybierz **jeden** na serwer: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) lub [Qbox](../frameworks/qbox.md) (porównane w [Porównaniu frameworków](../frameworks/comparison.md)). Najszybszy i najbezpieczniejszy sposób to recepta txAdmin.

## Zanim zaczniesz

- Serwer z txAdmin ([Windows](install-windows.md) lub [Linux](install-linux.md)).
- Baza MariaDB i użytkownik ([Konfiguracja bazy danych](database.md)).
- Twój klucz licencyjny z [Cfx Portal](https://portal.cfx.re/).

## 1. Z receptą txAdmin (zalecane)

1. Rozpocznij nowy profil serwera w txAdmin (pierwszy start albo *Settings* → *Master Actions* → reset, przy świeżej instalacji).
2. Wybierz **Popular Recipes** i framework: *ESX Legacy*, *QBCore Framework* lub *QBox Framework*.
3. Zostaw proponowany folder danych i otwórz **Recipe Deployer**.
4. Wklej klucz licencyjny. Otwórz opcje bazy danych: host `localhost`, port `3306`, twój użytkownik bazy, hasło i nazwa bazy.
5. Kliknij **Run Recipe**. Recepta pobiera resource'y, importuje SQL i zapisuje `server.cfg`.
6. Przeczytaj wygenerowany `server.cfg`, zachowaj jego kopię, potem **Save & Run Server**.
7. W QBCore pozwól pierwszemu startowi się zakończyć: jednorazowo instaluje pakiety Node (yarn).

{: .tip }
**Wskazówka:** Recepta daje spójny zestaw wersji, które startują we właściwej kolejności. Odtwarzanie tego samego ręcznie to główne źródło pytań "to się nie uruchamia".

## 2. Ręcznie

Pobierz najnowsze wydania z GitHuba (nie zielonym przyciskiem *Code*, gdy istnieje release), umieść je w `resources/`, zaimportuj pliki SQL, potem uruchom je w tej kolejności.

**ESX Legacy** (zaimportuj `es_extended.sql`, potem SQL każdego addona):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (zaimportuj `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (wymagane OneSync oraz aktualne ox_lib i ox_inventory):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Uwaga:** Framework musi wystartować przed każdym resource'em, który go używa, a oxmysql przed frameworkiem. Resource uruchomiony zbyt wcześnie zawodzi z błędami takimi jak `attempt to index a nil value (global 'ESX')`.

## 3. Resource'y ox

Większość nowoczesnych skryptów opiera się na resource'ach Overextended, niezależnie od frameworka (szczegóły w [Resource'ach](../resources.md) i [Bibliotekach](../libraries.md)):

| Resource | Co robi | Uwaga |
|---|---|---|
| `ox_lib` | Wspólna biblioteka UI i narzędzi (menu, powiadomienia, callbacki, strefy) | Ładuj go w manifeście przez `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Dostęp do bazy danych | Startuje pierwszy, wymaga `mysql_connection_string` |
| `ox_inventory` | Ekwipunek ze slotami, przedmioty, sklepy, schowki | Przedmioty w `ox_inventory/data/items.lua`; startuje zaraz po frameworku |
| `ox_target` | Celowanie w interakcje ("trzecie oko") | Startuje przed skryptami dodającymi cele |

## 4. Sprawdź

1. Obserwuj konsolę podczas startu: każda linia resource'a powinna kończyć się bez czerwonych błędów.
2. Połącz się, utwórz postać, otwórz ekwipunek.
3. Nadaj sobie prawa admina przez ACE (zob. [Podstawy bezpieczeństwa](security.md)).

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| Recepta zawodzi przy pobieraniu | Limit zapytań GitHuba lub problem z siecią: uruchom ją ponownie za chwilę. |
| `Table 'fivem.users' doesn't exist` (ESX) lub `players` (QBCore) | SQL frameworka nie został zaimportowany do właściwej bazy. |
| Qbox odmawia startu | OneSync wyłączony, `inventory:framework` nieustawione albo ox_lib/ox_inventory zbyt stare. |
| Ekwipunek pusty lub brakuje przedmiotów | ox_inventory wystartował przed frameworkiem albo przedmiot nie jest zdefiniowany w `items.lua`. |
| Czarny ekran przy tworzeniu postaci | Zmieszano skin lub multicharacter z innego frameworka: użyj zestawu z recepty. |

## Następne kroki

- [Zainstaluj resource](resource.md).

<small>Źródła: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Sprawdzono 2026-12-13.</small>
