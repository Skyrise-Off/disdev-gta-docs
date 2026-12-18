---
title: "De server bijwerken"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 11
permalink: "/nl/fivem/tutorials/update.html"
description: "Een server up-to-date houden betekent drie dingen: het serverprogramma (artifacts, met txAdmin erin), je resources en de gamebuild die spelers laden."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# De server bijwerken

Een server up-to-date houden betekent drie dingen: het serverprogramma (artifacts, met txAdmin erin), je resources en de gamebuild die spelers laden.

## Waarom het ertoe doet

- Cfx ondersteunt een **recommended** artifact tot zes weken nadat het volgende uitkomt, en een **latest** artifact tot twee weken nadat het volgende uitkomt.
- Verouderde servers tonen spelers een waarschuwing voor einde van ondersteuning (grijs) of einde van levensduur (rood). Niet-ondersteunde artifacts die ouder zijn dan drie maanden, kunnen niet meer worden gejoind vanuit de serverbrowser.

## 1. De artifacts (en txAdmin) bijwerken

txAdmin zit in FXServer: het bijwerken van de artifacts werkt ook txAdmin bij.

1. Kondig een herstart aan en stop de server (txAdmin → *Stop*).
2. Maak een **back-up** van de artifactsmap (`server/`), je `txData/` en je database.
3. Download de nieuwe **Latest Recommended**-build ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) of [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Verwijder de **inhoud** van `server/` en pak de nieuwe build erin uit. Op Linux: `rm -rf alpine run.sh` in die map, daarna `tar xf fx.tar.xz`.
5. Start de server zoals eerst en controleer de console en de versie die txAdmin toont.

{: .warning }
**Let op:** Vervang alleen de artifactsmap. Je resources, `server.cfg` en txAdmin-gegevens staan in `txData/` (of je servergegevensmap) en mogen niet worden verwijderd.

{: .tip }
**Tip:** Probeer een nieuw artifact eerst op een testkopie, vooral een *Latest Optional*. Als er iets kapotgaat, zet je de back-up van `server/` terug: teruggaan is gewoon mappen verwisselen.

## 2. Je resources bijwerken

1. Lees de changelog of releasenotes van elke resource voordat je bijwerkt: zoek naar **breaking changes**, nieuwe afhankelijkheden en SQL-migraties.
2. Houd je eigen wijzigingen buiten de originele bestanden als het kan (configbestanden, `editable`-bestanden), zodat een update ze niet overschrijft.
3. Vervang de map door de nieuwe release, behoud je config en voer de SQL-migratie uit als die er is.
4. Werk eerst de kern bij, in volgorde: oxmysql → ox_lib → framework → ox_inventory/ox_target → de rest.
5. Herstart de server en lees de console.

{: .note }
**Opmerking:** Resources die met Git zijn geïnstalleerd, kun je bijwerken met `git pull` in hun map; controleer eerst op conflicten met je lokale wijzigingen.

## 3. De gamebuild kiezen

De gamebuild bepaalt welke DLC-inhoud (voertuigen, kleding, interieurs) er op je server bestaat. Hij wordt alleen bij het opstarten gelezen:

```cfg
sv_enforceGameBuild 3889
```

1. Controleer of je resources de gewenste build ondersteunen (kaarten en kledingpacks noemen vaak een minimum).
2. Wijzig de regel, herstart de hele server, verbind één keer: spelers schakelen automatisch over naar de nieuwe build.
3. Controleer na een buildwijziging de add-onkleding en alles wat kledingindexen opslaat.

Alle builds, aliassen en wat elk toevoegt: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| Server start niet na een update | Zet de vorige map `server/` terug en werk daarna de resource bij die faalt (vaak een oude die een verwijderde functie gebruikt). |
| txAdmin vraagt om opnieuw in te stellen | Je hebt `txData/` verwijderd of de locatie veranderd: zet hem terug of start met dezelfde `txDataPath`. |
| SQL-fouten na een resource-update | Een migratie is niet uitgevoerd: pas de SQL-update van de resource toe. |
| Nieuwe DLC-voertuigen spawnen niet | De gamebuild is te laag: verhoog `sv_enforceGameBuild`. |
| Spelers zien een waarschuwing over einde van levensduur | De artifacts zijn te oud: werk ze bij (stap 1). |

<small>Bronnen: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Geraadpleegd op 2026-12-13.</small>
