---
title: "Felsökning"
parent: "Utvecklarguide"
grand_parent: "Platser"
nav_order: 5
permalink: "/sv/gta-v/places/guide/troubleshooting.html"
description: "När en interiör är svart, tom, saknar golv, flimrar eller är \"ihopblandad\" beror det nästan alltid på något i en kort lista. Den här sidan ger först…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Felsökning

När en interiör är svart, tom, saknar golv, flimrar eller är "ihopblandad" beror det nästan alltid på något i en kort lista. Den här sidan ger först symptomtabellen och sedan kontrollerna i den ordning som hittar orsaken snabbast.

> Bara orsaker som vi verifierat i speldatan, FiveM-dokumentationen eller körande kod anges som fakta. Orsaker som är rimliga men obekräftade säger **sannolikt**. Luckor markeras **inte verifierat än**.

## Symptomtabell

| Symtom | Verifierad eller sannolik orsak | Kontroll | Åtgärd |
|---|---|---|---|
| Interiören är **svart eller tom**, inga props | Spelets bygge är för gammalt för det paketet | Klientens `GetGameBuildNumber()` mot paketstabellen (sida 1) | Höj `sv_enforceGameBuild` till minst paketets bygge, eller dölj interiören på äldre byggen |
| Samma | IPL:en begärdes aldrig, eller togs bort av ett annat skript | `IsIplActive(name)` i F8-konsolen | Begär den; hitta vem som tar bort den (se "två IPL-resources") |
| Samma | Interiören strömmas fortfarande in | `IsInteriorReady(interior)` är `false` | Vänta och försök igen. DisDev IPL försöker igen var 250:e ms i upp till 20 s medan spelaren är nära |
| Samma | Du slog upp interiören vid fel koordinat | `GetInteriorAtCoords` returnerar `0` | Använd en punkt mitt i ett rum |
| Samma, bara efter en **speluppdatering** | Ett hårdkodat interior id matchar inte längre | Sök efter numeriska id i din kod | Slå upp id:t under körning (sannolik orsak till samma rapporter i en annan loader, undersökningsanteckningar för DisDev IPL, §2.6 punkt 1; sannolik, inte bevisad) |
| Props eller möbler **saknas**, väggarna är kala | Entity sets har inte tillämpats, eller tillämpades innan interiören var redo | `IsInteriorEntitySetActive(interior, set)` | Tillämpa efter `IsInteriorReady`, sedan `RefreshInterior` en gång |
| **Två stilar ovanpå varandra** | En uteslutande grupp lämnades halvt på | Lista de aktiva seten i gruppen | Stäng av de andra (sida 3) |
| **Fel färg** eller ingen nyans | Setet var inte aktivt när det färgades, fel typ skickades, eller indexet är utanför intervallet | Setnamnet är en sträng; indexet ligger inom interiörens intervall | Aktivera, sedan `SetInteriorEntitySetColor`, sedan refresh |
| **Hål i kartan**, golv saknas, byggnader halvt på plats | Baskartans fix-IPL:er är inte laddade, eller en "remove"-IPL tillämpades utan sin ersättare | Jämför med bas-fixlistan i en känd loader (`gtav/base.lua`, vars manifestkommentar säger "Base IPLs to fix holes") | Ladda paketets fix- och LOD-IPL:er; håll remove och ersättare ihop (sida 2) |
| **Dubbel byggnad**, duplicerade props, gammal fasad genom den nya | IPL:erna för det ursprungliga tillståndet är fortfarande laddade | `IsIplActive` för varje IPL i det gamla tillståndet | Ta bort det gamla tillståndets IPL:er (sida 2, "Remove-IPL:er") |
| Trasiga LOD:er nära en villa | Villans "generic"-IPL är fortfarande laddad när du är nära | Avstånd till villan | Ta bort den inom cirka 200 m, begär tillbaka den bortom det (sida 2) |
| **Fasaden flimrar** eller döljer interiören (The Contract-byråerna) | En fasadmodell täcker interiören och måste culla bort | Du är inomhus och fasaden ritas fortfarande | `EnableExteriorCullModelThisFrame(model)` och `DisableOcclusionThisFrame()` varje frame, bara medan du är inomhus (se nedan) |
| Flimmer efter byte av stil | **Sannolikt:** `RefreshInterior` anropad många gånger, eller ett gammalt tillstånd fortfarande laddat | Räkna dina anrop till `RefreshInterior` | En refresh per omgång; ta bort den gamla IPL:en först |
| **Saknade texturer**, vita eller otexturerade props | **Inte verifierat än:** inte tillräckligt med verifierade belägg för att peka ut en orsak. Rapporter i en loaders ärendehantering rör LOD:er och texturer efter nya byggen (ärende 123, 185, 187, 189, 192 i det projektet, undersökningsanteckningar för DisDev IPL, §2.7) | Finns paketets `*_lod` / `*_legacy_fixes`-IPL? **Sannolikt** | Ladda paketets LOD- och fix-IPL:er; testa på exakt rätt bygge |
| Skylt eller namnskärm är **tom** | Render target inte registrerat/länkat, filmen inte laddad, eller ritningen sker utanför interiören | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Följ recept 5 på sida 4 |
| Archetype **DIFFERENT** i DisDev IPL:s debugpanel | En egen MLO streamas på samma plats (se nedan) | Panelrad `archetype <name> - DIFFERENT (custom MLO?)` | Låt en av dem äga platsen; DisDev IPL lämnar interiören orörd |
| **Två IPL-resources** körs | Båda laddar och stilsätter samma interiörer och upphäver varandra | Serverkonsol, resourcelista | Stoppa alla utom en (se nedan) |
| Fungerar på Legacy, ingenting på **Enhanced** | Innehållet finns inte i Enhanced-bygget, eller en fil ligger i `stream` | Känn av plattformen (sida 1) | Leverera filer enbart för Enhanced i `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": en egen MLO ligger på en spelinteriör

Ett kartpaket kan streama sin egen interiör exakt där en spelinteriör finns. Då returnerar `GetInteriorAtCoords` **deras** handtag, och att tillämpa spelets entity sets på den gör ingen nytta (eller förstör den).

DisDev IPL kontrollerar archetype för interiören den hittade mot den den förväntar sig:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

När kontrollen misslyckas **lämnar resourcen den interiören orörd** och lämnar tillbaka det den laddade där (`client/apply.lua`: `isOurs`, `markConflict`). Om archetype för en post är okänd hoppas kontrollen över, så det blir aldrig falsk alarm.

Så ser du det: DisDev IPL:s debugpanel (avstängd som standard; `setr disdev_ipl_debug true` i `server.cfg`, sedan kommandot `/ipldebug`, som kräver ACE `command.ipldebug`) skriver ut id, archetype, hash, aktiva set och bygge, och lägger till `DIFFERENT (custom MLO?)` när archetype inte är den förväntade.

För att göra detsamma i ditt eget skript, notera archetype-hashen för spelets interiör en gång (skriv ut `GetInteriorLocationAndNamehash` inne i den på en omodifierad server) och jämför under körning. Du kan också hoppa över en interiör med id via `Config.Disabled` i DisDev IPL.

Typiska kombinationer där det här händer: en MLO för en polisstation, bilhandlare eller ett sjukhus som ersätter basspelets. En loaders ärendehantering har många sådana rapporter (undersökningsanteckningar för DisDev IPL, §2.7, "Conflits avec des MLO").

## Två IPL-resources samtidigt

Två resources som båda begär och tar bort IPL:er och byter entity sets för samma interiörer upphäver varandras arbete, i en ordning som beror på starttidpunkten: resultaten ändras från en omstart till nästa.

- DisDev IPL kontrollerar, vid start och när någon resource startar, om dessa exakta resourcenamn finns: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, och skriver ut en varning `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Den stoppar dem **inte**, och en omdöpt mapp upptäcks inte. Bara namnet `bob74_ipl` har verifierats som en resource; de andra namnen är hämtade från listor i communityn och behöver kontrolleras igen (undersökningsanteckningar för DisDev IPL, §2.8).
- **Gör så här:** kör exakt en IPL-loader. Ta bort den andra från `server.cfg` (`ensure`) och starta om.
- En resource som **beror på** den andra loadern (en i listan beskrivs som ett tillägg till `bob74_ipl`) kan inte bara stoppas; läs dess egna anteckningar först.
- Inte en IPL-loader, men relaterat: alla skript som anropar `RemoveIpl` för namn som du också begär.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) talar om för dig om en annan resource körs (`started`, `starting`).

