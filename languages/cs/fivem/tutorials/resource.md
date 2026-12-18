---
title: "Instalace zdroje"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 5
permalink: "/cs/fivem/tutorials/resource.html"
description: "Resource je složka s fxmanifest.lua (viz Struktura resourcu). Instalace znamená: dát složku na správné místo, spustit ji po tom, co potřebuje, a přečíst si…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalace zdroje

Resource je složka s `fxmanifest.lua` (viz [Struktura resourcu](../basics/resource-structure.md)). Instalace znamená: dát složku na správné místo, spustit ji po tom, co potřebuje, a přečíst si konzoli.

## 1. Umístění složky

1. Stáhni resource. Pokud autor publikuje **release** zip, vezmi ten: zdrojový kód repozitáře může vyžadovat sestavení (NUI) nebo být novější než dokumentace.
2. Rozbal ho. Složka obsahující `fxmanifest.lua` je resource; její název je název resourcu.
3. Podle potřeby složku přejmenuj: `mything-main` se musí stát `mything`, pokud README nebo jiné resourcy odkazují na `mything`.
4. Přesuň ji do `resources/`, případně do kategorické složky v hranatých závorkách:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Pozor:** Nezanořuj složku dvakrát (`resources/mything/mything/fxmanifest.lua`): server pak nevidí žádný manifest a resource neexistuje.

## 2. Přečti si závislosti

Otevři `fxmanifest.lua` a README. Hledej:

- `dependencies { ... }` nebo `dependency '...'`: resourcy, které musí běžet první (`ox_lib`, `oxmysql`, framework);
- `'@ox_lib/init.lua'` nebo `'@oxmysql/lib/MySQL.lua'` v seznamech skriptů: totéž;
- soubor `.sql` k importu ([Nastavení databáze](database.md), krok 4);
- předměty k přidání do inventáře, `config.lua` k vyplnění.

## 3. Přidej ho do server.cfg

Přidej řádek `ensure` **za** jeho závislosti:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` spustí každý resource kategorické složky v abecedním pořadí. Když záleží na pořadí, resourcy, které na sobě závisejí, jmenuj jeden po druhém.

## 4. Spuštění bez úplného restartu

V konzoli serveru nebo v txAdmin *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` donutí server načíst nové nebo změněné manifesty; `ensure` spustí resource, nebo ho restartuje, pokud už běží (`restart mything` dělá totéž pro běžící, `stop mything` ho zastaví).

{: .tip }
**Tip:** Změna `fxmanifest.lua`, přidání souborů nebo streamovaných assetů vyžaduje `refresh` a poté restart resourcu. Hráči se mohou muset znovu připojit, aby viděli nové streamované modely.

## 5. Čtení chyb

- **Konzole serveru** (nebo txAdmin): chyby serverových skriptů, chyby SQL, chybějící závislosti.
- **Konzole klienta**: ve hře stiskni **F8** pro chyby klientských skriptů a NUI.
- Chyby uvádějí soubor a řádek: `@mything/client/main.lua:42: attempt to index a nil value`.

## Řešení potíží

| Zpráva v konzoli | Význam | Oprava |
|---|---|---|
| `Couldn't find resource mything` | Žádná složka s `fxmanifest.lua` pod tímto názvem | Zkontroluj název složky a zanoření, pak `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Závislost chybí nebo není spuštěna | Nainstaluj ji a dej jí `ensure` dříve. |
| `attempt to index a nil value (global 'ESX')` (nebo `QBCore`, `lib`) | Framework nebo ox_lib se načetl po resourcu, nebo není deklarován v jeho manifestu | Oprav pořadí startu; ověř, že je resource určen pro tvůj framework. |
| `No such export ... in resource ...` | Špatný název resourcu nebo verze | Nainstaluj verzi, kterou požaduje README. |
| `Table ... doesn't exist` | SQL nebylo naimportováno | Naimportuj `.sql` resourcu. |
| NUI zůstává prázdné | Soubory NUI nejsou sestaveny nebo chybí ve `files` | Použij release zip, ne surový zdroj. |

## Další kroky

- [Přidej vozidla](vehicles.md), [mapy](maps.md) nebo [oblečení](clothing.md).

<small>Zdroje: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Navštíveno 2026-12-13.</small>
