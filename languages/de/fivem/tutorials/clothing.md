---
title: "Kleidung hinzufügen"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 8
permalink: "/de/fivem/tutorials/clothing.html"
description: "Add-on-Kleidung fügt den Multiplayer-Charakteren (mp_m_freemode_01 für Männer, mp_f_freemode_01 für Frauen) neue Teile hinzu, ohne die Kleidung des Spiels…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Kleidung hinzufügen

Add-on-Kleidung fügt den Multiplayer-Charakteren (`mp_m_freemode_01` für Männer, `mp_f_freemode_01` für Frauen) neue Teile hinzu, ohne die Kleidung des Spiels zu ersetzen. Uniform-Packs (oft EUP-Style-Packs genannt) funktionieren so.

{: .warning }
**Achtung:** Nutze nur Packs, zu deren Nutzung du berechtigt bist. Viele Uniform-Packs unterliegen den Bedingungen ihrer Autoren; streame keine Inhalte aus bezahlten oder geleakten Packs.

## Wie ein Add-on-Pack benannt wird

Jedes Pack hat einen **Collection-Namen**, zum Beispiel `mp_m_freemode_01_mypack`. Jede Datei des Packs beginnt damit:

| Datei | Rolle |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Liste der Drawables und Texturen des Packs für das männliche Modell |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 der Komponente `jbib` (Oberteile) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textur `a` dieses Drawables |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Ein Prop (Hüte: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (optional) | Shop-Daten (`SHOP_PED_APPAREL_META_FILE`) |

Dasselbe Set gibt es mit `mp_f_freemode_01` für das weibliche Modell. Alle Namen sind kleingeschrieben.

## 1. Die Resource bauen

Tools wie grzyClothTool oder durty-cloth-tool erzeugen die ganze Resource aus deinen Modellen. Ein typisches Ergebnis:

```text
resources/[clothing]/mypack/
├── fxmanifest.lua
├── stream/
│   ├── mp_m_freemode_01_mypack.ymt
│   ├── mp_f_freemode_01_mypack.ymt
│   ├── male/          ← subfolders are allowed in stream/
│   │   ├── mp_m_freemode_01_mypack^jbib_000_u.ydd
│   │   └── mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd
│   └── female/
│       └── …
└── mp_m_freemode_01_mypack.meta
```

```lua
fx_version 'cerulean'
game 'gta5'

files { 'mp_m_freemode_01_mypack.meta', 'mp_f_freemode_01_mypack.meta' }
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_m_freemode_01_mypack.meta'
data_file 'SHOP_PED_APPAREL_META_FILE' 'mp_f_freemode_01_mypack.meta'
```

{: .note }
**Hinweis:** Die `.meta`-Dateien werden nur für Shop-Daten gebraucht (Namen, Preise, Outfits der spieleigenen Läden). Ohne sie werden die Teile trotzdem gestreamt und sind per Index auswählbar.

## 2. Starten

```cfg
ensure mypack
```

Starte Kleidungs-Packs vor der Resource deines Kleidungsmenüs. Verbinde dich neu, um sie zu laden.

## 3. Die Limits kennen

| Limit | Wert (von der Community getestet, abhängig vom Build) |
|---|---|
| Drawables pro Komponente, pro `.ymt` | 128 (`000` bis `127`); größere Sets auf mehrere Packs aufteilen |
| Texturen pro Drawable | 26 (`a` bis `z`) |
| `.ymt`-Dateien pro Geschlecht | insgesamt etwa 80 bis 100, Spiel eingeschlossen; zu viele lassen `SetPlayerModel` abstürzen |
| Props im ganzen Spiel, pro Geschlecht | etwa 255 (Spiel und Add-ons zusammen) |

{: .tip }
**Tipp:** Fasse kleine Packs mit einem Cloth-Tool zu wenigen größeren zusammen: Die Anzahl der `.ymt`-Dateien ist das Limit, das Server zuerst erreichen.

## 4. Kleidung in Scripts richtig speichern

Jedes Spiel-Update fügt offizielle Collections **vor** den eigenen hinzu, daher ändert sich der globale Index eines Add-on-Teils nach einem [Build](../basics/sv-enforcegamebuild.md)-Wechsel. Speichere ein Teil als **Collection-Name + lokaler Index** mit den Collection-Natives (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), dann funktionieren Outfits auch nach Updates weiter.

## Fehlerbehebung

| Problem | Lösung |
|---|---|
| Teile erscheinen nicht im Menü | Pack nicht gestartet, Namen passen nicht zum Collection-Namen der `.ymt`, oder das Menü cached alte Anzahlen: Starte es neu. |
| Absturz beim Wechsel des Spielermodells | Zu viele `.ymt`-Dateien pro Geschlecht: Packs zusammenführen. |
| Unsichtbare Körperteile oder Löcher | Das Teil verdeckt Haut, die es nicht verdecken sollte, oder eine falsche `_u`/`_r`-Variante; im Cloth-Tool korrigieren. |
| Falsche Teile nach einem Wechsel des Game-Builds | Globale Indizes haben sich verschoben: Nutze das Speichern auf Collection-Basis (Schritt 4). |
| Texturen unscharf oder fehlend | Überdimensionierte `.ytd`: siehe [Streaming und Asset-Limits](streaming.md). |

## Nächste Schritte

- [Streaming und Asset-Limits](streaming.md).

<small>Quellen: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Abgerufen am 2026-12-13.</small>
