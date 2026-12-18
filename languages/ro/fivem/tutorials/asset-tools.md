---
title: "Unelte pentru asset-uri"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 10
permalink: "/ro/fivem/tutorials/asset-tools.html"
description: "Programele pe care comunitatea le folosește pentru a deschide, edita și crea asset-uri GTA V și pentru ce este bun fiecare. Mai multe linkuri în Unelte…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Unelte pentru asset-uri

Programele pe care comunitatea le folosește pentru a deschide, edita și crea asset-uri GTA V și pentru ce este bun fiecare. Mai multe linkuri în [Unelte pentru dezvoltatori](../tools.md).

| Unealtă | Folosește-o pentru | Preț, licență |
|---|---|---|
| **CodeWalker** | Explorarea fișierelor jocului (RPF Explorer), vizualizarea și editarea hărții în 3D, plasarea de props, editarea `.ymap`/`.ytyp`, vizualizarea și editarea texturilor, export și import XML | Gratuit, open source (GitHub); release-uri și nametables pe Discord-ul lor |
| **OpenIV** | Navigarea și extragerea arhivelor jocului, vizualizarea modelelor și texturilor, editarea `.ytd` și a fișierelor meta | Descărcare gratuită, sursă închisă; ultimul release 4.1 (ianuarie 2022) |
| **Blender + Sollumz** | Crearea sau modificarea modelelor (vehicule, props, MLO-uri, haine), a coliziunilor și a LOD-urilor și exportul lor în formate GTA | Ambele gratuite; Blender este GPL, Sollumz este un add-on open source pentru Blender (GitHub) |
| **Alchemist** (Cfx) | Conversia asset-urilor Legacy pentru FiveM for GTAV Enhanced și repararea („refine") asset-urilor Legacy vechi | Gratuit, Windows 11, de pe Cfx Portal |
| **Catalyst** (Cfx) | Crearea efectelor de particule (`.ypt`) ca grafuri de noduri, cu previzualizare live, pentru Legacy și Enhanced | De la Cfx |
| **Instrumente pentru haine** (grzyClothTool, durty-cloth-tool) | Construirea pachetelor de haine add-on și a `.ymt` lor | Unelte ale comunității; citește fiecare licență |

## Configurează un spațiu de lucru (manualul de asset-uri Cfx, partea 1)

1. **CodeWalker:** descarcă ultimul release de pe Discord-ul lor (`#releases`), extrage-l, pornește *CodeWalker RPF Explorer*, indică-i folderul GTA V și activează *Options → Start in Edit Mode*. Descarcă `nametables.rpf` actualizat pe care îl indică, ca numele asset-urilor să se rezolve.
2. **Blender:** instalează ultimul release de pe [blender.org](https://www.blender.org/download/).
3. **Sollumz:** descarcă `Sollumz.zip` din [release-uri](https://github.com/Sollumz/Sollumz/releases), apoi în Blender *Edit → Preferences → Get Extensions → Install from Disk*. Acceptă biblioteca nativă opțională când ți se cere: activează importul și exportul binar direct.

{: .warning }
**Atenție:** Lucrează pe copii. Nu edita niciodată arhivele RPF ale instalării GTA V cu care joci FiveM: FiveM transmite modificările tale din resurse, iar o instalare de joc modificată se poate strica sau poate fi semnalată. Exportă ce ai nevoie, editează și pune rezultatul în folderul `stream/` al unei resurse.

{: .note }
**Notă:** OpenIV și CodeWalker citesc fișierele jocului pentru tine; asset-urile pe care le extragi aparțin în continuare Rockstar Games. Împarte propriile creații, nu fișierele jocului.

## Ce unealtă pentru ce treabă

| Treabă | Unealtă |
|---|---|
| Găsește numele și poziția unui prop | CodeWalker (vedere în lume, selecție) |
| Micșorează o textură prea mare | Editorul de texturi din CodeWalker sau OpenIV (vezi [Streaming și limite de asset-uri](streaming.md)) |
| Mută sau adaugă obiecte pe hartă | CodeWalker (editare ymap), apoi salvează `.ymap` într-o resursă |
| Construiește un MLO sau un model nou | Blender + Sollumz, apoi CodeWalker pentru plasare |
| Fă un pachet de haine | Blender + Sollumz pentru modele, o unealtă de haine pentru pachet |
| Rulează asset-uri Legacy pe Enhanced | Alchemist |

## Pașii următori

- [Adaugă hărți și MLO-uri](maps.md), [Adaugă vehicule](vehicles.md), [Adaugă haine](clothing.md).

<small>Surse: [Cfx: assets manual, tooling and workspace setup](https://docs.fivem.net/docs/assets-manual/beginner-series/part-1/), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/), [Cfx: Catalyst](https://docs.fivem.net/docs/catalyst/), [CodeWalker (GitHub)](https://github.com/dexyfex/CodeWalker), [OpenIV](https://openiv.com/), [Sollumz (GitHub)](https://github.com/Sollumz/Sollumz), [Blender](https://www.blender.org/download/). Consultat la 2026-12-13.</small>
