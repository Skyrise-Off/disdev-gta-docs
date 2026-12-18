---
title: "Adăugarea hărților și MLO"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 7
permalink: "/ro/fivem/tutorials/maps.html"
description: "Hărțile schimbă lumea: clădiri noi, props, drumuri sau MLO-uri (interioare personalizate în care poți intra). Ca vehiculele, sunt resurse cu un folder stream."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Adăugarea hărților și MLO

Hărțile schimbă lumea: clădiri noi, props, drumuri sau **MLO-uri** (interioare personalizate în care poți intra). Ca vehiculele, sunt resurse cu un folder `stream`.

## Fișierele

| Fișier | Rol |
|---|---|
| `.ymap` | Plasare: ce obiecte merg unde, entități, distanțe LOD, zone timecycle |
| `.ytyp` | Archetype-uri: definițiile obiectelor și, pentru un MLO, ale interiorului (camere, portaluri) |
| `.ydr` / `.ydd` / `.yft` | Modele |
| `.ytd` | Texturi |
| `.ybn` | Coliziuni (fără ele cazi prin podea) |
| `.ymf` (opțional) | Manifest al dependențelor hărții, de obicei `_manifest.ymf` |

{: .note }
**Notă:** FiveM citește și fișiere `.ymap` și `.ytyp` salvate ca XML brut, atâta timp cât fișierul se numește `name.ymap` (fără `.xml` la final). Parser-ul jocului le citește, deci comportamentul poate diferi ușor față de CodeWalker.

## 1. Construiește resursa

```text
resources/[maps]/mymap/
├── fxmanifest.lua
└── stream/
    ├── mymap.ymap
    ├── mymap.ytyp
    ├── mymap_props.ydr
    ├── mymap_props.ytd
    └── mymap_col.ybn
```

```lua
fx_version 'cerulean'
game 'gta5'

this_is_a_map 'yes'
```

Majoritatea hărților nu au nevoie de mai mult: fișierele `.ytyp` din `stream/` se încarcă automat. Unele pachete cer o linie explicită, precum `data_file 'DLC_ITYP_REQUEST' 'stream/mymap.ytyp'`: urmează manifestul autorului.

## 2. Pornește-o

```cfg
ensure bob74_ipl     # if you use it (see below)
ensure mymap
```

Resursele de hartă trebuie doar pornite; jucătorii trebuie să se reconecteze ca să vadă modificările făcute cât timp erau pe server.

## 3. IPL-urile și interioarele jocului

Multe interioare din GTA V (apartamente, birouri, buncăre, cluburi de noapte, North Yankton…) nu se încarcă implicit. Sunt **IPL-uri**, încărcate cu `RequestIpl` (lista și codul de încărcare în [paginile noastre despre IPL](../../gta-v/places/ipls/index.md)).

[bob74_ipl](https://github.com/Bob74/bob74_ipl) (MIT) încarcă părțile lipsă ale hărții și te lasă să stilizezi multe interioare din modul poveste și din Online din propriile tale resurse:

1. Descarcă ultimul release și copiază folderul `bob74_ipl` în `resources/`.
2. Adaugă `ensure bob74_ipl` în `server.cfg`, înaintea hărților care schimbă aceleași locuri.

{: .warning }
**Atenție:** Un MLO personalizat plasat acolo unde se află deja un interior al jocului sau un IPL produce goluri, pâlpâiri sau pereți dubli. Citește README-ul MLO-ului: spune adesea ce IPL să dezactivezi (cu `RemoveIpl`) sau ce opțiune bob74_ipl să oprești.

## 4. Verifică în joc

1. Mergi la locul respectiv (`/tp x y z` cu uneltele tale de admin sau un waypoint).
2. Intră: pereții trebuie să fie solizi, iar luminile și sunetele coerente.
3. Urmărește F8 pentru avertismente de streaming.

## Depanare

| Problemă | Remediu |
|---|---|
| Harta nu se vede | Resursa nu este pornită, fișierele sunt în afara `stream/` sau lipsește `this_is_a_map` pentru o hartă care îl cere. |
| Cazi prin podea | Coliziunea `.ybn` lipsește sau nu este încărcată; descarcă pachetul complet. |
| Pâlpâire sau clădiri dublate | Două hărți editează același loc sau clădirea originală este încă acolo: elimină una dintre ele sau IPL-ul în conflict. |
| Interior întunecat sau gol | Interiorul jocului are nevoie de IPL-ul sau de entity sets: încarcă-le cu bob74_ipl sau `RequestIpl`. |
| Texturi neclare sau lipsă lângă hartă | Texturi prea mari: vezi [Streaming și limite de asset-uri](streaming.md). |
| Lipsește harta unei actualizări recente | [Build-ul jocului](../basics/sv-enforcegamebuild.md) este prea mic. |

## Pașii următori

- [Unelte pentru asset-uri](asset-tools.md) pentru a edita sau crea hărți (CodeWalker, Blender cu Sollumz).

<small>Surse: [Cfx: resource manifest (this_is_a_map)](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: raw .ymap and .ytyp files](https://docs.fivem.net/docs/cookbook/2021/04/09/fyi-fivem-and-redm-support-raw-ymap-ytyp-files/), [Cfx: assets manual (placing assets, map mods)](https://docs.fivem.net/docs/assets-manual/), [bob74_ipl](https://github.com/Bob74/bob74_ipl). Consultat la 2026-12-13.</small>
