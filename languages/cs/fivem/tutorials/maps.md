---
title: "Přidání map a MLO"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 7
permalink: "/cs/fivem/tutorials/maps.html"
description: "Mapy mění svět: nové budovy, rekvizity, silnice nebo MLO (vlastní interiéry, do kterých můžeš vejít). Stejně jako vozidla jsou to resourcy se složkou stream."
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Přidání map a MLO

Mapy mění svět: nové budovy, rekvizity, silnice nebo **MLO** (vlastní interiéry, do kterých můžeš vejít). Stejně jako vozidla jsou to resourcy se složkou `stream`.

## Soubory

| Soubor | Role |
|---|---|
| `.ymap` | Umístění: které objekty kam patří, entity, vzdálenosti LOD, zóny timecycle |
| `.ytyp` | Archetypy: definice objektů a u MLO i interiéru (místnosti, portály) |
| `.ydr` / `.ydd` / `.yft` | Modely |
| `.ytd` | Textury |
| `.ybn` | Kolize (bez nich propadneš podlahou) |
| `.ymf` (volitelné) | Manifest závislostí mapy, obvykle `_manifest.ymf` |

{: .note }
**Poznámka:** FiveM čte i soubory `.ymap` a `.ytyp` uložené jako surové XML, pokud se soubor jmenuje `name.ymap` (bez `.xml` na konci). Čte je parser hry, takže se chování může mírně lišit od CodeWalkeru.

## 1. Sestavení resourcu

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

Většina map nepotřebuje nic víc: soubory `.ytyp` ve `stream/` se načtou automaticky. Některé balíčky žádají explicitní řádek, například `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: řiď se manifestem autora.

## 2. Spuštění

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Resourcy s mapami stačí spustit; hráči se musí znovu připojit, aby viděli změny provedené, když byli na serveru.

## 3. IPL a interiéry hry

Mnoho interiérů GTA V (apartmány, kanceláře, bunkry, noční kluby, North Yankton…) se výchozně nenačítá. Jsou to **IPL**, načítaná pomocí `RequestIpl` (seznam a kód loaderu v našich [stránkách o IPL](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) načítá chybějící části mapy a umožňuje stylizovat mnoho interiérů z příběhového režimu i Online z vlastních resourců:

1. Stáhni nejnovější vydání a zkopíruj složku `bob74_ipl` do `resources/`.
2. Přidej `ensure bob74_ipl` do `server.cfg`, před mapy, které mění stejná místa.

{: .warning }
**Pozor:** Vlastní MLO umístěné tam, kde už stojí herní interiér nebo IPL, způsobí díry, blikání nebo zdvojené stěny. Přečti si README MLO: často říká, které IPL vypnout (pomocí `RemoveIpl`) nebo kterou volbu bob74_ipl vypnout.

## 4. Kontrola ve hře

1. Jdi na místo (`/tp x y z` s admin nástroji, nebo waypoint).
2. Vejdi dovnitř: stěny by měly být pevné a světla a zvuky souvislé.
3. Sleduj F8 kvůli varováním ke streamování.

## Řešení potíží

| Problém | Oprava |
|---|---|
| Mapa není vidět | Resource není spuštěn, soubory jsou mimo `stream/`, nebo chybí `this_is_a_map` u mapy, která ho potřebuje. |
| Propadáš se podlahou | Chybí kolize `.ybn` nebo se nenačetla; stáhni celý balíček. |
| Blikání nebo zdvojené budovy | Dvě mapy upravují stejné místo, nebo je původní budova stále na místě: odeber jednu, nebo konfliktní IPL. |
| Interiér tmavý nebo prázdný | Herní interiér potřebuje své IPL nebo entity sety: načti je pomocí bob74_ipl nebo `RequestIpl`. |
| Textury rozmazané nebo chybějící poblíž mapy | Příliš velké textury: viz [Streamování a limity assetů](streaming.md). |
| Mapa z nedávné aktualizace chybí | [Build hry](../basics/sv-enforcegamebuild.md) je příliš nízký. |

## Další kroky

- [Nástroje pro assety](asset-tools.md) k úpravě nebo tvorbě map (CodeWalker, Blender se Sollumz).

<small>Zdroje: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Navštíveno 2026-12-13.</small>
