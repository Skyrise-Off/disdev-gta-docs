---
title: "Ydeevne og god praksis"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 6
permalink: "/da/gta-v/places/guide/performance.html"
description: "Et interiørscript bør ikke koste noget, når ingen er nær et interiør, lidt, når nogen er, og efterlade verdenen, som det fandt den, når det stopper. Denne…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Ydeevne og god praksis

Et interiørscript bør ikke koste noget, når ingen er nær et interiør, lidt, når nogen er, og efterlade verdenen, som det fandt den, når det stopper. Denne side lister reglerne, hver med det kodemønster, der følger den.

> Tallene nedenfor kommer fra DisDev IPL's egne designmål og et offline-benchmark af dens watcher-tick, ikke fra en offentliggjort måling i spillet. Tallene fra `resmon` i spillet mangler stadig (**endnu ikke verificeret**, opført i DisDev IPL-designnoter). Brug `resmon` på din egen server til at bekræfte.

## Reglerne

### 1. Ingen omkostning i hvile

Standardtilstanden for et interiørscript er at sove. En løkke, der vågner hver frame for at spørge "er jeg tæt på noget?", er den sædvanlige årsag til en dyr resource.

- **Ingen `Wait(0)`, medmindre noget tegnes den frame.** At tegne et skilt, culle en facade og lignende natives pr. frame er legitimt; positionstjek er det ikke.
- **Sov længe, når du er langt væk.** DisDev IPL sover 1500 ms, når intet interiør er inden for de 9 gitterceller (256 m hver) omkring spilleren, og læser kun de celler (`client/watcher.lua`). Et offline-benchmark af det tick målte omkring 0,006 ms pr. tick, dvs. omkring 0,00 ms i `resmon` (`AUDIT-PERF.md`).
- **Sov kortere kun, mens noget indlæses**: 250 ms nær et interiør, spillet ikke er færdigt med at indlæse, i højst 20 s, derefter tilbage til hvile.
- **Ingen løkke overhovedet, når intet er konfigureret.** En skilttråd starter kun, hvis en skilttekst er sat; culling-tråden findes kun for poster, der har brug for den.

### 2. Arbejde pr. frame kun indenfor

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

