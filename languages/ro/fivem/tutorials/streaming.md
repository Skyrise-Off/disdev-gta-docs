---
title: "Streaming și limitele asset-urilor"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 9
permalink: "/ro/fivem/tutorials/streaming.html"
description: "„Streaming\" este modul în care FiveM trimite jucătorilor fișierele personalizate ale jocului (modele, texturi, hărți, coliziuni) și le încarcă ca pe cele…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming și limitele asset-urilor

„Streaming" este modul în care FiveM trimite jucătorilor fișierele personalizate ale jocului (modele, texturi, hărți, coliziuni) și le încarcă ca pe cele proprii ale jocului. Este simplu de folosit, dar asset-urile grele sunt prima cauză a mașinilor invizibile, a texturilor lipsă și a descărcărilor lungi.

## Cum funcționează folderul stream

- Fiecare fișier din folderul `stream/` al unei resurse (subfolderele incluse) este trimis clienților și înregistrat în joc. Nu este nevoie de nicio linie în manifest.
- Pe FiveM for GTAV Enhanced, un folder `stream_enhanced/` se încarcă **în locul** lui `stream/` când există. O resursă poate livra ambele, ca să suporte Legacy și Enhanced.
- Fișierele se potrivesc **după nume**. Două resurse care transmit `police.yft` se bat: cea pornită ultima câștigă. Un fișier numit ca un fișier al jocului îl înlocuiește.
- Fișierele de date (`.meta`) nu sunt transmise prin streaming: declară-le cu `files` și `data_file` (vezi [Adaugă vehicule](vehicles.md)).

| Extensie | Conținut |
|---|---|
| `.yft` | Model fragment (vehicule, obiecte care se sparg) |
| `.ydr` | Model drawable (props) |
| `.ydd` | Dicționar de drawables (haine, părți de ped) |
| `.ytd` | Dicționar de texturi |
| `.ybn` | Coliziune |
| `.ymap` / `.ytyp` | Plasare pe hartă / archetype-uri |
| `.ymt` | Date de variație ped (haine) |
| `.ypt` | Efecte de particule |

## 1. Urmărește avertismentele de dimensiune

Când pornește o resursă, consola serverului verifică fiecare asset transmis. Peste o anumită dimensiune afișează un avertisment precum:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Atenție:** Tratează fiecare avertisment ca pe un bug. Ținta comunității este **sub 16 MiB de memorie fizică pe asset**; avertismentele devin mai serioase peste 32 și 48 MiB. Aceste praguri provin din teste ale comunității, nu dintr-un tabel oficial Cfx.

## 2. Optimizează texturile

Texturile (`.ytd`) sunt aproape întotdeauna problema: o singură textură de 4096×4096 cântărește mai mult decât o mașină întreagă, bine făcută.

1. Deschide `.ytd` într-un editor de texturi ([Unelte pentru asset-uri](asset-tools.md): CodeWalker sau OpenIV) și exportă texturile.
2. Micșorează-le pe cele mari: 4096 → 2048 sau 1024 nu se vede în joc pe majoritatea suprafețelor. Păstrează dimensiunile ca puteri ale lui doi (512, 1024, 2048).
3. Salvează în formate comprimate DXT: DXT1 (BC1) fără transparență, DXT5 (BC3) cu transparență. Formatele necomprimate (A8R8G8B8) sunt de patru până la opt ori mai mari.
4. Generează mipmaps, altfel textura pâlpâie la distanță și costă mai multă memorie.
5. Reimportă în `.ytd` și verifică din nou consola.

{: .tip }
**Sfat:** Repară pachetul sursă o singură dată, nu pe fiecare server: dacă vinzi sau împarți asset-uri, livrează-le deja sub 16 MiB.

## 3. Ține descărcările rezonabile

- Fiecare jucător descarcă tot ce transmiți prin streaming când intră prima dată și din nou după fiecare schimbare. Elimină ce nu folosești.
- Grupează multe fișiere mici în câteva resurse, nu sute de resurse mărunte.
- Jucătorii cu puțină memorie pot reduce `str_maxVehicleTextureRes` (consola clientului, implicit `1024`) ca să limiteze texturile vehiculelor, în schimbul calității.

## 4. Legacy și Enhanced

Asset-urile făcute pentru GTA V Legacy (Gen8) trebuie convertite pentru FiveM for GTAV Enhanced (Gen9). **Alchemist** de la Cfx (Windows 11, de pe [Cfx Portal](https://portal.cfx.re/)) convertește un folder de asset-uri Legacy și poate curăța („refine") și asset-uri Legacy făcute cu unelte vechi. Pune fișierele convertite în `stream_enhanced/`.

## Depanare

| Problemă | Remediu |
|---|---|
| Mașină sau prop invizibil sau doar cu detaliu redus | Asset prea mare: micșorează-i texturile. |
| Texturile apar și dispar în timp ce conduci | Prea multă memorie transmisă în jurul jucătorului: optimizează mai întâi cele mai mari fișiere `.ytd`. |
| Se văd două modele diferite pentru același nume | Două resurse transmit un fișier cu același nume: redenumește sau elimină una. |
| Schimbările nu se văd | `refresh`, repornește resursa și reconectează-te (clienții țin în cache fișierele transmise). |
| Asset-ul merge pe Legacy, nu pe Enhanced | Neconvertit: trece-l prin Alchemist și folosește `stream_enhanced/`. |

## Pașii următori

- [Unelte pentru asset-uri](asset-tools.md).

<small>Surse: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Consultat la 2026-12-13.</small>
