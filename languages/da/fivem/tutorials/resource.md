---
title: "Installer en ressource"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 5
permalink: "/da/fivem/tutorials/resource.html"
description: "En resource er en mappe med en fxmanifest.lua (se Resourcestruktur). At installere en betyder: læg mappen det rigtige sted, start den efter det, den har…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer en ressource

En resource er en mappe med en `fxmanifest.lua` (se [Resourcestruktur](../basics/resource-structure.md)). At installere en betyder: læg mappen det rigtige sted, start den efter det, den har brug for, og læs konsollen.

## 1. Læg mappen på plads

1. Download resourcen. Tag en **release**-zip, når forfatteren udgiver en: repositoriets kildekode kan kræve en build (NUI) eller være nyere end dokumentationen.
2. Udpak den. Den mappe, der indeholder `fxmanifest.lua`, er resourcen; dens navn er resourcens navn.
3. Omdøb mappen om nødvendigt: `mything-main` skal blive til `mything`, når README'en eller andre resources henviser til `mything`.
4. Flyt den til `resources/`, eventuelt inde i en kategorimappe i kantede parenteser:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Advarsel:** Indlejr ikke mappen to gange (`resources/mything/mything/fxmanifest.lua`): så ser serveren intet manifest, og resourcen findes ikke.

## 2. Læs afhængighederne

Åbn `fxmanifest.lua` og README'en. Led efter:

- `dependencies { ... }` eller `dependency '...'`: resources, der skal køre først (`ox_lib`, `oxmysql`, et framework);
- `'@ox_lib/init.lua'` eller `'@oxmysql/lib/MySQL.lua'` i scriptlisterne: det samme;
- en `.sql`-fil, der skal importeres ([Opsæt databasen](database.md), trin 4);
- genstande, der skal tilføjes til dit inventar, en `config.lua`, der skal udfyldes.

## 3. Tilføj den til server.cfg

Tilføj en `ensure`-linje **efter** dens afhængigheder:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` starter alle resources i en kategorimappe i alfabetisk rækkefølge. Navngiv resources, der afhænger af hinanden, én for én, når rækkefølgen har betydning.

## 4. Start den uden en fuld genstart

I serverkonsollen eller i txAdmins *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` får serveren til at læse nye eller ændrede manifester; `ensure` starter resourcen eller genstarter den, hvis den allerede kører (`restart mything` gør det samme for en kørende, `stop mything` stopper den).

{: .tip }
**Tip:** Hvis du ændrer `fxmanifest.lua` eller tilføjer filer eller streamede assets, skal du køre `refresh` og derefter genstarte resourcen. Spillere skal måske oprette forbindelse igen for at se nye streamede modeller.

## 5. Læs fejlene

- **Serverkonsol** (eller txAdmin): fejl i serverscripts, SQL-fejl, manglende afhængigheder.
- **Clientkonsol**: tryk på **F8** i spillet for fejl i clientscripts og NUI.
- Fejl angiver filen og linjen: `@mything/client/main.lua:42: attempt to index a nil value`.

## Fejlfinding

| Konsolbesked | Betydning | Løsning |
|---|---|---|
| `Couldn't find resource mything` | Ingen mappe med en `fxmanifest.lua` under det navn | Tjek mappenavnet og indlejringen, og kør derefter `refresh`. |
| `Could not find dependency ox_lib for resource mything` | En afhængighed mangler eller er ikke startet | Installér den, og `ensure` den tidligere. |
| `attempt to index a nil value (global 'ESX')` (eller `QBCore`, `lib`) | Frameworket eller ox_lib blev indlæst efter resourcen eller er ikke deklareret i dens manifest | Ret startrækkefølgen; tjek, at resourcen er lavet til dit framework. |
| `No such export ... in resource ...` | Forkert resourcenavn eller version | Installér den version, README'en beder om. |
| `Table ... doesn't exist` | SQL'en blev ikke importeret | Importér resourcens `.sql`. |
| NUI forbliver blank | NUI-filer er ikke bygget eller mangler i `files` | Brug release-zip'en, ikke den rå kildekode. |

## Næste skridt

- [Tilføj køretøjer](vehicles.md), [kort](maps.md) eller [tøj](clothing.md).

<small>Kilder: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Set den 2026-12-13.</small>
