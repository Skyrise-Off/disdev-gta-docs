---
title: "Fejlfinding"
parent: "Udviklerguide"
grand_parent: "Steder"
nav_order: 5
permalink: "/da/gta-v/places/guide/troubleshooting.html"
description: "Når et interiør er sort, tomt, mangler et gulv, flimrer eller er \"blandet sammen\", er årsagen næsten altid på en kort liste. Denne side giver først…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Fejlfinding

Når et interiør er sort, tomt, mangler et gulv, flimrer eller er "blandet sammen", er årsagen næsten altid på en kort liste. Denne side giver først symptomtabellen og derefter tjekkene i den rækkefølge, der finder årsagen hurtigst.

> Kun årsager, vi har verificeret i spildataene, FiveM-dokumentationen eller kørende kode, angives som fakta. Årsager, der er sandsynlige, men ubekræftede, siger **sandsynligvis**. Huller er markeret **endnu ikke verificeret**.

## Symptomtabel

| Symptom | Verificeret eller sandsynlig årsag | Tjek | Løsning |
|---|---|---|---|
| Interiøret er **sort eller tomt**, ingen props | Spilbuilden er for gammel til den pakke | Client `GetGameBuildNumber()` mod pakketabellen (side 1) | Hæv `sv_enforceGameBuild` til mindst pakkens build, eller skjul interiøret på ældre builds |
| Samme | IPL'en blev aldrig anmodet om, eller blev fjernet af et andet script | `IsIplActive(name)` i F8-konsollen | Anmod om den; find ud af, hvem der fjerner den (se "to IPL-resources") |
| Samme | Interiøret streames stadig | `IsInteriorReady(interior)` er `false` | Vent og prøv igen. DisDev IPL prøver igen hvert 250. ms i op til 20 s, mens spilleren er i nærheden |
| Samme | Du slog interiøret op på den forkerte koordinat | `GetInteriorAtCoords` returnerer `0` | Brug et punkt midt i et rum |
| Samme, kun efter en **spilopdatering** | Et hardcoded interiør-id passer ikke længere | Søg efter numeriske id'er i din kode | Slå id'et op under kørsel (sandsynlig årsag til de samme rapporter i en anden loader, DisDev IPL-undersøgelsesnoter, §2.6 punkt 1; sandsynlig, ikke bevist) |
| Props eller møbler **mangler**, nøgne vægge | Entity sets ikke anvendt, eller anvendt før interiøret var klart | `IsInteriorEntitySetActive(interior, set)` | Anvend efter `IsInteriorReady`, og kald derefter `RefreshInterior` én gang |
| **To stilarter oven på hinanden** | En udelukkende gruppe blev efterladt halvt slået til | List de aktive sets i gruppen | Slå de andre fra (side 3) |
| **Forkert farve** eller ingen farvetone | Sættet var ikke aktivt, da det blev farvet, forkert type givet, eller indekset uden for intervallet | Set-navnet er en streng; indekset ligger inden for interiørets interval | Aktivér, derefter `SetInteriorEntitySetColor`, derefter opdater |
| **Hul i kortet**, manglende gulv, bygninger kun halvt der | Kortets rettelses-IPL'er er ikke indlæst, eller en "remove"-IPL blev anvendt uden sin erstatning | Sammenlign med grundrettelseslisten i en kendt loader (`gtav/base.lua`, hvis manifestkommentar siger "Base IPLs to fix holes") | Indlæs pakkens rettelses- og LOD-IPL'er; hold remove og erstatning sammen (side 2) |
| **Dobbelt bygning**, duplikerede props, gammel facade igennem den nye | Den oprindelige tilstands IPL'er er stadig indlæst | `IsIplActive` for hver IPL i den gamle tilstand | Fjern den gamle tilstands IPL'er (side 2, "Remove-IPL'er") |
| Ødelagte LOD'er nær en villa | Villaens "generic"-IPL er stadig indlæst, når du er tæt på | Afstand til villaen | Fjern den inden for ca. 200 m, anmod om den igen længere væk (side 2) |
| **Facaden flimrer** eller skjuler interiøret (The Contract-bureauerne) | En facademodel dækker interiøret og skal culles | Du er indenfor, og facaden tegnes stadig | `EnableExteriorCullModelThisFrame(model)` og `DisableOcclusionThisFrame()` hver frame, kun mens du er indenfor (se nedenfor) |
| Flimmer efter skift af stil | **Sandsynligvis:** `RefreshInterior` kaldt mange gange, eller en gammel tilstand stadig indlæst | Tæl dine kald til `RefreshInterior` | Én opdatering pr. batch; fjern den gamle IPL først |
| **Manglende teksturer**, hvide eller utekstureret props | **Endnu ikke verificeret:** ikke nok verificeret belæg til at udpege én årsag. Rapporter i en loaders tracker handler om LOD'er og teksturer efter nye builds (issue 123, 185, 187, 189, 192 i det projekt, DisDev IPL-undersøgelsesnoter, §2.7) | Er pakkens `*_lod` / `*_legacy_fixes`-IPL til stede? **Sandsynligvis** | Indlæs pakkens LOD- og rettelses-IPL'er; test på den præcise build |
| Skilt eller navneskærm er **blank** | Render target ikke registreret/koblet, filmen ikke indlæst, eller tegningen sker uden for interiøret | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Følg opskrift 5 på side 4 |
| Archetype **DIFFERENT** i DisDev IPL's debugpanel | En brugerdefineret MLO streames samme sted (se nedenfor) | Panellinjen `archetype <name> - DIFFERENT (custom MLO?)` | Lad én af dem eje stedet; DisDev IPL lader interiøret være urørt |
| **To IPL-resources** kører | Begge indlæser og stiler de samme interiører og ophæver hinanden | Serverkonsol, resourceliste | Stop alle på nær én (se nedenfor) |
| Virker på Legacy, intet på **Enhanced** | Indholdet findes ikke i Enhanced-builden, eller en fil ligger i `stream` | Registrér platformen (side 1) | Lever filer kun til Enhanced i `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetype "DIFFERENT": en brugerdefineret MLO ligger på et spilinteriør

En kortpakke kan streame sit eget interiør præcis, hvor et spilinteriør er. Så returnerer `GetInteriorAtCoords` **deres** handle, og at anvende spillets entity sets på det gør intet nyttigt (eller ødelægger det).

DisDev IPL kontrollerer archetype for det interiør, den fandt, mod den, den forventer:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Når tjekket fejler, **lader resourcen interiøret være urørt** og giver det tilbage, den indlæste dér (`client/apply.lua`: `isOurs`, `markConflict`). Hvis en posts archetype er ukendt, springes tjekket over, så der aldrig er falsk alarm.

Sådan ser du det: DisDev IPL's debugpanel (slået fra som standard; `setr disdev_ipl_debug true` i `server.cfg`, derefter kommandoen `/ipldebug`, som kræver ACE `command.ipldebug`) udskriver id, archetype, hash, aktive sets og build og tilføjer `DIFFERENT (custom MLO?)`, når archetype ikke er den forventede.

For at gøre det samme i dit eget script skal du notere spilinteriørets archetype-hash én gang (udskriv `GetInteriorLocationAndNamehash` inde i det på en umodificeret server) og sammenligne under kørsel. Du kan også springe et interiør over via id med `Config.Disabled` i DisDev IPL.

Typiske opsætninger, hvor det sker: en MLO til politistation, bilforhandler eller hospital, der erstatter grundspillets. En loaders tracker har mange sådanne rapporter (DisDev IPL-undersøgelsesnoter, §2.7, "Conflits avec des MLO").

## To IPL-resources på én gang

To resources, der begge anmoder om og fjerner IPL'er og skifter entity sets for de samme interiører, ophæver hinandens arbejde i en rækkefølge, der afhænger af starttidspunktet: resultatet ændrer sig fra genstart til genstart.

- DisDev IPL tjekker ved start og når en resource starter efter disse præcise resourcenavne: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, og udskriver en advarsel `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Den stopper dem **ikke**, og en omdøbt mappe registreres ikke. Kun navnet `bob74_ipl` er verificeret som en resource; de andre navne er noteret fra fællesskabets lister og skal stadig tjekkes igen (DisDev IPL-undersøgelsesnoter, §2.8).
- **Gør:** kør præcis én IPL-loader. Fjern den anden fra `server.cfg` (`ensure`), og genstart.
- En resource, der **afhænger** af den anden loader (én på listen beskrives som en udvidelse af `bob74_ipl`), kan ikke bare stoppes; læs dens egne noter først.
- Ikke en IPL-loader, men relateret: ethvert script, der kalder `RemoveIpl` for navne, du også anmoder om.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) fortæller, om en anden resource kører (`started`, `starting`).

