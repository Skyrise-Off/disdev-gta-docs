De programma's die de community gebruikt om GTA V-assets te openen, te bewerken en te maken, en waar elk programma voor dient. Meer links in [Ontwikkelaarstools](../tools.md).

| Tool | Gebruik het voor | Prijs, licentie |
|---|---|---|
| **CodeWalker** | De gamebestanden verkennen (RPF Explorer), de kaart in 3D bekijken en bewerken, props plaatsen, `.ymap`/`.ytyp` bewerken, texturen bekijken en bewerken, XML exporteren en importeren | Gratis, open source (GitHub); releases en nametables op zijn Discord |
| **OpenIV** | Gamearchieven doorbladeren en uitpakken, modellen en texturen bekijken, `.ytd` en metabestanden bewerken | Gratis download, closed source; laatste release 4.1 (januari 2022) |
| **Blender + Sollumz** | Modellen maken of aanpassen (voertuigen, props, MLO's, kleding), collisions en LOD's, en ze exporteren in GTA-formaten | Beide gratis; Blender is GPL, Sollumz is een open-source Blender-add-on (GitHub) |
| **Alchemist** (Cfx) | Legacy-assets converteren voor FiveM voor GTAV Enhanced en oude Legacy-assets repareren ("refine") | Gratis, Windows 11, via het Cfx Portal |
| **Catalyst** (Cfx) | Deeltjeseffecten (`.ypt`) maken als nodegrafen met een live voorvertoning, voor Legacy en Enhanced | Van Cfx |
| **Kledingtools** (grzyClothTool, durty-cloth-tool) | Add-onkledingpacks en hun `.ymt` bouwen | Tools van de community; lees elke licentie |

## Een werkomgeving inrichten (Cfx-assethandleiding, deel 1)

1. **CodeWalker:** download de nieuwste release van zijn Discord (`#releases`), pak hem uit, start *CodeWalker RPF Explorer*, wijs naar je GTA V-map en schakel *Options → Start in Edit Mode* in. Download de bijgewerkte `nametables.rpf` waarnaar hij linkt, zodat assetnamen worden herkend.
2. **Blender:** installeer de huidige release van [blender.org](https://www.blender.org/download/).
3. **Sollumz:** download `Sollumz.zip` van de [releases](https://github.com/Sollumz/Sollumz/releases) en kies in Blender *Edit → Preferences → Get Extensions → Install from Disk*. Accepteer de optionele native bibliotheek als erom wordt gevraagd: die maakt directe binaire import en export mogelijk.

!warning Werk op kopieën. Bewerk nooit de RPF-archieven van de GTA V-installatie waarmee je FiveM speelt: FiveM streamt je wijzigingen vanuit resources en een aangepaste game-installatie kan kapotgaan of worden gemarkeerd. Exporteer wat je nodig hebt, bewerk het en zet het resultaat in de map `stream/` van een resource.

!note OpenIV en CodeWalker lezen de gamebestanden voor je; de assets die je uitpakt, blijven van Rockstar Games. Deel je eigen creaties, niet de bestanden van de game.

## Welke tool voor welke klus

| Klus | Tool |
|---|---|
| De naam en positie van een prop vinden | CodeWalker (wereldweergave, selectie) |
| Een te grote textuur verkleinen | Textuureditor van CodeWalker of OpenIV (zie [Streaming en assetlimieten](streaming.md)) |
| Objecten op de kaart verplaatsen of toevoegen | CodeWalker (ymap bewerken), daarna de `.ymap` in een resource opslaan |
| Een MLO of nieuw model bouwen | Blender + Sollumz, daarna CodeWalker om het te plaatsen |
| Een kledingpack maken | Blender + Sollumz voor de modellen, een kledingtool voor het pack |
| Legacy-assets op Enhanced draaien | Alchemist |

## Volgende stappen

- [Kaarten en MLO's toevoegen](maps.md), [Voertuigen toevoegen](vehicles.md), [Kleding toevoegen](clothing.md).
