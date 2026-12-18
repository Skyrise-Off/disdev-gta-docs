---
title: "Přidání oblečení"
parent: "Návody"
grand_parent: "FiveM"
nav_order: 8
permalink: "/cs/fivem/tutorials/clothing.html"
description: "Add-on oblečení přidává nové kusy multiplayerovým postavám (mp_m_freemode_01 pro muže, mp_f_freemode_01 pro ženy), aniž by nahrazovalo oblečení samotné hry.…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Přidání oblečení

Add-on oblečení přidává nové kusy multiplayerovým postavám (`mp_m_freemode_01` pro muže, `mp_f_freemode_01` pro ženy), aniž by nahrazovalo oblečení samotné hry. Takto fungují balíčky uniforem (často nazývané balíčky ve stylu EUP).

{: .warning }
**Pozor:** Používej jen balíčky, na jejichž použití máš právo. Mnoho balíčků uniforem podléhá podmínkám svých autorů; nestreamuj obsah vytažený z placených nebo uniklých balíčků.

## Jak se pojmenovává add-on balíček

Každý balíček má **název kolekce**, například `mp_m_freemode_01_mypack`. Jím začíná každý soubor balíčku:

| Soubor | Role |
|---|---|
| `mp_m_freemode_01_mypack.ymt` | Seznam drawables a textur balíčku pro mužský model |
| `mp_m_freemode_01_mypack^jbib_000_u.ydd` | Drawable 0 komponenty `jbib` (vrchní díly) |
| `mp_m_freemode_01_mypack^jbib_diff_000_a_uni.ytd` | Textura `a` onoho drawable |
| `mp_m_freemode_01_p_mypack^p_head_000.ydd` | Prop (klobouky: `p_head`) |
| `mp_m_freemode_01_mypack.meta` (volitelné) | Data obchodu (`SHOP_PED_APPAREL_META_FILE`) |

Stejná sada existuje s `mp_f_freemode_01` pro ženský model. Všechny názvy jsou malými písmeny.

## 1. Sestavení resourcu

Nástroje jako grzyClothTool nebo durty-cloth-tool vygenerují celý resource z tvých modelů. Typický výsledek:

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
**Poznámka:** Soubory `.meta` jsou potřeba jen pro data obchodu (názvy, ceny, outfity používané obchody samotné hry). Bez nich se kusy stále streamují a dají se vybrat podle indexu.

## 2. Spuštění

```cfg
ensure mypack
```

Balíčky s oblečením spusť před resourcem s menu oblečení. Pro načtení se znovu připoj.

## 3. Znej limity

| Limit | Hodnota (ověřeno komunitou, mění se s buildem) |
|---|---|
| Drawables na komponentu, na `.ymt` | 128 (`000` až `127`); větší sady rozděl do několika balíčků |
| Textury na drawable | 26 (`a` až `z`) |
| Soubory `.ymt` na pohlaví | celkem asi 80 až 100, včetně hry; příliš mnoho shodí `SetPlayerModel` |
| Propy v celé hře, na pohlaví | asi 255 (hra a add-ony dohromady) |

{: .tip }
**Tip:** Slučuj malé balíčky do několika větších pomocí nástroje na oblečení: počet souborů `.ymt` je limit, na který servery narazí nejdřív.

## 4. Ukládej oblečení ve skriptech správně

Každá aktualizace hry přidává oficiální kolekce **před** vlastní, takže globální index kusu z add-onu se po změně [buildu](../basics/sv-enforcegamebuild.md) mění. Ukládej kus jako **název kolekce + lokální index** pomocí nativů kolekcí (`GetPedDrawableVariationCollectionName`, `GetPedDrawableVariationCollectionLocalIndex`, `SetPedCollectionComponentVariation`) a outfity budou po aktualizacích dál fungovat.

## Řešení potíží

| Problém | Oprava |
|---|---|
| Kusy se v menu neobjevují | Balíček není spuštěn, názvy neodpovídají názvu kolekce v `.ymt`, nebo menu kešuje staré počty: restartuj ho. |
| Pád při změně modelu hráče | Příliš mnoho souborů `.ymt` na pohlaví: sluč balíčky. |
| Neviditelné části těla nebo díry | Kus skrývá kůži, kterou neměl, nebo je špatná varianta `_u`/`_r`; oprav v nástroji na oblečení. |
| Špatné kusy po změně buildu hry | Globální indexy se posunuly: ukládej podle kolekcí (krok 4). |
| Textury rozmazané nebo chybějící | Příliš velké `.ytd`: viz [Streamování a limity assetů](streaming.md). |

## Další kroky

- [Streamování a limity assetů](streaming.md).

<small>Zdroje: [Cfx: data files (SHOP_PED_APPAREL_META_FILE)](https://docs.fivem.net/docs/game-references/data-files/), [Cfx: drawable components and props by collection](https://docs.fivem.net/docs/scripting-manual/using-new-game-features/collection-based-natives/), [Cfx forum: stream clothes and props as add-ons](https://forum.cfx.re/t/how-to-stream-clothes-and-props-as-addons-for-mp-freemode-models/3345474), [durty-cloth-tool wiki: YMT game limit](https://github.com/DurtyFree/durty-cloth-tool/wiki/YMT-Game-Limit-And-Crash-Issues). Navštíveno 2026-12-13.</small>
