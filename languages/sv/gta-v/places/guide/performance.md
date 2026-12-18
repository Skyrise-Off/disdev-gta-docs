---
title: "Prestanda och god praxis"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 6
permalink: "/sv/gta-v/places/guide/performance.html"
description: "Ett interiörskript ska inte kosta något när ingen är nära en interiör, lite när någon är det, och lämna världen som den var när det stoppas. Den här sidan…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Prestanda och god praxis

Ett interiörskript ska inte kosta något när ingen är nära en interiör, lite när någon är det, och lämna världen som den var när det stoppas. Den här sidan listar reglerna, var och en med kodmönstret som följer den.

> Siffrorna nedan kommer från DisDev IPL:s egna designmål och ett offlinebenchmark av bevakarens tick, inte från en publicerad mätning i spelet. Siffrorna för `resmon` i spelet återstår att ta (**inte verifierat än**, listat i designanteckningarna för DisDev IPL). Använd `resmon` på din egen server för att bekräfta.

## Reglerna

### 1. Noll kostnad i viloläge

Standardtillståndet för ett interiörskript är att sova. En loop som vaknar varje frame för att fråga "är jag nära något?" är den vanliga orsaken till en dyr resource.

- **Ingen `Wait(0)` om inte något ritas den framen.** Att rita en skylt, culla en fasad och liknande natives per frame är legitima; positionskontroller är det inte.
- **Sov länge när du är långt borta.** DisDev IPL sover 1500 ms när ingen interiör finns inom de 9 rutnätscellerna (256 m vardera) runt spelaren, och läser bara de cellerna (`client/watcher.lua`). Ett offlinebenchmark av den ticken mätte cirka 0,006 ms per tick, alltså cirka 0,00 ms i `resmon` (`AUDIT-PERF.md`).
- **Sov kortare bara medan något laddas**: 250 ms nära en interiör som spelet inte har laddat klart, i högst 20 s, sedan tillbaka till vila.
- **Ingen loop alls när inget är konfigurerat.** En skylttråd startar bara om en skylttext är satt; cullingtråden finns bara för poster som behöver den.

### 2. Arbete per frame bara när man är inomhus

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

