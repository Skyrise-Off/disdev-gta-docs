---
title: "Instalace frameworku"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 4
permalink: "/cs/fivem/tutorials/framework.html"
description: "Framework dává tvému serveru postavy, joby, peníze a předměty. Vyber jeden na server: ESX Legacy, QBCore nebo Qbox (porovnání v Porovnání frameworků).…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalace frameworku

Framework dává tvému serveru postavy, joby, peníze a předměty. Vyber **jeden** na server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) nebo [Qbox](../frameworks/qbox.md) (porovnání v [Porovnání frameworků](../frameworks/comparison.md)). Nejrychlejší a nejbezpečnější cestou je recept txAdmin.

## Než začneš

- Server s txAdmin ([Windows](install-windows.md) nebo [Linux](install-linux.md)).
- Databáze MariaDB a uživatel ([Nastavení databáze](database.md)).
- Tvůj licenční klíč z [Cfx Portalu](https://portal.cfx.re/).

## 1. S receptem txAdmin (doporučeno)

1. Spusť v txAdmin nový profil serveru (první start, nebo *Settings* → *Master Actions* → reset, na čisté instalaci).
2. Vyber **Popular Recipes** a framework: *ESX Legacy*, *QBCore Framework* nebo *QBox Framework*.
3. Ponech navrženou složku dat a otevři **Recipe Deployer**.
4. Vlož licenční klíč. Otevři volby databáze: host `localhost`, port `3306`, tvůj uživatel databáze, heslo a název databáze.
5. Klikni na **Run Recipe**. Recept stáhne resourcy, naimportuje SQL a zapíše `server.cfg`.
6. Přečti si vygenerovaný `server.cfg`, ulož si kopii, pak **Save & Run Server**.
7. U QBCore nech první start doběhnout: jednorázově instaluje balíčky Node (yarn).

{: .tip }
**Tip:** Recept dává ucelenou sadu verzí, které startují ve správném pořadí. Ruční sestavování téhož je hlavním zdrojem dotazů „nestartuje to“.

## 2. Ručně

Stáhni nejnovější vydání z GitHubu (ne zelené tlačítko *Code*, pokud vydání existuje), dej je do `resources/`, naimportuj soubory SQL a spusť je v tomto pořadí.

**ESX Legacy** (naimportuj `es_extended.sql`, pak SQL každého addonu):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (naimportuj `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (vyžaduje OneSync a aktuální ox_lib a ox_inventory):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Pozor:** Framework musí startovat před každým resourcem, který ho používá, a oxmysql před frameworkem. Resource spuštěný příliš brzy selže s chybami jako `attempt to index a nil value (global 'ESX')`.

## 3. Resourcy ox

Většina moderních skriptů se opírá o resourcy Overextended, ať je framework jakýkoli (podrobnosti v [Resourcích](../resources.md) a [Knihovnách](../libraries.md)):

| Resource | K čemu slouží | Poznámka |
|---|---|---|
| `ox_lib` | Sdílená knihovna UI a nástrojů (menu, notifikace, callbacky, zóny) | V manifestu ho načteš pomocí `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Přístup k databázi | Startuje první, potřebuje `mysql_connection_string` |
| `ox_inventory` | Inventář se sloty, předměty, obchody, úložiště | Předměty v `ox_inventory/data/items.lua`; startuje hned po frameworku |
| `ox_target` | Zaměřování interakcí („třetí oko“) | Startuje před skripty, které přidávají cíle |

## 4. Kontrola

1. Sleduj konzoli při startu: každý řádek resourcu by měl skončit bez červených chyb.
2. Připoj se, vytvoř postavu, otevři inventář.
3. Přidej si práva správce přes ACE (viz [Základní zabezpečení](security.md)).

## Řešení potíží

| Problém | Oprava |
|---|---|
| Recept selže při stahování | Limit GitHubu nebo problém se sítí: spusť ho znovu o něco později. |
| `Table 'fivem.users' doesn't exist` (ESX) nebo `players` (QBCore) | SQL frameworku nebylo naimportováno do správné databáze. |
| Qbox odmítá startovat | OneSync vypnutý, `inventory:framework` nenastaven, nebo je ox_lib/ox_inventory příliš starý. |
| Inventář je prázdný nebo chybí předměty | ox_inventory nastartoval před frameworkem, nebo předmět není definován v `items.lua`. |
| Černá obrazovka při tvorbě postavy | Je přimíchán resource pro skin nebo multicharacter z jiného frameworku: použij sadu z receptu. |

## Další kroky

- [Nainstaluj resource](resource.md).

<small>Zdroje: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Navštíveno 2026-12-13.</small>
