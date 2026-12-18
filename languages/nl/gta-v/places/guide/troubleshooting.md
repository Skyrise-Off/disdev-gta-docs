---
title: "Probleemoplossing"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 5
permalink: "/nl/gta-v/places/guide/troubleshooting.html"
description: "Als een interieur zwart, leeg, zonder vloer, flikkerend of \"door elkaar gehaald\" is, ligt de oorzaak bijna altijd in een korte lijst. Deze pagina geeft…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Probleemoplossing

Als een interieur zwart, leeg, zonder vloer, flikkerend of "door elkaar gehaald" is, ligt de oorzaak bijna altijd in een korte lijst. Deze pagina geeft eerst de symptoomtabel en daarna de controles in de volgorde waarin je de oorzaak het snelst vindt.

> Alleen oorzaken die we hebben geverifieerd in de gamedata, de FiveM-documentatie of draaiende code worden als feit gesteld. Oorzaken die aannemelijk maar onbevestigd zijn, zeggen **waarschijnlijk**. Hiaten zijn gemarkeerd met **nog niet geverifieerd**.

## Symptoomtabel

| Symptoom | Geverifieerde of waarschijnlijke oorzaak | Controle | Oplossing |
|---|---|---|---|
| Interieur is **zwart of leeg**, geen props | Gamebuild te oud voor dat pack | Client `GetGameBuildNumber()` tegen de packtabel (pagina 1) | Verhoog `sv_enforceGameBuild` tot minstens de build van het pack, of verberg het interieur op oudere builds |
| Idem | De IPL is nooit aangevraagd of is door een ander script verwijderd | `IsIplActive(name)` in de F8-console | Vraag hem aan; zoek wie hem verwijdert (zie "twee IPL-resources") |
| Idem | Interieur wordt nog gestreamd | `IsInteriorReady(interior)` is `false` | Wacht en probeer opnieuw. DisDev IPL probeert het om de 250 ms tot 20 s lang zolang de speler in de buurt is |
| Idem | Je zocht het interieur op bij de verkeerde coördinaat | `GetInteriorAtCoords` geeft `0` | Gebruik een punt midden in een kamer |
| Idem, alleen na een **gameupdate** | Een gehardcode interieur-id klopt niet meer | Zoek in je code naar numerieke id's | Zoek het id tijdens runtime op (waarschijnlijke oorzaak van dezelfde meldingen bij een andere loader, onderzoeksnotities van DisDev IPL, §2.6 punt 1; waarschijnlijk, niet bewezen) |
| Props of meubels **ontbreken**, kale muren | Entity sets niet toegepast, of toegepast voordat het interieur klaar was | `IsInteriorEntitySetActive(interior, set)` | Pas toe na `IsInteriorReady` en daarna één keer `RefreshInterior` |
| **Twee stijlen over elkaar** | Een exclusieve groep die half aan is gelaten | Lijst de actieve sets van de groep | Zet de andere uit (pagina 3) |
| **Verkeerde kleur** of geen tint | Set niet actief bij het kleuren, verkeerd type meegegeven of index buiten bereik | De setnaam is een string; de index ligt binnen het bereik van het interieur | Activeer, dan `SetInteriorEntitySetColor`, dan refresh |
| **Gat in de kaart**, vloer ontbreekt, gebouwen half aanwezig | De fix-IPL's van de basiskaart zijn niet geladen, of een "remove"-IPL is toegepast zonder zijn vervanger | Vergelijk met de basisfixlijst van een bekende loader (`gtav/base.lua`, waarvan het manifestcommentaar "Base IPLs to fix holes" zegt) | Laad de fix- en LOD-IPL's van het pack; houd verwijdering en vervanger samen (pagina 2) |
| **Dubbel gebouw**, dubbele props, oude gevel door de nieuwe heen | De IPL's van de oorspronkelijke toestand zijn nog geladen | `IsIplActive` voor elke IPL van de oude toestand | Verwijder de IPL's van de oude toestand (pagina 2, "Remove-IPL's") |
| Kapotte LOD's bij een villa | De "generic" IPL van de villa is nog geladen als je dichtbij bent | Afstand tot de villa | Verwijder hem binnen ongeveer 200 m, vraag hem daarbuiten weer aan (pagina 2) |
| **Gevel flikkert** of verbergt het interieur (agencies van The Contract) | Een gevelmodel bedekt het interieur en moet worden weggecullt | Je bent binnen en de gevel wordt nog getekend | `EnableExteriorCullModelThisFrame(model)` en `DisableOcclusionThisFrame()` elk frame, alleen terwijl je binnen bent (zie hieronder) |
| Geflikker na het wisselen van een stijl | **Waarschijnlijk:** `RefreshInterior` vaak aangeroepen, of een oude toestand nog geladen | Tel je aanroepen van `RefreshInterior` | Eén refresh per reeks; verwijder eerst de oude IPL |
| **Ontbrekende texturen**, witte of ongetextureerde props | **Nog niet geverifieerd:** niet genoeg geverifieerd bewijs om één oorzaak te noemen. Meldingen in de tracker van een loader gaan over LOD's en texturen na nieuwe builds (issues 123, 185, 187, 189, 192 van dat project, onderzoeksnotities van DisDev IPL, §2.7) | Is de IPL `*_lod` / `*_legacy_fixes` van het pack aanwezig? **Waarschijnlijk** | Laad de LOD- en fix-IPL's van het pack; test op de exacte build |
| Bord of naamscherm is **leeg** | Render target niet geregistreerd/gekoppeld, film niet geladen, of er wordt buiten het interieur getekend | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Volg recept 5 op pagina 4 |
| Archetype **DIFFERENT** in het debugpaneel van DisDev IPL | Een eigen MLO wordt op dezelfde plek gestreamd (zie hieronder) | Paneelregel `archetype <name> - DIFFERENT (custom MLO?)` | Laat één van de twee de plek beheren; DisDev IPL laat het interieur ongemoeid |
| **Twee IPL-resources** draaien | Beide laden en stileren dezelfde interieurs en maken elkaar ongedaan | Serverconsole, resourcelijst | Stop alles behalve één (zie hieronder) |
| Werkt op Legacy, niets op **Enhanced** | De inhoud zit niet in de Enhanced-build, of een bestand staat in `stream` | Detecteer het platform (pagina 1) | Lever bestanden voor alleen Enhanced mee in `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": een eigen MLO staat op een gameinterieur

Een kaartpack kan zijn eigen interieur precies streamen waar een gameinterieur staat. Dan geeft `GetInteriorAtCoords` **hun** handle terug, en het toepassen van de entity sets van de game daarop doet niets nuttigs (of breekt het).

DisDev IPL controleert het archetype van het gevonden interieur tegen het verwachte archetype:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Als de controle mislukt, laat de resource **dat interieur ongemoeid** en geeft terug wat hij daar had geladen (`client/apply.lua`: `isOurs`, `markConflict`). Als het archetype van een vermelding onbekend is, wordt de controle overgeslagen, zodat er nooit een vals alarm is.

Zo zie je het: het debugpaneel van DisDev IPL (standaard uit; `setr disdev_ipl_debug true` in `server.cfg`, daarna het commando `/ipldebug`, dat de ACE `command.ipldebug` nodig heeft) toont het id, het archetype, de hash, de actieve sets en de build, en voegt `DIFFERENT (custom MLO?)` toe als het archetype niet het verwachte is.

Om hetzelfde in je eigen script te doen, noteer je één keer de archetypehash van het gameinterieur (print `GetInteriorLocationAndNamehash` erin op een ongewijzigde server) en vergelijk je tijdens runtime. Je kunt een interieur ook op id overslaan met `Config.Disabled` in DisDev IPL.

Typische combinaties waarin dit gebeurt: een MLO van een politiebureau, autodealer of ziekenhuis die die van de basisgame vervangt. In de tracker van een loader staan veel van zulke meldingen (onderzoeksnotities van DisDev IPL, §2.7, "Conflits avec des MLO").

## Twee IPL-resources tegelijk

Twee resources die allebei IPL's aanvragen en verwijderen en entity sets voor dezelfde interieurs wisselen, maken elkaars werk ongedaan, in een volgorde die van de starttiming afhangt: de resultaten veranderen van de ene herstart op de andere.

- DisDev IPL controleert bij het starten en wanneer een resource start op deze exacte resourcenamen: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, en print een waarschuwing `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Hij stopt ze **niet**, en een hernoemde map wordt niet gedetecteerd. Alleen de naam `bob74_ipl` is als resource geverifieerd; de andere namen komen uit lijsten van de community en moeten nog worden gecontroleerd (onderzoeksnotities van DisDev IPL, §2.8).
- **Doe:** draai precies één IPL-loader. Haal de andere uit `server.cfg` (`ensure`) en herstart.
- Een resource die **afhangt** van de andere loader (een in de lijst wordt beschreven als uitbreiding van `bob74_ipl`) kun je niet zomaar stoppen; lees eerst zijn eigen notities.
- Geen IPL-loader, maar verwant: elk script dat `RemoveIpl` aanroept voor namen die jij ook aanvraagt.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) vertelt of een andere resource draait (`started`, `starting`).

