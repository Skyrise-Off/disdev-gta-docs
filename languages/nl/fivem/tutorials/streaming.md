---
title: "Streaming en assetlimieten"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 9
permalink: "/nl/fivem/tutorials/streaming.html"
description: "\"Streaming\" is hoe FiveM eigen gamebestanden (modellen, texturen, kaarten, collisions) naar spelers stuurt en laadt als waren het de eigen bestanden van de…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming en assetlimieten

"Streaming" is hoe FiveM eigen gamebestanden (modellen, texturen, kaarten, collisions) naar spelers stuurt en laadt als waren het de eigen bestanden van de game. Het is eenvoudig te gebruiken, maar zware assets zijn de eerste oorzaak van onzichtbare auto's, ontbrekende texturen en lange downloads.

## Hoe de map stream werkt

- Elk bestand in de map `stream/` van een resource (submappen inbegrepen) wordt naar clients gestuurd en bij de game geregistreerd. Er is geen regel in het manifest nodig.
- In FiveM voor GTAV Enhanced wordt een map `stream_enhanced/` geladen **in plaats van** `stream/` als hij bestaat. Eén resource kan beide meeleveren om Legacy en Enhanced te ondersteunen.
- Bestanden worden **op naam** gekoppeld. Twee resources die `police.yft` streamen, vechten: de laatst gestarte wint. Een bestand dat zo heet als een gamebestand vervangt dat.
- Databestanden (`.meta`) worden niet gestreamd: declareer ze met `files` en `data_file` (zie [Voertuigen toevoegen](vehicles.md)).

| Extensie | Inhoud |
|---|---|
| `.yft` | Fragmentmodel (voertuigen, breekbare objecten) |
| `.ydr` | Drawable-model (props) |
| `.ydd` | Drawable-dictionary (kleding, pedonderdelen) |
| `.ytd` | Textuurdictionary |
| `.ybn` | Botsing |
| `.ymap` / `.ytyp` | Kaartplaatsing / archetypes |
| `.ymt` | Ped-variatiegegevens (kleding) |
| `.ypt` | Deeltjeseffecten |

## 1. Let op de groottewaarschuwingen

Als een resource start, controleert de serverconsole elk gestreamd asset. Boven een bepaalde grootte print hij een waarschuwing zoals:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Let op:** Behandel elke waarschuwing als een bug. Het doel van de community is **minder dan 16 MiB fysiek geheugen per asset**; de waarschuwingen worden luider boven 32 en 48 MiB. Die drempels komen uit tests van de community, niet uit een officiële tabel van Cfx.

## 2. Texturen optimaliseren

Texturen (`.ytd`) zijn bijna altijd het probleem: één enkele textuur van 4096×4096 weegt meer dan een hele goed gemaakte auto.

1. Open de `.ytd` in een textuureditor ([Assettools](asset-tools.md): CodeWalker of OpenIV) en exporteer de texturen.
2. Verklein de grote: 4096 → 2048 of 1024 is voor de meeste oppervlakken in de game onzichtbaar. Houd de afmetingen machten van twee (512, 1024, 2048).
3. Sla op in gecomprimeerde DXT-formaten: DXT1 (BC1) zonder transparantie, DXT5 (BC3) met transparantie. Ongecomprimeerde formaten (A8R8G8B8) zijn vier tot acht keer groter.
4. Genereer mipmaps, anders flikkert de textuur op afstand en kost hij meer geheugen.
5. Importeer opnieuw in de `.ytd` en controleer de console opnieuw.

{: .tip }
**Tip:** Repareer het bronpack één keer in plaats van op elke server: als je assets verkoopt of deelt, lever ze dan al onder 16 MiB.

## 3. Downloads redelijk houden

- Elke speler downloadt alles wat je streamt als hij voor het eerst joint, en opnieuw na elke wijziging. Verwijder wat je niet gebruikt.
- Groepeer veel kleine bestanden in een paar resources in plaats van honderden minuscule.
- Spelers met weinig geheugen kunnen `str_maxVehicleTextureRes` verlagen (clientconsole, standaard `1024`) om voertuigtexturen te beperken, ten koste van de kwaliteit.

## 4. Legacy en Enhanced

Assets die voor GTA V Legacy (Gen8) zijn gemaakt, moeten worden geconverteerd voor FiveM voor GTAV Enhanced (Gen9). **Alchemist** van Cfx (Windows 11, via het [Cfx Portal](https://portal.cfx.re/)) converteert een map met Legacy-assets en kan ook Legacy-assets opschonen ("refine") die met oude tools zijn gemaakt. Zet de geconverteerde bestanden in `stream_enhanced/`.

## Problemen oplossen

| Probleem | Oplossing |
|---|---|
| Auto of prop onzichtbaar, of alleen laag detail | Te groot asset: verklein zijn texturen. |
| Texturen verschijnen en verdwijnen tijdens het rijden | Te veel gestreamd geheugen rond de speler: optimaliseer eerst de grootste `.ytd`-bestanden. |
| Twee verschillende modellen voor dezelfde naam | Twee resources streamen een bestand met dezelfde naam: hernoem of verwijder er één. |
| Wijzigingen niet zichtbaar | `refresh`, herstart de resource en verbind opnieuw (clients cachen gestreamde bestanden). |
| Asset werkt op Legacy, niet op Enhanced | Niet geconverteerd: haal het door Alchemist en gebruik `stream_enhanced/`. |

## Volgende stappen

- [Assettools](asset-tools.md).

<small>Bronnen: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Geraadpleegd op 2026-12-13.</small>
