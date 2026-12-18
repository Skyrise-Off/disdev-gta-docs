---
title: "IPL’s laden en verwijderen"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 2
permalink: "/nl/gta-v/places/guide/loading-ipls.html"
description: "Een IPL wordt op naam geladen, vanaf de client, met drie natives. Het lastige is niet de aanroep: het is weten welke IPL's bij elkaar horen, welke je moet…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPL’s laden en verwijderen

Een IPL wordt op naam geladen, vanaf de client, met drie natives. Het lastige is niet de aanroep: het is weten welke IPL's bij elkaar horen, welke je moet verwijderen en hoe je voorkomt dat meerdere scripts elkaars werk ongedaan maken. Deze pagina behandelt de natives, de volgorde, de "remove"-IPL's die voorkomen dat oude gebouwen doorschemeren en wat de eigen scripts van de game ons vertellen.

## De drie natives

| Native | Signatuur | Kant | Bestand |
|---|---|---|---|
| `RequestIpl` | `RequestIpl(iplName)` | client | [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74) |
| `RemoveIpl` | `RemoveIpl(iplName)` | client | [`RemoveIpl`](https://docs.fivem.net/natives/?_0xEE6C5AD3ECE0A82D) |
| `IsIplActive` | `IsIplActive(iplName) -> boolean` | client | [`IsIplActive`](https://docs.fivem.net/natives/?_0x88A741E44A2B3495) |

De kant (alleen client) komt uit de onderzoekstabel met natives van DisDev IPL, gecontroleerd tegen de nativedatabase (ontwerpnotities van DisDev IPL, §5; de nativedatabase). De pagina's in `natives-gta` geven alleen de namen en één voorbeeld, dus het gedrag hieronder is wat draaiende loaders doen.

```lua
-- client
RequestIpl('ex_dt1_02_office_02b')
if IsIplActive('ex_dt1_02_office_02b') then
    RemoveIpl('ex_dt1_02_office_02b')
end
```

De IPL-naam hierboven is de "rijke" stijl van het Arcadius-kantoor in `data/mpexecutive.json` van DisDev IPL.

Dingen die de natives **niet** voor je doen:

- De IPL-lijst staat niet in de documentatie: je haalt namen uit datadumps. DisDev IPL levert 895 aanspreekbare IPL-namen (ontwerpnotities van DisDev IPL, §7.6) mee in zijn catalogus.
- De IPL bestaat alleen als de game van de speler de DLC heeft. Op een oudere build doet de aanvraag niets nuttigs, dus laat hem afhangen van de build (pagina 1).
- Beide loaders die we lazen roepen bij het starten van de client `RequestIpl` aan voor elke benodigde IPL en laten de game ze op afstand streamen. Het commentaar van DisDev IPL: "requested for every enabled interior at start and after each change (the game streams them by distance)" (`client/apply.lua`).

## Volgorde en afhankelijkheden

De natives nemen telkens één naam en bieden geen volgordegarantie tussen de plaatsing van het interieur en de gevel. Wat de code die we lazen doet:

1. **Vraag alle IPL's van de gewenste toestand in één keer aan** (een tabel met namen) en laat de game daarna streamen. Geen van beide loaders had een `Wait` tussen de aanroepen nodig.
2. **Vraag een toestand aan en raak dan het interieur aan.** Entity sets en tinten kunnen alleen worden ingesteld op een interieur dat bestaat en klaar is. Controleer `IsInteriorReady(interior)` voordat je ze toepast (pagina 3).
3. **Verwijder eerst en vraag dan de vervanger aan** wanneer twee toestanden elkaar uitsluiten (zie hieronder), zodat de oude plaatsing nooit samen met de nieuwe zichtbaar is.

> **Nog niet geverifieerd:** geen bron die we hebben zegt of `RequestIpl` direct gevolgd door een interieurnative in hetzelfde frame kan mislukken. Beide loaders vermijden dat door te wachten op `IsInteriorReady`. Doe hetzelfde.

### Toestandloosheid: houd bij wat je hebt geladen

`IsIplActive` is goedkoop en de gangbare helper is:

```lua
local function enableIpl(name, on)
    if on then
        if not IsIplActive(name) then RequestIpl(name) end
    else
        if IsIplActive(name) then RemoveIpl(name) end
    end
end
```

Dit is de helper van de loader die de meeste servers gebruiken (`lib/common.lua`, functie `EnableIpl`). DisDev IPL houdt een eigen tabel bij van wat het heeft aangevraagd en roept `RemoveIpl` alleen aan voor namen die het zelf heeft aangevraagd, plus de expliciete "remove"-lijsten die hierna worden beschreven. De reden: als twee resources de wereld delen, breekt "verwijder alles wat op het mijne lijkt" de andere.

> **Nog niet geverifieerd:** of herhaalde `RequestIpl`-aanroepen voor een al geladen IPL onschadelijk zijn, is niet gedocumenteerd. Vermijd ze.

## Remove-IPL's: oude gebouwen, dubbelingen en gaten

Sommige kaartupdates vervangen een gebouw. De nieuwe toestand is één IPL en de oude toestand bestaat uit andere IPL's die **verwijderd** moeten worden, anders krijg je overlappende geometrie (dubbelingen), geflikker of het oude interieur zichtbaar door het nieuwe heen.

Een geverifieerd voorbeeld uit de DisDev-catalogus (`data/basegame.json`, vermelding `world.fix.fibfountain`):

```json
"ipls": { "base": ["dt1_05_hc_remove"], "remove": ["dt1_05_hc_end", "dt1_05_hc_req"] }
```

Betekenis: vraag de "remove"-plaatsing aan en haal de twee IPL's van de bouwplaats weg. Een groter voorbeeld (`data/mp2025_02.json`, vermelding `mansions.villa.vinewood`) vraagt de nieuwe villa en haar LOD's aan en verwijdert het oorspronkelijke landhuis, de oorspronkelijke props, de oorspronkelijke hekken, de luiken en de oorspronkelijke wegen:

```
remove: apa_ch2_04_mansion_original, apa_ch2_04_props_original, apa_ch2_04_mansion_railings_m,
        apa_ch2_04_mansion_shutters, hei_ch1_roads_original
```

De regels die DisDev IPL toepast (`client/apply.lua`, `Apply.iplPlan` en `Apply.syncIpls`):

- een IPL die door een actieve toestand wordt gewenst, wordt nooit door een andere verwijderd (gewenst wint);
- een IPL in `remove` wordt alleen verwijderd zolang zijn interieur actief is en wordt weer **aangevraagd** zodra het interieur wordt uitgezet;
- de IPL's van de andere exclusieve toestanden van dezelfde plek worden verwijderd als ze geladen zijn (`exclusiveWith`), zodat een plek nooit twee toestanden tegelijk heeft.

### De "generic" IPL-wissel (LOD-gaten)

Sommige villa's hebben een "generic" IPL die moet worden verwijderd zolang de speler dichtbij is, anders gaan de LOD's kapot. Een loader verwijdert hem als de speler binnen 200 m is en vraagt hem weer aan daarbuiten. Dit is een met de hand geschreven regel (`client/specials.lua`, tag `mansionGenericSwap`; de andere loader heeft dezelfde regel in `lib/observers/mansionCullHandler.lua`, met een poll om de 1000 ms). Hij wordt alleen op een trage tik gecontroleerd, niet elk frame.

## Wat de eigen scripts van de game doen

We lazen gedecompileerde gamescripts alleen voor feiten (er wordt geen code gekopieerd). Geverifieerde feiten die voor het laden relevant zijn:

- De gamescripts die interieurs draaien (bijvoorbeeld `am_mp_biker_warehouse` voor biker-labs) schakelen **entity sets** op het interieur en voegen timecycles voor kamers toe; de groeistadia van de cannabisplanten zijn **cumulatief** (stadium 1, dan 1 en 2, dan 1 tot 3) (ontwerpnotities van DisDev IPL, §6.1, uit de FiveM-documentatie).
- De game tekent de namen van organisaties en clubs met scaleform-films op render targets (pagina 4), in scripts zoals `am_mp_property_int` (kop van `client/signage.lua`).

> **Nog niet geverifieerd:** welke IPL's het freemode-script aan het begin van een sessie aanvraagt of verwijdert, en in welke volgorde. We hebben die lijst niet uit de gedecompileerde scripts gehaald (de bestanden zijn heel groot; zie onderzoeksnotities van DisDev IPL, §1 "Limite de cette session"). Vertrouw niet op een bewering hierover zolang hij niet is gelezen.

## Veelgemaakte fouten

- **Twee resources die dezelfde IPL's laden** (een klassieke loader plus je eigen). Ze vechten: de ene verwijdert wat de andere aanvraagt. Draai één IPL-resource (pagina 5).
- **Een IPL verwijderen die je niet hebt aangevraagd**, waardoor je een andere resource of de eigen fix-IPL's van de kaart breekt.
- **De remove-lijst van een vervanging vergeten**, waarna je een dubbel gebouw ziet of de oorspronkelijke gevel door de nieuwe heen.
- **Een IPL aanvragen op een build die hem niet heeft**, waarna je een "leeg" interieur debugt (pagina 5).
- **Een exclusieve toestand niet teruggeven**: een kantoorstijl wisselen door alleen de nieuwe IPL aan te vragen laat de oude geladen. Verwijder eerst de IPL van de oude stijl.
- **Alles laden voor elke speler**, ook verre scènes (North Yankton, het eiland Cayo Perico). DisDev IPL houdt die standaard uit (`config.lua`: `northyankton = false`, `cayoperico = false`).

## Bronnen

- [`RequestIpl`](https://docs.fivem.net/natives/?_0x41B4893843BBDB74), `RemoveIpl.md`, `IsIplActive.md`
- [`IsInteriorReady`](https://docs.fivem.net/natives/?_0x6726BDCCC1932F0E)
- Ontwerpnotities van DisDev IPL
- Bron van DisDev IPL: `client/apply.lua`, `client/specials.lua`, `data/basegame.json`, `data/mp2025_02.json`, het catalogusformaat van DisDev IPL
- `bob74_ipl` (MIT, alleen gelezen): `lib/common.lua`, `lib/observers/mansionCullHandler.lua`
- de FiveM-documentatie
