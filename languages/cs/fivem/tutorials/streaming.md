---
title: "Streaming a limity assetů"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 9
permalink: "/cs/fivem/tutorials/streaming.html"
description: "„Streamování“ je způsob, jakým FiveM posílá vlastní herní soubory (modely, textury, mapy, kolize) hráčům a načítá je jako ty původní. Používá se snadno, ale…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming a limity assetů

„Streamování“ je způsob, jakým FiveM posílá vlastní herní soubory (modely, textury, mapy, kolize) hráčům a načítá je jako ty původní. Používá se snadno, ale těžké assety jsou první příčinou neviditelných aut, chybějících textur a dlouhého stahování.

## Jak funguje složka stream

- Každý soubor uvnitř složky `stream/` resourcu (včetně podsložek) je odeslán klientům a zaregistrován ve hře. Není potřeba žádný řádek v manifestu.
- Ve FiveM for GTAV Enhanced se složka `stream_enhanced/` načítá **místo** `stream/`, pokud existuje. Jeden resource může dodávat obě, aby podporoval Legacy i Enhanced.
- Soubory se přiřazují **podle názvu**. Dva resourcy streamující `police.yft` se perou: vyhraje ten, který nastartoval později. Soubor pojmenovaný jako herní soubor ho nahradí.
- Datové soubory (`.meta`) se nestreamují: deklaruj je pomocí `files` a `data_file` (viz [Přidání vozidel](vehicles.md)).

| Přípona | Obsah |
|---|---|
| `.yft` | Fragmentový model (vozidla, rozbitné objekty) |
| `.ydr` | Model drawable (propy) |
| `.ydd` | Slovník drawables (oblečení, části pedů) |
| `.ytd` | Slovník textur |
| `.ybn` | Kolize |
| `.ymap` / `.ytyp` | Umístění na mapě / archetypy |
| `.ymt` | Data variant pedů (oblečení) |
| `.ypt` | Částicové efekty |

## 1. Sleduj varování o velikosti

Při startu resourcu konzole serveru kontroluje každý streamovaný asset. Nad určitou velikostí vypíše varování, například:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Pozor:** Každé varování ber jako chybu. Cíl komunity je **pod 16 MiB fyzické paměti na asset**; varování sílí nad 32 a 48 MiB. Tyto prahy pocházejí z testování komunity, ne z oficiální tabulky Cfx.

## 2. Optimalizuj textury

Textury (`.ytd`) jsou skoro vždy problém: jediná textura 4096×4096 váží víc než celé dobře udělané auto.

1. Otevři `.ytd` v editoru textur ([Nástroje pro assety](asset-tools.md): CodeWalker nebo OpenIV) a exportuj textury.
2. Zmenši velké: 4096 → 2048 nebo 1024 je ve hře u většiny povrchů neviditelné. Drž velikosti jako mocniny dvou (512, 1024, 2048).
3. Ukládej ve komprimovaných formátech DXT: DXT1 (BC1) bez průhlednosti, DXT5 (BC3) s průhledností. Nekomprimované formáty (A8R8G8B8) jsou čtyřikrát až osmkrát větší.
4. Vygeneruj mipmapy, jinak textura na dálku bliká a stojí víc paměti.
5. Znovu naimportuj do `.ytd` a zkontroluj konzoli.

{: .tip }
**Tip:** Oprav zdrojový balíček jednou, ne na každém serveru: pokud assety prodáváš nebo sdílíš, dodávej je už pod 16 MiB.

## 3. Drž stahování rozumné

- Každý hráč si při prvním připojení stáhne vše, co streamuješ, a znovu po každé změně. Odeber, co nepoužíváš.
- Seskup mnoho malých souborů do několika resourců místo stovek drobných.
- Hráči s malou pamětí mohou snížit `str_maxVehicleTextureRes` (konzole klienta, výchozí `1024`), aby omezili textury vozidel, za cenu kvality.

## 4. Legacy a Enhanced

Assety vytvořené pro GTA V Legacy (Gen8) se pro FiveM for GTAV Enhanced (Gen9) musí převést. **Alchemist** od Cfx (Windows 11, z [Cfx Portalu](https://portal.cfx.re/)) převede složku assetů Legacy a umí také vyčistit („refine“) assety Legacy vytvořené starými nástroji. Převedené soubory dej do `stream_enhanced/`.

## Řešení potíží

| Problém | Oprava |
|---|---|
| Auto nebo prop neviditelné, nebo jen s nízkým detailem | Příliš velký asset: zmenši jeho textury. |
| Textury při jízdě naskakují a mizí | Příliš mnoho streamované paměti kolem hráče: optimalizuj nejdřív největší soubory `.ytd`. |
| Pro stejný název se zobrazují dva různé modely | Dva resourcy streamují soubor se stejným názvem: jeden přejmenuj nebo odeber. |
| Změny nejsou vidět | `refresh`, restartuj resource a znovu se připoj (klienti streamované soubory kešují). |
| Asset funguje na Legacy, na Enhanced ne | Není převeden: proženi ho Alchemistem a použij `stream_enhanced/`. |

## Další kroky

- [Nástroje pro assety](asset-tools.md).

<small>Zdroje: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Navštíveno 2026-12-13.</small>
