---
title: "Installer et framework"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 4
permalink: "/da/fivem/tutorials/framework.html"
description: "Et framework giver din server karakterer, jobs, penge og genstande. Vælg ét pr. server: ESX Legacy, QBCore eller Qbox (sammenlignet i…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Installer et framework

Et framework giver din server karakterer, jobs, penge og genstande. Vælg **ét** pr. server: [ESX Legacy](../frameworks/esx.md), [QBCore](../frameworks/qbcore.md) eller [Qbox](../frameworks/qbox.md) (sammenlignet i [Frameworksammenligning](../frameworks/comparison.md)). Den hurtigste og sikreste måde er en txAdmin-opskrift.

## Før du starter

- En server med txAdmin ([Windows](install-windows.md) eller [Linux](install-linux.md)).
- En MariaDB-database og bruger ([Opsæt databasen](database.md)).
- Din licensnøgle fra [Cfx Portal](https://portal.cfx.re/).

## 1. Med en txAdmin-opskrift (anbefalet)

1. Start en ny serverprofil i txAdmin (første start, eller *Settings* → *Master Actions* → nulstil, på en frisk installation).
2. Vælg **Popular Recipes** og frameworket: *ESX Legacy*, *QBCore Framework* eller *QBox Framework*.
3. Behold den foreslåede datamappe, og åbn **Recipe Deployer**.
4. Indsæt licensnøglen. Åbn databaseindstillingerne: host `localhost`, port `3306`, din databasebruger, adgangskode og databasenavn.
5. Klik på **Run Recipe**. Opskriften downloader resources, importerer SQL og skriver `server.cfg`.
6. Læs den genererede `server.cfg`, gem en kopi, og klik derefter på **Save & Run Server**.
7. På QBCore skal du lade den første start blive færdig: den installerer Node-pakker (yarn) én gang.

{: .tip }
**Tip:** En opskrift giver et sammenhængende sæt versioner, der starter i den rigtige rækkefølge. At genopbygge det samme i hånden er den største kilde til spørgsmål af typen "den starter ikke".

## 2. I hånden

Download de seneste releases fra GitHub (ikke den grønne knap *Code*, når der findes en release), læg dem i `resources/`, importér SQL-filerne, og start dem derefter i denne rækkefølge.

**ESX Legacy** (importér `es_extended.sql`, derefter hvert addons SQL):

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure ox_inventory
# then the [esx_addons] folder and your other resources
```

**QBCore** (importér `qbcore.sql`):

```cfg
ensure oxmysql
ensure qb-core
ensure [qb]
```

**Qbox** (OneSync og nyere ox_lib og ox_inventory kræves):

```cfg
setr inventory:framework "qbx"
ensure ox_lib
ensure qbx_core
ensure ox_target
ensure [ox]
ensure [qbx]
```

{: .warning }
**Advarsel:** Frameworket skal starte før hver resource, der bruger det, og oxmysql før frameworket. En resource, der startes for tidligt, fejler med fejl som `attempt to index a nil value (global 'ESX')`.

## 3. ox-resourcerne

De fleste moderne scripts bygger på Overextended-resourcerne, uanset framework (detaljer i [Resources](../resources.md) og [Biblioteker](../libraries.md)):

| Resource | Hvad den gør | Note |
|---|---|---|
| `ox_lib` | Delt UI- og hjælpebibliotek (menuer, notifikationer, callbacks, zoner) | Indlæs den i et manifest med `shared_script '@ox_lib/init.lua'` |
| `oxmysql` | Adgang til databasen | Starter først, kræver `mysql_connection_string` |
| `ox_inventory` | Inventar med pladser, genstande, butikker, depoter | Genstande i `ox_inventory/data/items.lua`; starter lige efter frameworket |
| `ox_target` | Målretning af interaktion ("tredje øje") | Starter før de scripts, der tilføjer targets |

## 4. Tjek

1. Følg med i konsollen under start: hver resourcelinje skal slutte uden røde fejl.
2. Opret forbindelse, opret en karakter, åbn inventaret.
3. Giv dig selv admin-rettigheder med ACE (se [Grundlæggende sikkerhed](security.md)).

## Fejlfinding

| Problem | Løsning |
|---|---|
| Opskriften fejler under download | Grænse for GitHub-forespørgsler eller netværksproblem: kør den igen lidt senere. |
| `Table 'fivem.users' doesn't exist` (ESX) eller `players` (QBCore) | Frameworkets SQL blev ikke importeret i den rigtige database. |
| Qbox nægter at starte | OneSync er slået fra, `inventory:framework` er ikke sat, eller ox_lib/ox_inventory er for gamle. |
| Inventaret er tomt, eller genstande mangler | ox_inventory startede før frameworket, eller genstanden er ikke defineret i `items.lua`. |
| Sort skærm ved oprettelse af karakter | En skin- eller multicharacter-resource fra et andet framework er blandet ind: brug opskriftens sæt. |

## Næste skridt

- [Installér en resource](resource.md).

<small>Kilder: [Cfx: frameworks](https://docs.fivem.net/docs/server-manual/frameworks/), [ESX: installation](https://documentation.esx-framework.org/legacy/installation), [QBCore: Windows installation](https://qbcore.org/docs/guides/windows-installation), [Qbox: installation](https://docs.qbox.re/installation), [Overextended documentation (ox_lib, ox_inventory, ox_target)](https://overextended.dev/). Set den 2026-12-13.</small>