Uden det tjek bliver en løkke, der kun styres af afstand, ved med at tegne, mens spilleren står på gaden inden for radius (side 4, opskrift 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Anvend forskellen, opdater én gang

- Sammenlign måltilstanden med `IsInteriorEntitySetActive`, og ændr kun det, der afviger (side 3).
- Ét `RefreshInterior(interior)` pr. batch, og ingen, når intet er ændret.
- Saml serverskrivninger: én skrivning til state baggen pr. tick eller højst pr. 250 ms, uanset hvor mange ændringer der skete (side 4, opskrift 2).
- Et kald, der ikke ændrer noget, skal returnere med det samme og ikke publicere noget (DisDev IPL's API ignorerer et kald, der ikke ændrer noget; README).

### 4. Indlæs ikke det, spilleren ikke kan se

- Hold fjerne scener slået fra som standard (North Yankton, øen Cayo Perico: `northyankton = false`, `cayoperico = false` i `config.lua`).
- Bed om entity sets, farvetoner og timecycles **kun, når spilleren er tæt på** (selve IPL'erne anmodes om tidligt og streames af spillet efter afstand; sets anvendes ved tilnærmelse). Det er designet i `client/watcher.lua` og `client/apply.lua`.
- Spring interiører over, som builden ikke kan vise (side 1). Bed aldrig om en manglende pakke.

### 5. Aflæs og giv tilbage

Alt, du registrerer, skal gives tilbage ved exit eller når resourcen stopper.

| Det du tog | Giv tilbage med |
|---|---|
| Et render target | `ReleaseNamedRendertarget(name)`, kun hvis du registrerede det, og når dets sidste bruger stopper (side 4) |
| En scaleform-film | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| En model, du anmodede om | `SetModelAsNoLongerNeeded(hash)` |
| Et objekt, du oprettede | `DeleteObject` / slet i `onResourceStop` |
| En IPL, du fjernede (en "gammel tilstand") | `RequestIpl(name)` igen, når din tilstand slås fra (`client/apply.lua`: `removedIpls`) |
| En IPL, du anmodede om | `RemoveIpl(name)`, når den ikke længere ønskes, og kun navne, du selv anmodede om |
| En tråd | Et `stop`-flag, tråden læser; sæt det ved exit |
| Et verdensflag sat for et sted | Det omvendte flag (DisDev IPL's ø- og prolog-minikort slås kun til, mens spilleren er tæt på, og slås fra bagefter, `client/specials.lua`) |

Når resourcen stopper, så fortryd dine ændringer (`onResourceStop`): DisDev IPL stopper sine skilte og giver tilbage, hvad den ændrede (`Watcher.stop`, `Signage.stopAll`).

> **Endnu ikke verificeret:** om spillet selv aflæser og genindlæser et interiør, når spilleren forlader det, er ikke dokumenteret i vores kilder. DisDev IPL antager, at det kan ("the game may unload it"), og anvender igen ved tilbagekomst. Gør det samme, og cache ikke entity set-tilstand på tværs af et besøg.

### 6. Persistens

**Serveren** ejer den valgte tilstand, **clienten** viser den kun.

- Gem valget på serversiden: DisDev IPL bruger resourcens key-value-lager, én nøgle pr. ændret interiør, begrænset i størrelse (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Ingen SQL nødvendig til en lille tilstand; brug din database, hvis tilstanden hører til en spiller eller en ejendom.
- Valider det, du læser tilbage: ukendte id'er og ugyldige værdier ignoreres, dårlige nøgler slettes (`Persist.readAll`).
- Gem **ikke** ved hver ændring i et udbrud. Debounce, eller gem kun nøgler, der afviger fra standard.
- En client bestemmer aldrig den gemte tilstand.

### 7. Vær en god nabo

- **Én IPL-loader pr. server** (side 5).
- **Rør ikke ved IPL'er, du ikke anmodede om.** Hold styr på dit eget sæt.
- **Ingen spilfiler i din resource.** DisDev IPL leverer ingen Rockstar-fil: IPL'er, interiører og entity sets indlæses ved navn fra spillerens eget spil.
- **Gør ikke test til en del af den leverede client**; hold debugværktøjet slået fra som standard og uden omkostning, når det er slået fra (DisDev IPL: ingen tråd kører, når `disdev_ipl_debug` er slået fra).
- **Dokumentér hvert navn, du bruger** (IPL, set, archetype) med den build, det kræver, så den næste udvikler ikke gætter.

## Måling

- `resmon true` i F8-konsollen åbner resource-monitoren (brug `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); den kræver, at clienten er i udviklertilstand). Se på CPU-kolonnen for din resource, mens du står på gaden, ved døren og indenfor.
- Test et udbrud (40 stilskift i træk) for at se, hvad ændringerne koster, ikke kun den stabile tilstand. Det er den plan, DisDev IPL's ydelsesaudit foreskriver.

> **Endnu ikke verificeret:** auditplanen bruger også kommandoen `profiler` til et overblik på funktionsniveau. Den kommando findes ikke i vores lokale FiveM-dokumentation, så den er ikke beskrevet her; tjek den officielle dokumentation, før du tilføjer den.

## Almindelige fejl

- **`Wait(0)` til at registrere position.** Poll langsomt, og styr arbejde pr. frame.
- **At tjekke alle katalogets interiører hvert tick** i stedet for cellerne omkring spilleren.
- **En opdatering pr. set** i stedet for pr. batch.
- **At genindlæse hele tilstanden, hver gang spilleren bevæger sig.** Anvend forskellen.
- **At lække et render target, en film, en model eller en tråd**, når spilleren forlader stedet, eller resourcen stopper.
- **At fjerne IPL'er, du ikke anmodede om**, for at "rydde op".
- **At skrive den gemte tilstand fra clienten** eller gemme ved hvert tastetryk.
- **At gemme værdier, der kun findes under kørsel** (handles, tråd-id'er). Gem kun navne og valg.

## Kilder

- DisDev IPL-kilde: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- DisDev IPL-designnoter (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
