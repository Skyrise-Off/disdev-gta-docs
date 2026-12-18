---
title: "Aggiungere vestiti"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 8
permalink: "/it/fivem/tutorials/clothing.html"
description: "I vestiti add-on aggiungono nuovi capi ai personaggi multiplayer (mp_m_freemode_01 per gli uomini, mp_f_freemode_01 per le donne) senza sostituire i vestiti…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Aggiungere vestiti

I vestiti add-on aggiungono nuovi capi ai personaggi multiplayer (`mp_m_freemode_01` per gli uomini, `mp_f_freemode_01` per le donne) senza sostituire i vestiti del gioco. I pacchetti di uniformi (spesso chiamati pacchetti in stile EUP) funzionano così.

{: .warning }
**Attenzione:** Usa solo pacchetti che hai il diritto di usare. Molti pacchetti di uniformi sono soggetti ai termini dei loro autori; non caricare in streaming contenuti estratti da pacchetti a pagamento o trapelati.

## Come si chiama un pacchetto add-on

Ogni pacchetto ha un **nome di collezione**, per esempio `mp_m_freemode_01_mypack`. Ogni file del pacchetto inizia con quel nome:

| File | Ruolo |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Elenco dei drawable e delle texture del pacchetto per il modello maschile |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 del componente `jbib` (parte superiore) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Texture `a` di quel drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Un prop (cappelli: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (facoltativo) | Dati dei negozi (`SHOP_PED_APPAREL_META_FILE`) |

Lo stesso insieme esiste con `mp_f_freemode_01` per il modello femminile. I nomi sono tutti in minuscolo.

## 1. Costruisci la resource

Strumenti come grzyClothTool o durty-cloth-tool generano l'intera resource dai tuoi modelli. Un risultato tipico:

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
**Nota:** I file `.meta` servono solo per i dati dei negozi (nomi, prezzi, outfit usati dai negozi del gioco). Senza di essi, i capi vengono comunque caricati in streaming e sono selezionabili per indice.

## 2. Avviala

```cfg
ensure mypack
```

Avvia i pacchetti di vestiti prima della resource del tuo menu dei vestiti. Riconnettiti per caricarli.

## 3. Conosci i limiti

| Limite | Valore (testato dalla community, varia con la build) |
|---|---|
| Drawable per componente, per `.ymt` | 128 (da `000` a `127`); dividi i set più grandi in più pacchetti |
| Texture per drawable | 26 (da `a` a `z`) |
| File `.ymt` per genere | circa 80-100 in totale, gioco incluso; troppi mandano in crash `SetPlayerModel` |
| Prop in tutto il gioco, per genere | circa 255 (gioco e add-on insieme) |

{: .tip }
**Consiglio:** Unisci i pacchetti piccoli in pochi pacchetti più grandi con uno strumento per i vestiti: il numero di file `.ymt` è il limite che i server raggiungono per primo.

## 4. Salva i vestiti nel modo giusto negli script

Ogni aggiornamento del gioco aggiunge collezioni ufficiali **prima** di quelle personalizzate, quindi l'indice globale di un capo add-on cambia dopo un cambio di [build](../basics/sv-enforcegamebuild.md). Salva un capo come **nome della collezione + indice locale** con le native delle collezioni (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`), e gli outfit continuano a funzionare dopo gli aggiornamenti.

## Risoluzione dei problemi

| Problema | Soluzione |
|---|---|
| I capi non compaiono nel menu | Pacchetto non avviato, nomi che non corrispondono al nome della collezione del `.ymt`, oppure il menu mette in cache i vecchi conteggi: riavvialo. |
| Crash quando cambi il modello del giocatore | Troppi file `.ymt` per genere: unisci i pacchetti. |
| Parti del corpo invisibili o buchi | Il capo nasconde la pelle che non dovrebbe, o una variante `_u`/`_r` sbagliata; correggi nello strumento per i vestiti. |
| Capi sbagliati dopo un cambio di build del gioco | Gli indici globali sono cambiati: usa il salvataggio basato sulle collezioni (passaggio 4). |
| Texture sfocate o mancanti | `.ytd` sovradimensionato: vedi [Streaming e limiti degli asset](streaming.md). |

## Prossimi passi

- [Streaming e limiti degli asset](streaming.md).

<small>Fonti: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Consultato il 2026-12-13.</small>
