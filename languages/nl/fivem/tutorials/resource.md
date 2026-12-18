---
title: "Een resource installeren"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 5
permalink: "/nl/fivem/tutorials/resource.html"
description: "Een resource is een map met een fxmanifest.lua (zie Resourcestructuur). Een resource installeren betekent: de map op de juiste plek zetten, hem starten na…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Een resource installeren

Een resource is een map met een `fxmanifest.lua` (zie [Resourcestructuur](../basics/resource-structure.md)). Een resource installeren betekent: de map op de juiste plek zetten, hem starten na wat hij nodig heeft en de console lezen.

## 1. De map op zijn plek zetten

1. Download de resource. Neem een **release**-zip als de auteur er een publiceert: de broncode van de repository moet misschien nog worden gebouwd (NUI) of is nieuwer dan de documentatie.
2. Pak hem uit. De map met `fxmanifest.lua` is de resource; haar naam is de resourcenaam.
3. Hernoem de map indien nodig: `mything-main` moet `mything` worden als de README of andere resources naar `mything` verwijzen.
4. Verplaats hem naar `resources/`, eventueel in een categoriemap tussen haakjes:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Let op:** Nest de map niet twee keer (`resources/mything/mything/fxmanifest.lua`): de server ziet dan geen manifest en de resource bestaat niet.

## 2. De afhankelijkheden lezen

Open `fxmanifest.lua` en de README. Zoek naar:

- `dependencies { ... }` of `dependency '...'`: resources die eerst moeten draaien (`ox_lib`, `oxmysql`, een framework);
- `'@ox_lib/init.lua'` of `'@oxmysql/lib/MySQL.lua'` in de scriptlijsten: hetzelfde;
- een `.sql`-bestand om te importeren ([De database instellen](database.md), stap 4);
- items om aan je inventaris toe te voegen, een `config.lua` om in te vullen.

## 3. Aan server.cfg toevoegen

Voeg een `ensure`-regel toe **na** de afhankelijkheden:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` start alle resources van een categoriemap, in alfabetische volgorde. Noem resources die van elkaar afhangen één voor één als de volgorde ertoe doet.

## 4. Starten zonder volledige herstart

In de serverconsole of in de txAdmin *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` laat de server nieuwe of gewijzigde manifesten lezen; `ensure` start de resource, of herstart hem als hij al draait (`restart mything` doet hetzelfde voor een draaiende, `stop mything` stopt hem).

{: .tip }
**Tip:** Als je `fxmanifest.lua` wijzigt of bestanden of gestreamde assets toevoegt, heb je `refresh` nodig en daarna een herstart van de resource. Spelers moeten misschien opnieuw verbinden om nieuwe gestreamde modellen te zien.

## 5. De fouten lezen

- **Serverconsole** (of txAdmin): fouten van serverscripts, SQL-fouten, ontbrekende afhankelijkheden.
- **Clientconsole**: druk in de game op **F8** voor fouten van clientscripts en NUI.
- Fouten noemen het bestand en de regel: `@mything/client/main.lua:42: attempt to index a nil value`.

## Problemen oplossen

| Consolemelding | Betekenis | Oplossing |
|---|---|---|
| `Couldn't find resource mything` | Geen map met een `fxmanifest.lua` onder die naam | Controleer de mapnaam en de nesting, daarna `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Een afhankelijkheid ontbreekt of is niet gestart | Installeer hem en `ensure` hem eerder. |
| `attempt to index a nil value (global 'ESX')` (of `QBCore`, `lib`) | Het framework of ox_lib is na de resource geladen, of niet in zijn manifest gedeclareerd | Corrigeer de startvolgorde; controleer of de resource voor jouw framework is gemaakt. |
| `No such export ... in resource ...` | Verkeerde resourcenaam of versie | Installeer de versie die de README vraagt. |
| `Table ... doesn't exist` | De SQL is niet geïmporteerd | Importeer de `.sql` van de resource. |
| NUI blijft leeg | NUI-bestanden niet gebouwd of ontbreken in `files` | Gebruik de release-zip, niet de ruwe bron. |

## Volgende stappen

- Voeg [voertuigen](vehicles.md), [kaarten](maps.md) of [kleding](clothing.md) toe.

<small>Bronnen: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Geraadpleegd op 2026-12-13.</small>
