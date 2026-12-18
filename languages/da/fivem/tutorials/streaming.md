---
title: "Streaming og asset-grænser"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 9
permalink: "/da/fivem/tutorials/streaming.html"
description: "\"Streaming\" er den måde, FiveM sender brugerdefinerede spilfiler (modeller, teksturer, kort, kollisioner) til spillerne og indlæser dem som spillets egne.…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming og asset-grænser

"Streaming" er den måde, FiveM sender brugerdefinerede spilfiler (modeller, teksturer, kort, kollisioner) til spillerne og indlæser dem som spillets egne. Det er enkelt at bruge, men tunge assets er den første årsag til usynlige biler, manglende teksturer og lange downloads.

## Sådan virker mappen stream

- Hver fil i en resources `stream/`-mappe (undermapper inkluderet) sendes til clients og registreres i spillet. Ingen manifestlinje er nødvendig.
- På FiveM for GTAV Enhanced indlæses en mappe `stream_enhanced/` **i stedet for** `stream/`, hvis den findes. Én resource kan levere begge for at understøtte Legacy og Enhanced.
- Filer matches **efter navn**. To resources, der streamer `police.yft`, kæmper: den, der startede sidst, vinder. En fil med samme navn som en spilfil erstatter den.
- Datafiler (`.meta`) streames ikke: deklarér dem med `files` og `data_file` (se [Tilføj køretøjer](vehicles.md)).

| Filtype | Indhold |
|---|---|
| `.yft` | Fragmentmodel (køretøjer, objekter der kan gå i stykker) |
| `.ydr` | Drawable-model (props) |
| `.ydd` | Drawable-ordbog (tøj, ped-dele) |
| `.ytd` | Teksturordbog |
| `.ybn` | Kollision |
| `.ymap` / `.ytyp` | Kortplacering / archetypes |
| `.ymt` | Ped-variationsdata (tøj) |
| `.ypt` | Partikeleffekter |

## 1. Hold øje med størrelsesadvarsler

Når en resource starter, kontrollerer serverkonsollen hvert streamet asset. Over en vis størrelse udskriver den en advarsel som:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Advarsel:** Behandl hver advarsel som en fejl. Fællesskabets mål er **under 16 MiB fysisk hukommelse pr. asset**; advarslerne bliver kraftigere over 32 og 48 MiB. Disse grænser kommer fra fællesskabets tests, ikke fra en officiel Cfx-tabel.

## 2. Optimér teksturer

Teksturer (`.ytd`) er næsten altid problemet: én enkelt tekstur på 4096×4096 vejer mere end en hel, veludført bil.

1. Åbn `.ytd` i en teksturredigerer ([Asset-værktøjer](asset-tools.md): CodeWalker eller OpenIV), og eksportér teksturerne.
2. Skaler de store ned: 4096 → 2048 eller 1024 kan ikke ses i spillet på de fleste overflader. Hold størrelserne som potenser af to (512, 1024, 2048).
3. Gem i komprimerede DXT-formater: DXT1 (BC1) uden gennemsigtighed, DXT5 (BC3) med gennemsigtighed. Ukomprimerede formater (A8R8G8B8) er fire til otte gange større.
4. Generér mipmaps, ellers flimrer teksturen på afstand og koster mere hukommelse.
5. Importér igen i `.ytd`, og tjek konsollen igen.

{: .tip }
**Tip:** Ret kildepakken én gang i stedet for på hver server: hvis du sælger eller deler assets, så leverer dem allerede under 16 MiB.

## 3. Hold downloads rimelige

- Hver spiller downloader alt, hvad du streamer, første gang vedkommende kommer ind, og igen efter hver ændring. Fjern det, du ikke bruger.
- Saml mange små filer i nogle få resources frem for hundredvis af små.
- Spillere med lidt hukommelse kan sænke `str_maxVehicleTextureRes` (clientkonsol, standard `1024`) for at begrænse køretøjsteksturer på bekostning af kvaliteten.

## 4. Legacy og Enhanced

Assets lavet til GTA V Legacy (Gen8) skal konverteres til FiveM for GTAV Enhanced (Gen9). Cfx' **Alchemist** (Windows 11, fra [Cfx Portal](https://portal.cfx.re/)) konverterer en mappe med Legacy-assets og kan også rydde op i ("refine") Legacy-assets lavet med gamle værktøjer. Læg de konverterede filer i `stream_enhanced/`.

## Fejlfinding

| Problem | Løsning |
|---|---|
| Bil eller prop er usynlig eller kun i lav detaljegrad | For stort asset: formindsk dets teksturer. |
| Teksturer popper ind og ud under kørsel | For meget streamet hukommelse omkring spilleren: optimér de største `.ytd`-filer først. |
| To forskellige modeller vises for det samme navn | To resources streamer en fil med samme navn: omdøb eller fjern den ene. |
| Ændringer er ikke synlige | `refresh`, genstart resourcen, og opret forbindelse igen (clients cacher streamede filer). |
| Asset virker på Legacy, ikke på Enhanced | Ikke konverteret: kør det gennem Alchemist, og brug `stream_enhanced/`. |

## Næste skridt

- [Asset-værktøjer](asset-tools.md).

<small>Kilder: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Set den 2026-12-13.</small>
