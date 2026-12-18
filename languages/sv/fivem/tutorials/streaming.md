---
title: "Streaming och asset-gränser"
parent: "Guider"
grand_parent: "FiveM"
nav_order: 9
permalink: "/sv/fivem/tutorials/streaming.html"
description: "\"Streaming\" är hur FiveM skickar egna spelfiler (modeller, texturer, kartor, kollisioner) till spelare och laddar dem som spelets egna. Det är enkelt att…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming och asset-gränser

"Streaming" är hur FiveM skickar egna spelfiler (modeller, texturer, kartor, kollisioner) till spelare och laddar dem som spelets egna. Det är enkelt att använda, men tunga assets är den vanligaste orsaken till osynliga bilar, saknade texturer och långa nedladdningar.

## Så fungerar stream-mappen

- Varje fil i en resources `stream/`-mapp (undermappar inräknade) skickas till klienterna och registreras i spelet. Ingen rad i manifestet behövs.
- På FiveM för GTAV Enhanced laddas en mapp `stream_enhanced/` **i stället för** `stream/` när den finns. En resource kan leverera båda för att stödja Legacy och Enhanced.
- Filer matchas **efter namn**. Två resources som streamar `police.yft` slåss: den som startades sist vinner. En fil som heter som en spelfil ersätter den.
- Datafiler (`.meta`) streamas inte: deklarera dem med `files` och `data_file` (se [Lägg till fordon](vehicles.md)).

| Filändelse | Innehåll |
|---|---|
| `.yft` | Fragmentmodell (fordon, objekt som går sönder) |
| `.ydr` | Drawable-modell (props) |
| `.ydd` | Drawable-ordbok (kläder, ped-delar) |
| `.ytd` | Texturordbok |
| `.ybn` | Kollision |
| `.ymap` / `.ytyp` | Kartplacering / archetypes |
| `.ymt` | Ped-variationsdata (kläder) |
| `.ypt` | Partikeleffekter |

## 1. Håll koll på storleksvarningarna

När en resource startar kontrollerar serverkonsolen varje streamad asset. Över en viss storlek skriver den ut en varning som:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Varning:** Behandla varje varning som en bugg. Communitys mål är **under 16 MiB fysiskt minne per asset**; varningarna blir kraftigare över 32 och 48 MiB. Tröskelvärdena kommer från tester i communityn, inte från en officiell tabell från Cfx.

## 2. Optimera texturer

Texturer (`.ytd`) är nästan alltid problemet: en enda textur på 4096×4096 väger mer än en hel välgjord bil.

1. Öppna `.ytd` i en textureditor ([Asset-verktyg](asset-tools.md): CodeWalker eller OpenIV) och exportera texturerna.
2. Skala ner de stora: 4096 → 2048 eller 1024 syns inte i spelet på de flesta ytor. Behåll storlekar som är tvåpotenser (512, 1024, 2048).
3. Spara i komprimerade DXT-format: DXT1 (BC1) utan transparens, DXT5 (BC3) med transparens. Okomprimerade format (A8R8G8B8) är fyra till åtta gånger större.
4. Generera mipmaps, annars flimrar texturen på avstånd och kostar mer minne.
5. Importera tillbaka i `.ytd` och kontrollera konsolen igen.

{: .tip }
**Tips:** Rätta källpaketet en gång i stället för på varje server: om du säljer eller delar assets, leverera dem redan under 16 MiB.

## 3. Håll nedladdningarna rimliga

- Varje spelare laddar ner allt du streamar när de först ansluter, och igen efter varje ändring. Ta bort det du inte använder.
- Samla många små filer i några få resources i stället för hundratals små.
- Spelare med lite minne kan sänka `str_maxVehicleTextureRes` (klientkonsolen, standard `1024`) för att begränsa fordonstexturer, på bekostnad av kvaliteten.

## 4. Legacy och Enhanced

Assets gjorda för GTA V Legacy (Gen8) måste konverteras för FiveM för GTAV Enhanced (Gen9). Cfx **Alchemist** (Windows 11, från [Cfx Portal](https://portal.cfx.re/)) konverterar en mapp med Legacy-assets och kan också städa upp ("refine") Legacy-assets som gjorts med gamla verktyg. Lägg de konverterade filerna i `stream_enhanced/`.

## Felsökning

| Problem | Åtgärd |
|---|---|
| Bil eller prop är osynlig, eller visas bara med låg detaljnivå | För stor asset: krymp dess texturer. |
| Texturer poppar in och ut under körning | För mycket streamat minne runt spelaren: optimera de största `.ytd`-filerna först. |
| Två olika modeller visas för samma namn | Två resources streamar en fil med samma namn: byt namn på eller ta bort en. |
| Ändringar syns inte | `refresh`, starta om resourcen och anslut på nytt (klienter cachar streamade filer). |
| Assets fungerar på Legacy, inte på Enhanced | Inte konverterad: kör den genom Alchemist och använd `stream_enhanced/`. |

## Nästa steg

- [Asset-verktyg](asset-tools.md).

<small>Källor: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Hämtad 2026-12-13.</small>