## Bygget är för gammalt

På en klient med ett äldre bygge kanske en interiör från ett nyare paket inte finns alls. DisDev IPL jämför interiörens `minBuild` med bygget (klient: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) och:

- gör ingenting för den interiören (inget halvladdat tillstånd, inget Lua-fel);
- rapporterar en gång i serverkonsolen: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- listar den som otillgänglig med orsaken `needs_build` (`ListInteriors` och `GetInterior` returnerar den).

Åtgärd: sätt `sv_enforceGameBuild <build>` i `server.cfg` (bara vid start, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) och starta om.

## Fasadculling (The Contract-byråerna och liknande)

När en fasadmodell täcker en interiör, tala om det för renderaren varje frame medan spelaren är inomhus:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Kör det i en tråd som finns **bara medan spelaren är inomhus** i den interiören (sida 4, recept 3). DisDev IPL använder en tagg `exteriorCull:<model>` per katalogpost för detta. En annan loader kör samma loop med `Wait(0)` så länge spelaren är på platsen, vilket är det du bör undvika.

> **Inte verifierat än:** fasadmodellernas namn per byrå finns i DisDev IPL:s `data/mpsecurity.json`; vi listade dem inte här eftersom de bara gäller för den DLC:n.

## Snabb diagnostisk ordning

1. Är bygget tillräckligt högt? (klientens `GetGameBuildNumber()`)
2. Är IPL:en aktiv? (`IsIplActive`)
3. Får du en interiör? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Är det rätt interiör? (`GetInteriorLocationAndNamehash`, jämför hashen)
5. Är seten på? (`IsInteriorEntitySetActive`)
6. Ändrar en annan resource den? (resourcelistan; bara en loader)

## Vanliga misstag

- **Att felsöka seten innan du kontrollerat att interiören är den rätta.**
- **Att anta att problemet är detsamma på varje klient.** Legacy- och Enhanced-klienter, och klienter på olika byggen, kan skilja sig åt.
- **Att "lösa" en konflikt genom att ladda allt två gånger.** Stoppa en av de två resourcerna i stället.
- **Att tysta felet i stället för att kontrollera bygget.** Ett saknat paket är ett konfigurationsfaktum, inte en bugg i skriptet.
- **Att lämna debugverktyget på** i produktion; DisDev IPL:s är avstängt som standard och kostar ingenting när det är av.

## Källor

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Källkod för DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Designanteckningar för DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, endast läst): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
