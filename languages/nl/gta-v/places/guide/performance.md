---
title: "Prestaties en goede praktijk"
parent: "Ontwikkelaarsgids"
grand_parent: "Locaties"
nav_order: 6
permalink: "/nl/gta-v/places/guide/performance.html"
description: "Een interieurscript moet niets kosten als niemand bij een interieur is, weinig als iemand dat wel is, en de wereld achterlaten zoals hij was als het stopt.…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Prestaties en goede praktijk

Een interieurscript moet niets kosten als niemand bij een interieur is, weinig als iemand dat wel is, en de wereld achterlaten zoals hij was als het stopt. Deze pagina somt de regels op, elk met het codepatroon dat erbij hoort.

> De getallen hieronder komen uit de eigen ontwerpdoelen van DisDev IPL en uit een offline benchmark van zijn watchertik, niet uit een gepubliceerde meting in de game. De `resmon`-cijfers in de game moeten nog worden gemeten (**nog niet geverifieerd**, vermeld in de ontwerpnotities van DisDev IPL). Gebruik `resmon` op je eigen server om het te bevestigen.

## De regels

### 1. Geen kosten in rust

De standaardtoestand van een interieurscript is slapen. Een lus die elk frame wakker wordt om te vragen "ben ik bij iets in de buurt?" is de gebruikelijke oorzaak van een dure resource.

- **Geen `Wait(0)` tenzij dat frame iets wordt getekend.** Een bord tekenen, een gevel cullen en vergelijkbare natives per frame zijn legitiem; positiecontroles niet.
- **Slaap lang als je ver weg bent.** DisDev IPL slaapt 1500 ms als er geen interieur binnen de 9 rastercellen (elk 256 m) rond de speler ligt en leest alleen die cellen (`client/watcher.lua`). Een offline benchmark van die tik mat ongeveer 0,006 ms per tik, dus ongeveer 0,00 ms in `resmon` (`AUDIT-PERF.md`).
- **Slaap alleen korter terwijl er iets laadt**: 250 ms bij een interieur dat de game nog niet klaar heeft geladen, hooguit 20 s, daarna terug naar rust.
- **Helemaal geen lus als er niets is geconfigureerd.** Een bordthread start alleen als een bordtekst is ingesteld; de cullingthread bestaat alleen voor vermeldingen die hem nodig hebben.