Utan den kontrollen fortsätter en loop som bara styrs av avstånd att rita medan spelaren står på gatan inom radien (sida 4, recept 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Tillämpa skillnaden, uppdatera en gång

- Jämför måltillståndet med `IsInteriorEntitySetActive` och ändra bara det som skiljer sig (sida 3).
- Ett `RefreshInterior(interior)` per omgång, och inget när inget har ändrats.
- Samla skrivningar på servern: högst en skrivning av state bag per tick eller per 250 ms, oavsett hur många ändringar som skedde (sida 4, recept 2).
- Ett anrop som inte ändrar något ska returnera direkt och inte publicera något (DisDev IPL:s API ignorerar ett anrop som inte ändrar något; README).

### 4. Ladda inte det spelaren inte kan se

- Håll avlägsna scener avstängda som standard (North Yankton, ön Cayo Perico: `northyankton = false`, `cayoperico = false` i `config.lua`).
- Be om entity sets, nyanser och timecycles **bara när spelaren är nära** (själva IPL:erna begärs tidigt och strömmas av spelet efter avstånd; seten tillämpas vid närmande). Det är designen i `client/watcher.lua` och `client/apply.lua`.
- Hoppa över interiörer som bygget inte kan visa (sida 1). Be aldrig om ett paket som saknas.

### 5. Avlasta och lämna tillbaka

Allt du registrerar måste lämnas tillbaka vid avslut eller när resourcen stoppas.

| Du tog | Lämna tillbaka med |
|---|---|
| Ett render target | `ReleaseNamedRendertarget(name)`, bara om du registrerade det, och när dess sista användare slutar (sida 4) |
| En scaleform-film | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| En modell du begärde | `SetModelAsNoLongerNeeded(hash)` |
| Ett objekt du skapade | `DeleteObject` / ta bort i `onResourceStop` |
| En IPL du tog bort (ett "gammalt tillstånd") | `RequestIpl(name)` igen när ditt tillstånd stängs av (`client/apply.lua`: `removedIpls`) |
| En IPL du begärde | `RemoveIpl(name)` när den inte längre önskas, och bara namn du begärde |
| En tråd | En `stop`-flagga som tråden läser; sätt den vid avslut |
| En världsflagga satt för en plats | Den omvända flaggan (DisDev IPL:s minikarta för ön och prologen slås på bara medan spelaren är nära och av efteråt, `client/specials.lua`) |

När resourcen stoppas, ångra dina ändringar (`onResourceStop`): DisDev IPL stoppar sina skyltar och lämnar tillbaka det den ändrade (`Watcher.stop`, `Signage.stopAll`).

> **Inte verifierat än:** om spelet självt avlastar och laddar om en interiör när spelaren lämnar den är inte dokumenterat i våra källor. DisDev IPL antar att det kan ske ("the game may unload it") och tillämpar på nytt vid återkomst. Gör likadant, och cacha inte tillståndet för entity sets över ett besök.

### 6. Persistens

**Servern** äger det valda tillståndet, **klienten** visar det bara.

- Spara valet på serversidan: DisDev IPL använder resourcens key-value-lagring, en nyckel per ändrad interiör, begränsad i storlek (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Ingen SQL behövs för ett litet tillstånd; använd din databas om tillståndet hör till en spelare eller en fastighet.
- Validera det du läser tillbaka: okända id och ogiltiga värden ignoreras, felaktiga nycklar tas bort (`Persist.readAll`).
- Spara **inte** vid varje ändring i en följd. Debounce, eller spara bara nycklar som skiljer sig från standard.
- En klient avgör aldrig det sparade tillståndet.

### 7. Var en bra granne

- **En IPL-loader per server** (sida 5).
- **Rör inte IPL:er du inte begärde.** Håll reda på din egen uppsättning.
- **Inga spelfiler i din resource.** DisDev IPL levererar ingen Rockstar-fil: IPL:er, interiörer och entity sets laddas med namn från spelarens eget spel.
- **Gör inte tester till en del av den levererade klienten**; håll debugverktyget avstängt som standard och kostnadsfritt när det är av (DisDev IPL: ingen tråd körs när `disdev_ipl_debug` är av).
- **Dokumentera varje namn du använder** (IPL, set, archetype) med bygget det kräver, så att nästa utvecklare slipper gissa.

## Mätning

- `resmon true` i F8-konsolen öppnar resursövervakaren (användning `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); den kräver att klienten är i utvecklarläge). Titta på CPU-kolumnen för din resource när du står på gatan, vid dörren och inomhus.
- Testa en följd (40 stilbyten i rad) för att se vad ändringarna kostar, inte bara jämnt tillstånd. Det är planen som DisDev IPL:s prestandagranskning föreskriver.

> **Inte verifierat än:** granskningsplanen använder också kommandot `profiler` för en vy på funktionsnivå. Det kommandot finns inte i våra lokala FiveM-dokument, så det beskrivs inte här; kontrollera de officiella dokumenten innan du lägger till det.

## Vanliga misstag

- **`Wait(0)` för att känna av position.** Avläs långsamt och styr arbete per frame.
- **Att kontrollera varje interiör i katalogen varje tick** i stället för cellerna runt spelaren.
- **En refresh per set** i stället för per omgång.
- **Att ladda om hela tillståndet varje gång spelaren rör sig.** Tillämpa skillnaden.
- **Att läcka ett render target, en film, en modell eller en tråd** när spelaren lämnar eller resourcen stoppas.
- **Att ta bort IPL:er du inte begärde** för att "städa".
- **Att skriva det sparade tillståndet från klienten** eller spara vid varje tangenttryckning.
- **Att spara värden som bara gäller under körning** (handtag, tråd-id). Spara bara namn och val.

## Källor

- Källkod för DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Designanteckningar för DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
