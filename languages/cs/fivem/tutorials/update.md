---
title: "Aktualizace serveru"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 11
permalink: "/cs/fivem/tutorials/update.html"
description: "Udržovat server aktuální znamená tři věci: program serveru (artifacts, s txAdmin uvnitř), tvé resourcy a build hry, který hráči načítají."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aktualizace serveru

Udržovat server aktuální znamená tři věci: program serveru (artifacts, s txAdmin uvnitř), tvé resourcy a build hry, který hráči načítají.

## Proč na tom záleží

- Cfx podporuje **recommended** artifact do šesti týdnů po vydání dalšího, **latest** do dvou týdnů po vydání dalšího.
- Zastaralé servery ukazují hráčům varování o konci podpory (šedé) nebo konci životnosti (červené). K nepodporovaným artifacts starším než tři měsíce se už nelze připojit ze seznamu serverů.

## 1. Aktualizace artifacts (a txAdmin)

txAdmin je součástí FXServeru: aktualizací artifacts se aktualizuje i txAdmin.

1. Oznam restart a zastav server (txAdmin → *Stop*).
2. **Zálohuj** složku artifacts (`server/`), svůj `txData/` a databázi.
3. Stáhni nový build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) nebo [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Smaž **obsah** `server/` a rozbal do ní nový build. Na Linuxu: `rm -rf alpine run.sh` v té složce, pak `tar xf fx.tar.xz`.
5. Spusť server jako dříve a zkontroluj konzoli a verzi zobrazenou v txAdmin.

{: .warning }
**Pozor:** Nahrazuj jen složku artifacts. Tvé resourcy, `server.cfg` a data txAdmin jsou v `txData/` (nebo ve tvé složce server-data) a nesmí se mazat.

{: .tip }
**Tip:** Nový artifact nejdřív zkus na testovací kopii, zejména *Latest Optional*. Když se něco rozbije, vrať zálohu `server/`: návrat je jen výměna složek.

## 2. Aktualizace resourců

1. Před aktualizací si přečti changelog nebo poznámky k vydání každého resourcu: hledej **zásadní změny**, nové závislosti a migrace SQL.
2. Vlastní změny drž mimo původní soubory, kdykoli to jde (konfigurační soubory, soubory `editable`), aby je aktualizace nepřepsala.
3. Nahraď složku novým vydáním, ponech svou konfiguraci, spusť migraci SQL, pokud existuje.
4. Jádro aktualizuj jako první, v pořadí: oxmysql → ox_lib → framework → ox_inventory/ox_target → zbytek.
5. Restartuj server a přečti si konzoli.

{: .note }
**Poznámka:** Resourcy nainstalované přes Git lze aktualizovat pomocí `git pull` v jejich složce; předem zkontroluj konflikty s lokálními úpravami.

## 3. Výběr buildu hry

Build hry rozhoduje, jaký obsah DLC (vozidla, oblečení, interiéry) na serveru existuje. Čte se jen při startu:

```cfg
sv_enforceGameBuild 3889
```

1. Ověř, že tvé resourcy podporují build, který chceš (mapy a balíčky oblečení často uvádějí minimum).
2. Změň řádek, restartuj celý server, jednou se připoj: hráči přepnou build automaticky.
3. Po změně buildu zkontroluj add-on oblečení a vše, co ukládá indexy oblečení.

Všechny buildy, aliasy a co který přidává: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Řešení potíží

| Problém | Oprava |
|---|---|
| Server po aktualizaci nestartuje | Obnov předchozí složku `server/`, pak aktualizuj resource, který selhává (často starý, používající odstraněnou funkci). |
| txAdmin žádá o nové nastavení | Smazal jsi `txData/` nebo změnil jeho umístění: obnov ho, nebo spusť se stejným `txDataPath`. |
| Chyby SQL po aktualizaci resourcu | Nebyla spuštěna migrace: aplikuj SQL aktualizaci resourcu. |
| Nová vozidla z DLC se nespawnují | Build hry je příliš nízký: zvyš `sv_enforceGameBuild`. |
| Hráči vidí varování o konci životnosti | Artifacts jsou příliš staré: aktualizuj je (krok 1). |

<small>Zdroje: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Navštíveno 2026-12-13.</small>
