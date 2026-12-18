---
title: "Opdater serveren"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 11
permalink: "/da/fivem/tutorials/update.html"
description: "At holde en server opdateret handler om tre ting: serverprogrammet (artifacts, med txAdmin indeni), dine resources og den spilbuild, spillerne indlæser."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Opdater serveren

At holde en server opdateret handler om tre ting: serverprogrammet (artifacts, med txAdmin indeni), dine resources og den spilbuild, spillerne indlæser.

## Hvorfor det er vigtigt

- Cfx understøtter en **recommended**-artifact indtil seks uger efter den næste, en **latest** indtil to uger efter den næste.
- Forældede servere viser spillerne en advarsel om end-of-support (grå) eller end-of-life (rød). Ikke understøttede artifacts, der er ældre end tre måneder, kan ikke længere tilsluttes fra serverbrowseren.

## 1. Opdatér artifacts (og txAdmin)

txAdmin følger med i FXServer: når du opdaterer artifacts, opdateres txAdmin også.

1. Annoncér en genstart, og stop serveren (txAdmin → *Stop*).
2. **Tag backup** af artifacts-mappen (`server/`), din `txData/` og din database.
3. Download den nye **Latest Recommended**-build ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) eller [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Slet **indholdet** af `server/`, og udpak den nye build dér. På Linux: `rm -rf alpine run.sh` i den mappe, derefter `tar xf fx.tar.xz`.
5. Start serveren som før, og tjek konsollen og den version, txAdmin viser.

{: .warning }
**Advarsel:** Udskift kun artifacts-mappen. Dine resources, `server.cfg` og txAdmin-data ligger i `txData/` (eller din server-data-mappe) og må ikke slettes.

{: .tip }
**Tip:** Prøv en ny artifact på en testkopi først, især en *Latest Optional*. Hvis noget går i stykker, så sæt backuppen af `server/` tilbage: at gå tilbage er blot at bytte mapper.

## 2. Opdatér dine resources

1. Læs changelog eller release notes for hver resource, før du opdaterer: led efter **breaking changes**, nye afhængigheder og SQL-migreringer.
2. Hold dine egne ændringer ude af de oprindelige filer, når du kan (konfigurationsfiler, `editable`-filer), så en opdatering ikke overskriver dem.
3. Erstat mappen med den nye release, behold din konfiguration, og kør SQL-migreringen, hvis der er en.
4. Opdatér kernen først, i rækkefølge: oxmysql → ox_lib → framework → ox_inventory/ox_target → resten.
5. Genstart serveren, og læs konsollen.

{: .note }
**Bemærk:** Resources installeret med Git kan opdateres med `git pull` i deres mappe; tjek først for konflikter med dine lokale redigeringer.

## 3. Vælg spilbuilden

Spilbuilden afgør, hvilket DLC-indhold (køretøjer, tøj, interiører) der findes på din server. Den læses kun ved opstart:

```cfg
sv_enforceGameBuild 3889
```

1. Tjek, at dine resources understøtter den build, du vil have (kort og tøjpakker angiver ofte et minimum).
2. Ændr linjen, genstart hele serveren, opret forbindelse én gang: spillerne skifter build automatisk.
3. Efter et buildskifte skal du tjekke tilføjet tøj og alt, der gemmer tøjindeks.

Alle builds, aliasser og hvad hver tilføjer: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Fejlfinding

| Problem | Løsning |
|---|---|
| Serveren starter ikke efter en opdatering | Gendan den tidligere `server/`-mappe, og opdatér derefter den resource, der fejler (ofte en gammel, der bruger en fjernet funktion). |
| txAdmin beder om at blive sat op igen | Du slettede `txData/` eller ændrede dens placering: gendan den, eller start med den samme `txDataPath`. |
| SQL-fejl efter en resource-opdatering | En migrering blev ikke kørt: anvend resourcens SQL-opdatering. |
| Nye DLC-køretøjer spawner ikke | Spilbuilden er for lav: hæv `sv_enforceGameBuild`. |
| Spillere ser en end-of-life-advarsel | Artifacts er for gamle: opdatér dem (trin 1). |

<small>Kilder: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Set den 2026-12-13.</small>
