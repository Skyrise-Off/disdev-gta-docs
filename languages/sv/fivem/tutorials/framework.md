---
title: "Installera ett ramverk"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 4
permalink: "/sv/fivem/tutorials/framework.html"
description: "Ett framework ger din server karaktärer, jobb, pengar och föremål. Välj ett per server: ESX Legacy, QBCore eller Qbox (jämförda i Jämförelse av framework).…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installera ett ramverk

Ett framework ger din server karaktärer, jobb, pengar och föremål. Välj **ett** per server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) eller [Qbox](../frameworks/qbox.md) (jämförda i [Jämförelse av framework](../frameworks/comparison.md)). Det snabbaste och säkraste sättet är en txAdmin-recipe.

## Innan du börjar

- En server med txAdmin ([Windows](install-windows.md) eller [Linux](install-linux.md)).
- En MariaDB-databas och användare ([Ställ in databasen](database.md)).
- Din licensnyckel från [Cfx Portal](https://portal.cfx.re/).

## 1. Med en txAdmin-recipe (rekommenderas)

1. Starta en ny serverprofil i txAdmin (första starten, eller *Settings* → *Master Actions* → reset, på en ny installation).
2. Välj **Popular Recipes** och frameworket: *ESX Legacy*, *QBCore Framework* eller *QBox Framework*.
3. Behåll den föreslagna datamappen och öppna **Recipe Deployer**.
4. Klistra in licensnyckeln. Öppna databasalternativen: host `localhost`, port `3306`, din databasanvändare, ditt lösenord och databasnamn.
5. Klicka på **Run Recipe**. Receptet laddar ner resources, importerar SQL och skriver `server.cfg`.
6. Läs den genererade `server.cfg`, spara en kopia och klicka sedan på **Save & Run Server**.
7. På QBCore, låt den första starten bli klar: den installerar Node-paket (yarn) en gång.

{: .tip }
**Tips:** En recipe ger en sammanhängande uppsättning versioner som startar i rätt ordning. Att bygga om samma sak för hand är den främsta källan till frågor om att "det startar inte".

## 2. För hand

Ladda ner de senaste releaserna från GitHub (inte den gröna knappen *Code* när det finns en release), lägg dem i `resources/`, importera SQL-filerna och starta dem i den här ordningen.

**ESX Legacy** (importera `es_extended.sql`, sedan SQL för varje addon):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importera `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync och en ny ox_lib och ox_inventory krävs):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Varning:** Frameworket måste startas före varje resource som använder det, och oxmysql före frameworket. En resource som startas för tidigt fallerar med fel som `attempt to index a nil value (global 'ESX')`.

## 3. ox-resourcerna

De flesta moderna skript bygger på Overextended-resourcerna, oavsett framework (detaljer i [Resources](../resources.md) och [Bibliotek](../libraries.md)):

| Resource | Vad den gör | Anmärkning |
|---|---|---|
| `ox_lib` | Delat bibliotek för UI och verktyg (menyer, notiser, callbacks, zoner) | Ladda det i ett manifest med `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Databasåtkomst | Startar först, behöver `mysql_connection_string` |
| `ox_inventory` | Inventory med platser, föremål, butiker, stashes | Föremål i `ox_inventory/data/items.lua`; startar direkt efter frameworket |
| `ox_target` | Interaktionsmål ("third eye") | Startar före skripten som lägger till mål |

## 4. Kontrollera

1. Titta på konsolen under starten: varje resource-rad ska sluta utan röda fel.
2. Anslut, skapa en karaktär, öppna inventoryt.
3. Ge dig själv adminrättigheter med ACE (se [Grundläggande säkerhet](security.md)).

## Felsökning

| Problem | Åtgärd |
|---|---|
| Recipen fallerar vid nedladdning | GitHubs ratebegränsning eller nätverksproblem: kör den igen lite senare. |
| `Table 'fivem.users' doesn't exist` (ESX) eller `players` (QBCore) | Frameworkets SQL importerades inte till rätt databas. |
| Qbox vägrar starta | OneSync är av, `inventory:framework` är inte satt, eller ox_lib/ox_inventory är för gamla. |
| Inventoryt är tomt eller föremål saknas | ox_inventory startade före frameworket, eller föremålet är inte definierat i `items.lua`. |
| Svart skärm vid karaktärsskapande | En skin- eller multicharacter-resource från ett annat framework är inblandad: använd recipens uppsättning. |

## Nästa steg

- [Installera en resource](resource.md).

<small>Källor: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Hämtad 2026-12-13.</small>