### 2. Werk per frame alleen binnen

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Zonder die controle blijft een lus die alleen op afstand is begrensd tekenen terwijl de speler binnen de straal op straat staat (pagina 4, recept 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Pas het verschil toe, refresh één keer

- Vergelijk de doeltoestand met `IsInteriorEntitySetActive` en wijzig alleen wat verschilt (pagina 3).
- Eén `RefreshInterior(interior)` per reeks, en geen als er niets is veranderd.
- Bundel serverschrijfacties: hooguit één state bag-schrijfactie per tik of per 250 ms, hoeveel wijzigingen er ook waren (pagina 4, recept 2).
- Een aanroep die niets verandert, moet direct terugkeren en niets publiceren (de API van DisDev IPL negeert een aanroep die niets verandert; README).

### 4. Laad niet wat de speler niet kan zien

- Houd verre scènes standaard uit (North Yankton, het eiland Cayo Perico: `northyankton = false`, `cayoperico = false` in `config.lua`).
- Vraag entity sets, tinten en timecycles **alleen aan als de speler in de buurt is** (de IPL's zelf worden vroeg aangevraagd en door de game op afstand gestreamd; sets worden toegepast bij het naderen). Dit is het ontwerp van `client/watcher.lua` en `client/apply.lua`.
- Sla interieurs over die de build niet kan tonen (pagina 1). Vraag nooit een ontbrekend pack aan.

### 5. Laad uit en geef dingen terug

Alles wat je registreert, moet bij het verlaten of bij het stoppen van de resource worden teruggegeven.

| Wat je nam | Geef terug met |
|---|---|
| Een render target | `ReleaseNamedRendertarget(name)`, alleen als je hem zelf hebt geregistreerd, en als zijn laatste gebruiker stopt (pagina 4) |
| Een scaleform-film | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Een model dat je hebt aangevraagd | `SetModelAsNoLongerNeeded(hash)` |
| Een object dat je hebt gemaakt | `DeleteObject` / verwijderen in `onResourceStop` |
| Een IPL die je hebt verwijderd (een "oude toestand") | Opnieuw `RequestIpl(name)` als je toestand wordt uitgezet (`client/apply.lua`: `removedIpls`) |
| Een IPL die je hebt aangevraagd | `RemoveIpl(name)` als hij niet meer nodig is, en alleen namen die je zelf hebt aangevraagd |
| Een thread | Een `stop`-vlag die de thread leest; zet hem bij het verlaten |
| Een wereldvlag die voor een plek is gezet | De omgekeerde vlag (de minimap van het eiland en van de proloog in DisDev IPL staan alleen aan terwijl de speler in de buurt is en gaan daarna uit, `client/specials.lua`) |

Maak je wijzigingen ongedaan bij het stoppen van de resource (`onResourceStop`): DisDev IPL stopt zijn borden en geeft terug wat het heeft veranderd (`Watcher.stop`, `Signage.stopAll`).

> **Nog niet geverifieerd:** of de game zelf een interieur uitlaadt en opnieuw laadt als de speler weggaat, is in onze bronnen niet gedocumenteerd. DisDev IPL gaat ervan uit dat het kan ("the game may unload it") en past opnieuw toe bij terugkeer. Doe hetzelfde en cache de toestand van entity sets niet over een bezoek heen.

### 6. Persistentie

De **server** beheert de gekozen toestand, de **client** toont hem alleen.

- Sla de keuze aan de serverkant op: DisDev IPL gebruikt de key-valuestore van de resource, één key per gewijzigd interieur, begrensd in grootte (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Voor een kleine toestand is geen SQL nodig; gebruik je database als de toestand bij een speler of pand hoort.
- Valideer wat je terugleest: onbekende id's en ongeldige waarden worden genegeerd, slechte keys verwijderd (`Persist.readAll`).
- Sla **niet** bij elke wijziging in een burst op. Debounce, of sla alleen keys op die van de standaard afwijken.
- Een client bepaalt nooit de opgeslagen toestand.

### 7. Wees een goede buur

- **Eén IPL-loader per server** (pagina 5).
- **Raak IPL's die je niet hebt aangevraagd niet aan.** Houd je eigen set bij.
- **Geen gamebestanden in je resource.** DisDev IPL levert geen Rockstar-bestand mee: IPL's, interieurs en entity sets worden op naam uit de eigen game van de speler geladen.
- **Maak tests geen onderdeel van de uitgeleverde client**; houd de debugtool standaard uit en kosteloos als hij uit staat (DisDev IPL: er draait geen thread als `disdev_ipl_debug` uit staat).
- **Documenteer elke naam die je gebruikt** (IPL, set, archetype) met de build die erbij hoort, zodat de volgende ontwikkelaar niet hoeft te raden.

## Meten

- `resmon true` in de F8-console opent de resourcemonitor (gebruik `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); de client moet in developermodus staan). Kijk naar de CPU-kolom van je resource terwijl je op straat staat, bij de deur en binnen.
- Test een burst (40 stijlwijzigingen achter elkaar) om te zien wat de wijzigingen kosten, niet alleen de stabiele toestand. Dit is het plan dat de prestatie-audit van DisDev IPL voorschrijft.

> **Nog niet geverifieerd:** het auditplan gebruikt ook het commando `profiler` voor een overzicht op functieniveau. Dat commando staat niet in onze lokale FiveM-documentatie en wordt hier dus niet beschreven; controleer de officiële documentatie voordat je het toevoegt.

## Veelgemaakte fouten

- **`Wait(0)` om de positie te detecteren.** Poll langzaam en begrens werk per frame.
- **Elk interieur van de catalogus elke tik controleren** in plaats van de cellen rond de speler.
- **Een refresh per set** in plaats van per reeks.
- **De volledige toestand opnieuw laden telkens als de speler beweegt.** Pas het verschil toe.
- **Een render target, film, model of thread laten lekken** als de speler weggaat of de resource stopt.
- **IPL's verwijderen die je niet hebt aangevraagd** om "op te ruimen".
- **De opgeslagen toestand vanaf de client schrijven** of bij elke toetsaanslag opslaan.
- **Waarden bewaren die alleen tijdens runtime bestaan** (handles, thread-id's). Bewaar alleen namen en keuzes.

## Bronnen

- Bron van DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Ontwerpnotities van DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