## Build for gammel

På en client med en ældre build findes et interiør fra en nyere pakke måske slet ikke. DisDev IPL sammenligner interiørets `minBuild` med builden (client: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) og:

- gør intet for det interiør (ingen halvt indlæst tilstand, ingen Lua-fejl);
- rapporterer én gang i serverkonsollen: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- opfører det som utilgængeligt med årsagen `needs_build` (`ListInteriors` og `GetInterior` returnerer den).

Løsning: sæt `sv_enforceGameBuild <build>` i `server.cfg` (kun ved opstart, "can not be changed at runtime", [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) og genstart.

## Facade-culling (The Contract-bureauerne og lignende)

Når en facademodel dækker et interiør, så fortæl rendereren, hver frame, mens spilleren er indenfor:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Kør det i en tråd, der **kun findes, mens spilleren er indenfor** i det interiør (side 4, opskrift 3). DisDev IPL bruger et tag `exteriorCull:<model>` pr. katalogpost til dette. En anden loader kører den samme løkke med `Wait(0)`, så længe spilleren er på stedet, hvilket er den del, du skal undgå.

> **Endnu ikke verificeret:** facademodellernes navne for hvert bureau står i DisDev IPL's `data/mpsecurity.json`; vi har ikke listet dem her, fordi de kun gælder for den DLC.

## Hurtig diagnoserækkefølge

1. Er builden høj nok? (client `GetGameBuildNumber()`)
2. Er IPL'en aktiv? (`IsIplActive`)
3. Får du et interiør? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Er det det rigtige interiør? (`GetInteriorLocationAndNamehash`, sammenlign hashen)
5. Er sættene slået til? (`IsInteriorEntitySetActive`)
6. Ændrer en anden resource det? (resourceliste; kun én loader)

## Almindelige fejl

- **At fejlfinde sets, før du har tjekket, at interiøret er det rigtige.**
- **At antage, at problemet er det samme på alle clients.** Legacy- og Enhanced-clients og clients på forskellige builds kan afvige.
- **At "rette" en konflikt ved at indlæse alt to gange.** Stop i stedet én af de to resources.
- **At dæmpe fejlen i stedet for at tjekke builden.** En manglende pakke er et konfigurationsfaktum, ikke en fejl i scriptet.
- **At lade debugværktøjet være slået til** i produktion; DisDev IPL's er slået fra som standard og koster intet, når det er slået fra.

## Kilder

- natives `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- DisDev IPL-kilde: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- DisDev IPL-designnoter (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, kun læst): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
