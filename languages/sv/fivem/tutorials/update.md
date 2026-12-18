---
title: "Uppdatera servern"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 11
permalink: "/sv/fivem/tutorials/update.html"
description: "Att hålla en server uppdaterad innebär tre saker: serverprogrammet (artifacts, med txAdmin inuti), dina resources och spelbygget som spelarna laddar."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Uppdatera servern

Att hålla en server uppdaterad innebär tre saker: serverprogrammet (artifacts, med txAdmin inuti), dina resources och spelbygget som spelarna laddar.

## Varför det spelar roll

- Cfx stöder en **recommended** artifact till sex veckor efter den nästa, och en **latest** till två veckor efter den nästa.
- Föråldrade servrar visar spelarna en varning om end-of-support (grå) eller end-of-life (röd). Artifacts utan stöd som är äldre än tre månader går inte längre att ansluta till från serverlistan.

## 1. Uppdatera artifacts (och txAdmin)

txAdmin följer med i FXServer: när du uppdaterar artifacts uppdateras även txAdmin.

1. Meddela en omstart och stoppa servern (txAdmin → *Stop*).
2. **Ta en säkerhetskopia** av artifactsmappen (`server/`), din `txData/` och din databas.
3. Ladda ner det nya bygget **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) eller [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Radera **innehållet** i `server/` och packa upp det nya bygget där. På Linux: `rm -rf alpine run.sh` i den mappen, sedan `tar xf fx.tar.xz`.
5. Starta servern som tidigare och kontrollera konsolen och versionen som txAdmin visar.

{: .warning }
**Varning:** Byt bara ut artifactsmappen. Dina resources, `server.cfg` och txAdmin-data ligger i `txData/` (eller din servers datamapp) och får inte raderas.

{: .tip }
**Tips:** Prova en ny artifact på en testkopia först, särskilt en *Latest Optional*. Om något går sönder, lägg tillbaka säkerhetskopian av `server/`: att gå tillbaka är bara att byta mappar.

## 2. Uppdatera dina resources

1. Läs changelog eller release notes för varje resource innan du uppdaterar: leta efter **breaking changes**, nya beroenden och SQL-migreringar.
2. Håll dina egna ändringar utanför originalfilerna när du kan (konfigurationsfiler, `editable`-filer), så att en uppdatering inte skriver över dem.
3. Byt ut mappen mot den nya releasen, behåll din konfiguration och kör SQL-migreringen om det finns en.
4. Uppdatera kärnan först, i ordning: oxmysql → ox_lib → framework → ox_inventory/ox_target → resten.
5. Starta om servern och läs konsolen.

{: .note }
**Obs:** Resources som installerats med Git kan uppdateras med `git pull` i sin mapp; kontrollera först om det finns konflikter med dina lokala ändringar.

## 3. Välj spelbygge

Spelbygget avgör vilket DLC-innehåll (fordon, kläder, interiörer) som finns på din server. Det läses bara vid start:

```cfg
sv_enforceGameBuild 3889
```

1. Kontrollera att dina resources stöder bygget du vill ha (kartor och klädpaket anger ofta ett minimum).
2. Ändra raden, starta om hela servern och anslut en gång: spelarna byter bygge automatiskt.
3. Efter en ändring av bygget, kontrollera tilläggskläder och allt som sparar klädindex.

Alla byggen, alias och vad var och en tillför: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Felsökning

| Problem | Åtgärd |
|---|---|
| Servern startar inte efter en uppdatering | Återställ den tidigare `server/`-mappen och uppdatera sedan resourcen som fallerar (ofta en gammal som använder en borttagen funktion). |
| txAdmin ber om att få ställas in på nytt | Du raderade `txData/` eller ändrade dess plats: återställ den eller starta med samma `txDataPath`. |
| SQL-fel efter en uppdatering av en resource | En migrering kördes inte: tillämpa resourcens SQL-uppdatering. |
| Nya DLC-fordon spawnar inte | Spelbygget är för lågt: höj `sv_enforceGameBuild`. |
| Spelare ser en end-of-life-varning | Artifacts är för gamla: uppdatera dem (steg 1). |

<small>Källor: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Hämtad 2026-12-13.</small>
