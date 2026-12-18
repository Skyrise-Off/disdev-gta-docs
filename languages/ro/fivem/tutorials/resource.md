---
title: "Instalarea unei resurse"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 5
permalink: "/ro/fivem/tutorials/resource.html"
description: "O resursă este un folder cu un fxmanifest.lua (vezi Structura unei resurse). A instala una înseamnă: pui folderul la locul potrivit, o pornești după ce are…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Instalarea unei resurse

O resursă este un folder cu un `fxmanifest.lua` (vezi [Structura unei resurse](../basics/resource-structure.md)). A instala una înseamnă: pui folderul la locul potrivit, o pornești după ce are nevoie și citești consola.

## 1. Pune folderul la locul lui

1. Descarcă resursa. Ia un zip de **release** când autorul publică unul: codul sursă din depozit poate avea nevoie de build (NUI) sau poate fi mai nou decât documentația.
2. Extrage-l. Folderul care conține `fxmanifest.lua` este resursa; numele lui este numele resursei.
3. Redenumește folderul dacă este nevoie: `mything-main` trebuie să devină `mything` când README-ul sau alte resurse se referă la `mything`.
4. Mută-l în `resources/`, opțional într-un folder de categorie între paranteze drepte:

```text
resources/
├── [standalone]/
│   └── mything/
│       ├── fxmanifest.lua
│       ├── client/  server/  config.lua
```

{: .warning }
**Atenție:** Nu imbrica folderul de două ori (`resources/mything/mything/fxmanifest.lua`): serverul nu vede atunci niciun manifest și resursa nu există.

## 2. Citește dependențele

Deschide `fxmanifest.lua` și README-ul. Caută:

- `dependencies { ... }` sau `dependency '...'`: resurse care trebuie să ruleze primele (`ox_lib`, `oxmysql`, un framework);
- `'@ox_lib/init.lua'` sau `'@oxmysql/lib/MySQL.lua'` în listele de scripturi: același lucru;
- un fișier `.sql` de importat ([Configurează baza de date](database.md), pasul 4);
- obiecte de adăugat în inventarul tău, un `config.lua` de completat.

## 3. Adaug-o în server.cfg

Adaugă o linie `ensure` **după** dependențele ei:

```cfg
ensure oxmysql
ensure ox_lib
ensure es_extended
ensure mything
```

`ensure [standalone]` pornește fiecare resursă dintr-un folder de categorie, în ordine alfabetică. Numește una câte una resursele care depind una de alta când ordinea contează.

## 4. Pornește-o fără restart complet

În consola serverului sau în txAdmin *Live Console*:

```cfg
refresh
ensure mything
```

`refresh` face serverul să citească manifestele noi sau modificate; `ensure` pornește resursa sau o repornește când rulează deja (`restart mything` face același lucru pentru una care rulează, `stop mything` o oprește).

{: .tip }
**Sfat:** Modificarea `fxmanifest.lua`, adăugarea de fișiere sau de asset-uri streamed cere `refresh`, apoi un restart al resursei. Jucătorii pot avea nevoie să se reconecteze ca să vadă modelele streamed noi.

## 5. Citește erorile

- **Consola serverului** (sau txAdmin): erorile scripturilor de server, erori SQL, dependențe lipsă.
- **Consola clientului**: apasă **F8** în joc pentru erorile scripturilor de client și ale NUI.
- Erorile numesc fișierul și linia: `@mything/client/main.lua:42: attempt to index a nil value`.

## Depanare

| Mesaj din consolă | Semnificație | Remediu |
|---|---|---|
| `Couldn't find resource mything` | Niciun folder cu un `fxmanifest.lua` sub acel nume | Verifică numele folderului și imbricarea, apoi `refresh`. |
| `Could not find dependency ox_lib for resource mything` | O dependență lipsește sau nu este pornită | Instal-o și dă-i `ensure` mai devreme. |
| `attempt to index a nil value (global 'ESX')` (sau `QBCore`, `lib`) | Framework-ul sau ox_lib s-a încărcat după resursă sau nu este declarat în manifestul ei | Repară ordinea de pornire; verifică dacă resursa este făcută pentru framework-ul tău. |
| `No such export ... in resource ...` | Nume de resursă sau versiune greșite | Instalează versiunea cerută de README. |
| `Table ... doesn't exist` | SQL-ul nu a fost importat | Importă `.sql` al resursei. |
| NUI rămâne gol | Fișierele NUI nu sunt compilate sau lipsesc din `files` | Folosește zip-ul de release, nu sursa brută. |

## Pașii următori

- [Adaugă vehicule](vehicles.md), [hărți](maps.md) sau [haine](clothing.md).

<small>Surse: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/), [Cfx: server commands](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: finding resources](https://docs.fivem.net/docs/server-manual/finding-resources/). Consultat la 2026-12-13.</small>