## Build te oud

Op een client met een oudere build bestaat een interieur van een nieuwer pack mogelijk helemaal niet. DisDev IPL vergelijkt de `minBuild` van het interieur met de build (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) en:

- doet niets voor dat interieur (geen half geladen toestand, geen Lua-fout);
- meldt één keer in de serverconsole: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- toont het als niet beschikbaar met de reden `needs_build` (`ListInteriors` en `GetInterior` geven dat terug).

Oplossing: zet `sv_enforceGameBuild <build>` in `server.cfg` (alleen bij het opstarten, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) en herstart.

## Gevelculling (agencies van The Contract en vergelijkbaar)

Als een gevelmodel een interieur bedekt, meld je dat elk frame aan de renderer terwijl de speler binnen is:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Laat dat draaien in een thread die **alleen bestaat terwijl de speler binnen is** in dat interieur (pagina 4, recept 3). DisDev IPL gebruikt hiervoor per catalogusvermelding een tag `exteriorCull:<model>`. Een andere loader draait dezelfde lus met `Wait(0)` zolang de speler op de plek is, en dat is het deel dat je moet vermijden.

> **Nog niet geverifieerd:** de gevelmodelnamen per agency staan in `data/mpsecurity.json` van DisDev IPL; we hebben ze hier niet opgesomd omdat ze alleen voor die DLC gelden.

## Snelle diagnosevolgorde

1. Is de build hoog genoeg? (client `GetGameBuildNumber()`)
2. Is de IPL actief? (`IsIplActive`)
3. Krijg je een interieur? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Is het het juiste interieur? (`GetInteriorLocationAndNamehash`, vergelijk de hash)
5. Staan de sets aan? (`IsInteriorEntitySetActive`)
6. Verandert een andere resource het? (resourcelijst; één loader)

## Veelgemaakte fouten

- **De sets debuggen voordat je hebt gecontroleerd dat het interieur het juiste is.**
- **Aannemen dat het probleem op elke client hetzelfde is.** Legacy- en Enhanced-clients, en clients op verschillende builds, kunnen verschillen.
- **Een conflict "oplossen" door alles twee keer te laden.** Stop in plaats daarvan een van de twee resources.
- **De fout het zwijgen opleggen in plaats van de build te controleren.** Een ontbrekend pack is een configuratiefeit, geen bug in het script.
- **De debugtool aan laten staan** in productie; die van DisDev IPL staat standaard uit en kost niets als hij uit staat.

## Bronnen

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Bron van DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Ontwerpnotities van DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, alleen gelezen): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
