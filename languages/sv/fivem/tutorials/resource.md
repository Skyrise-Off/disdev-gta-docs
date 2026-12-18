---
title: "Installera en resurs"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 5
permalink: "/sv/fivem/tutorials/resource.html"
description: "En resource är en mapp med en fxmanifest.lua (se Resourcens struktur). Att installera en betyder: lägg mappen på rätt plats, starta den efter det den…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installera en resurs

En resource är en mapp med en `fxmanifest.lua` (se [Resourcens struktur](../basics/resource-structure.md)). Att installera en betyder: lägg mappen på rätt plats, starta den efter det den behöver och läs konsolen.

## 1. Lägg mappen på plats

1. Ladda ner resourcen. Ta en **release**-zip när författaren publicerar en: källkoden i repositoryt kan behöva byggas (NUI) eller vara nyare än dokumentationen.
2. Packa upp den. Mappen som innehåller `fxmanifest.lua` är resourcen; dess namn är resourcens namn.
3. Byt namn på mappen vid behov: `mything-main` måste bli `mything` när README eller andra resources hänvisar till `mything`.
4. Flytta den till `resources/`, gärna i en kategorimapp inom hakparenteser:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Varning:** Lägg inte mappen i två nivåer (`resources/mything/mything/fxmanifest.lua`): servern ser då inget manifest och resourcen finns inte.

## 2. Läs beroendena

Öppna `fxmanifest.lua` och README. Leta efter:

- `dependencies { ... }` eller `dependency '...'`: resources som måste köras först (`ox_lib`, `oxmysql`, ett framework);
- `'@ox_lib/init.lua'` eller `'@oxmysql/lib/MySQL.lua'` i skriptlistorna: samma sak;
- en `.sql`-fil att importera ([Ställ in databasen](database.md), steg 4);
- föremål att lägga till i ditt inventory, en `config.lua` att fylla i.

## 3. Lägg till den i server.cfg

Lägg till en `ensure`-rad **efter** dess beroenden:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` startar varje resource i en kategorimapp, i alfabetisk ordning. Ange resources som beror på varandra en och en när ordningen spelar roll.

## 4. Starta den utan att starta om allt

I serverkonsolen eller txAdmins *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` får servern att läsa nya eller ändrade manifest; `ensure` startar resourcen, eller startar om den när den redan körs (`restart mything` gör samma sak för en som körs, `stop mything` stoppar den).

{: .tip }
**Tips:** Om du ändrar `fxmanifest.lua`, lägger till filer eller streamade assets behövs `refresh` och sedan en omstart av resourcen. Spelare kan behöva ansluta på nytt för att se nya streamade modeller.

## 5. Läs felen

- **Serverkonsolen** (eller txAdmin): fel i serverskript, SQL-fel, saknade beroenden.
- **Klientkonsolen**: tryck på **F8** i spelet för fel i klientskript och NUI.
- Felen anger fil och rad: `@mything/client/main.lua:42: attempt to index a nil value`.

## Felsökning

| Konsolmeddelande | Betydelse | Åtgärd |
|---|---|---|
| `Couldn't find resource mything` | Ingen mapp med en `fxmanifest.lua` under det namnet | Kontrollera mappnamnet och nivåerna, sedan `refresh`. |
| `Could not find dependency ox_lib for resource mything` | Ett beroende saknas eller är inte startat | Installera det och använd `ensure` för det tidigare. |
| `attempt to index a nil value (global 'ESX')` (eller `QBCore`, `lib`) | Frameworket eller ox_lib laddades efter resourcen, eller är inte deklarerat i dess manifest | Rätta startordningen; kontrollera att resourcen är gjord för ditt framework. |
| `No such export ... in resource ...` | Fel resourcenamn eller version | Installera den version som README anger. |
| `Table ... doesn't exist` | SQL-filen importerades inte | Importera resourcens `.sql`. |
| NUI förblir tomt | NUI-filerna är inte byggda eller saknas i `files` | Använd release-zipen, inte råkällkoden. |

## Nästa steg

- [Lägg till fordon](vehicles.md), [kartor](maps.md) eller [kläder](clothing.md).

<small>Källor: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Hämtad 2026-12-13.</small>
