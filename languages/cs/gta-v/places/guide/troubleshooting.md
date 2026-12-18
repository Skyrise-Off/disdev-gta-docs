---
title: "Řešení potíží"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 5
permalink: "/cs/gta-v/places/guide/troubleshooting.html"
description: "Když je interiér černý, prázdný, chybí mu podlaha, bliká nebo je „pomíchaný“, příčina je téměř vždy na krátkém seznamu. Tato stránka nejdřív dává tabulku…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Řešení potíží

Když je interiér černý, prázdný, chybí mu podlaha, bliká nebo je „pomíchaný“, příčina je téměř vždy na krátkém seznamu. Tato stránka nejdřív dává tabulku příznaků, pak kontroly v pořadí, které příčinu najde nejrychleji.

> Jako fakt uvádíme jen příčiny, které jsme ověřili v herních datech, dokumentaci FiveM nebo běžícím kódu. Příčiny pravděpodobné, ale nepotvrzené, říkají **pravděpodobně**. Mezery jsou označeny **zatím neověřeno**.

## Tabulka příznaků

| Příznak | Ověřená nebo pravděpodobná příčina | Kontrola | Oprava |
|---|---|---|---|
| Interiér je **černý nebo prázdný**, bez rekvizit | Build hry je pro daný balíček příliš starý | Klientské `GetGameBuildNumber()` proti tabulce balíčků (stránka 1) | Zvyš `sv_enforceGameBuild` alespoň na build balíčku, nebo interiér na starších buildech skryj |
| Totéž | IPL nebylo nikdy vyžádáno, nebo ho odebral jiný skript | `IsIplActive(name)` v konzoli F8 | Vyžádej ho; zjisti, kdo ho odebírá (viz „dva resourcy s IPL“) |
| Totéž | Interiér se stále streamuje | `IsInteriorReady(interior)` je `false` | Počkej a zkus znovu. DisDev IPL zkouší každých 250 ms až 20 s, dokud je hráč poblíž |
| Totéž | Interiér jsi hledal na špatné souřadnici | `GetInteriorAtCoords` vrací `0` | Použij bod uprostřed místnosti |
| Totéž, jen po **aktualizaci hry** | Napevno zapsané ID interiéru už nesedí | Prohledej kód na číselná id | Zjisti id za běhu (pravděpodobná příčina stejných hlášení u jiného loaderu, výzkumné poznámky DisDev IPL, §2.6 bod 1; pravděpodobné, nikoli prokázané) |
| Rekvizity nebo nábytek **chybí**, stěny holé | Entity sety nebyly aplikovány, nebo byly aplikovány dřív, než byl interiér připraven | `IsInteriorEntitySetActive(interior, set)` | Aplikuj po `IsInteriorReady`, pak jednou `RefreshInterior` |
| **Dva styly přes sebe** | Výlučná skupina zůstala napůl zapnutá | Vypiš aktivní sety skupiny | Ostatní vypni (stránka 3) |
| **Špatná barva** nebo žádný odstín | Set nebyl při obarvení aktivní, byl předán špatný typ, nebo je index mimo rozsah | Název setu je řetězec; index je v rozsahu interiéru | Aktivuj, pak `SetInteriorEntitySetColor`, pak refresh |
| **Díra v mapě**, chybí podlaha, budovy jen napůl | Opravná IPL základní mapy nejsou načtena, nebo bylo aplikováno „remove“ IPL bez své náhrady | Porovnej se základním seznamem oprav známého loaderu (`gtav/base.lua`, jehož komentář v manifestu říká „Base IPLs to fix holes“) | Načti opravná a LOD IPL balíčku; remove a náhradu drž pohromadě (stránka 2) |
| **Dvojitá budova**, zdvojené rekvizity, stará fasáda prosvítá novou | IPL původního stavu jsou stále načtena | `IsIplActive` pro každé IPL starého stavu | Odeber IPL starého stavu (stránka 2, „Remove IPL“) |
| Rozbité LOD u vily | „Generic“ IPL vily je stále načteno, když jsi blízko | Vzdálenost od vily | Odeber ho do cca 200 m, nad tuto vzdálenost ho vyžádej zpět (stránka 2) |
| **Fasáda bliká** nebo skrývá interiér (agentury The Contract) | Model fasády zakrývá interiér a musí se vyřadit z vykreslování | Jsi uvnitř a fasáda se stále kreslí | `EnableExteriorCullModelThisFrame(model)` a `DisableOcclusionThisFrame()` každý snímek, jen uvnitř (viz níže) |
| Blikání po přepnutí stylu | **Pravděpodobně:** `RefreshInterior` volán mnohokrát, nebo je stále načten starý stav | Spočítej volání `RefreshInterior` | Jeden refresh na dávku; nejdřív odeber staré IPL |
| **Chybějící textury**, bílé nebo netexturované rekvizity | **Zatím neověřeno:** nemáme dost ověřených důkazů, abychom jmenovali jednu příčinu. Hlášení v bugtrackeru jednoho loaderu se týkají LOD a textur po nových buildech (issues 123, 185, 187, 189, 192 onoho projektu, výzkumné poznámky DisDev IPL, §2.7) | Je přítomno IPL `*_lod` / `*_legacy_fixes` balíčku? **Pravděpodobně** | Načti LOD a opravná IPL balíčku; testuj na přesném buildu |
| Cedule nebo obrazovka s názvem je **prázdná** | Render target není registrován/propojen, film není načten, nebo se kreslí mimo interiér | `IsNamedRendertargetRegistered(name)`, `HasScaleformMovieLoaded(movie)` | Postupuj podle receptu 5 na stránce 4 |
| Archetyp **DIFFERENT** v debug panelu DisDev IPL | Na stejném místě se streamuje vlastní MLO (viz níže) | Řádek panelu `archetype <name> - DIFFERENT (custom MLO?)` | Nech místo vlastnit jedním z nich; DisDev IPL interiér nechá nedotčený |
| Běží **dva resourcy s IPL** | Oba načítají a stylizují stejné interiéry a navzájem se ruší | Konzole serveru, seznam resourců | Zastav všechny kromě jednoho (viz níže) |
| Na Legacy funguje, na **Enhanced** nic | Obsah není v buildu Enhanced, nebo soubor leží ve `stream` | Zjisti platformu (stránka 1) | Soubory jen pro Enhanced dodej ve `stream_enhanced` ([docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)) |

## Archetyp „DIFFERENT“: vlastní MLO na herním interiéru

Balíček map může streamovat vlastní interiér přesně tam, kde je herní interiér. Pak `GetInteriorAtCoords` vrátí **jejich** handle a aplikace herních entity setů na něj nedělá nic užitečného (nebo ho rozbije).

DisDev IPL porovnává archetyp nalezeného interiéru s tím, který očekává:

```lua
local function isOurs(expectedHashes, interior)
    local _, hash = GetInteriorLocationAndNamehash(interior)       -- position, name hash
    return expectedHashes[(hash or 0) & 0xFFFFFFFF] == true
end
```

Když kontrola selže, resource **nechá interiér nedotčený** a vrátí, co tam načetl (`client/apply.lua`: `isOurs`, `markConflict`). Pokud je archetyp záznamu neznámý, kontrola se přeskočí, takže nikdy nevznikne falešný poplach.

Jak to vidět: debug panel DisDev IPL (výchozí stav vypnutý; `setr disdev_ipl_debug true` v `server.cfg`, pak příkaz `/ipldebug`, který potřebuje ACE `command.ipldebug`) vypíše id, archetyp, hash, aktivní sety a build a připojí `DIFFERENT (custom MLO?)`, když archetyp není očekávaný.

Totéž ve vlastním skriptu: jednou si zapiš hash archetypu herního interiéru (vypiš `GetInteriorLocationAndNamehash` uvnitř něj na neupraveném serveru) a za běhu porovnávej. Interiér můžeš také přeskočit podle id pomocí `Config.Disabled` v DisDev IPL.

Typické sestavy, kde se to děje: MLO policejní stanice, autosalonu nebo nemocnice nahrazující to ze základní hry. Bugtracker jednoho loaderu má takových hlášení mnoho (výzkumné poznámky DisDev IPL, §2.7, „Conflits avec des MLO“).

## Dva resourcy s IPL najednou

Dva resourcy, které oba vyžadují a odebírají IPL a přepínají entity sety stejných interiérů, ruší práci toho druhého, v pořadí závislém na načasování startu: výsledky se mění od restartu k restartu.

- DisDev IPL při startu a při startu jakéhokoli resourcu kontroluje tyto přesné názvy resourců: `bob74_ipl`, `fivem-ipl`, `ipl-loader`, `srp_ipl`, `online-interiors`, `ChopShopIPLs`, a vypíše varování `<name> is also running: both will fight over the same interiors. Stop one of them.` (`server/conflicts.lua`). Žádný z nich **nezastaví** a přejmenovaná složka se nezjistí. Jako resource byl ověřen jen název `bob74_ipl`; ostatní názvy jsou zapsány z komunitních seznamů a je třeba je ještě překontrolovat (výzkumné poznámky DisDev IPL, §2.8).
- **Udělej:** provozuj právě jeden loader IPL. Druhý odeber ze `server.cfg` (`ensure`) a restartuj.
- Resource, který na druhém loaderu **závisí** (jeden ze seznamu je popsán jako rozšíření `bob74_ipl`), nelze prostě zastavit; nejdřív si přečti jeho vlastní poznámky.
- Není to loader IPL, ale souvisí: jakýkoli skript, který volá `RemoveIpl` pro názvy, které vyžaduješ také ty.

`GetResourceState` ([`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)) ti řekne, zda jiný resource běží (`started`, `starting`).

## Příliš starý build

Na klientu se starším buildem interiér novějšího balíčku nemusí existovat vůbec. DisDev IPL porovnává `minBuild` interiéru s buildem (klient: `GetGameBuildNumber()`, server: `sv_enforceGameBuild`) a:

- u tohoto interiéru nedělá nic (žádný napůl načtený stav, žádná chyba Lua);
- jednou ohlásí v konzoli serveru: `"<id>" needs game build <n> (sv_enforceGameBuild)`;
- uvede ho jako nedostupný s důvodem `needs_build` (vrací ho `ListInteriors` a `GetInterior`).

Oprava: nastav `sv_enforceGameBuild <build>` v `server.cfg` (jen při startu, „can not be changed at runtime“, [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/)) a restartuj.

## Culling fasády (agentury The Contract a podobné)

Když model fasády zakrývá interiér, řekni rendereru každý snímek, dokud je hráč uvnitř:

```lua
EnableExteriorCullModelThisFrame(modelHash)
DisableOcclusionThisFrame()
```

Spouštěj to ve vlákně, které existuje **jen dokud je hráč uvnitř** onoho interiéru (stránka 4, recept 3). DisDev IPL k tomu používá tag `exteriorCull:<model>` u každého záznamu katalogu. Jiný loader spouští stejnou smyčku s `Wait(0)`, dokud je hráč v místě, což je část, které se vyhnout.

> **Zatím neověřeno:** názvy modelů fasád jednotlivých agentur jsou v `data/mpsecurity.json` DisDev IPL; nevypsali jsme je zde, protože platí jen pro toto DLC.

## Rychlé diagnostické pořadí

1. Je build dost vysoký? (klientské `GetGameBuildNumber()`)
2. Je IPL aktivní? (`IsIplActive`)
3. Dostáváš interiér? (`GetInteriorAtCoords`, `IsValidInterior`, `IsInteriorReady`)
4. Je to ten správný interiér? (`GetInteriorLocationAndNamehash`, porovnej hash)
5. Jsou sety zapnuté? (`IsInteriorEntitySetActive`)
6. Mění ho jiný resource? (seznam resourců; jen jeden loader)

## Časté chyby

- **Ladění setů dřív, než zkontroluješ, že je interiér ten správný.**
- **Předpoklad, že problém je na každém klientu stejný.** Klienti Legacy a Enhanced a klienti na různých buildech se mohou lišit.
- **„Oprava“ konfliktu načtením všeho dvakrát.** Místo toho jeden ze dvou resourců zastav.
- **Umlčení chyby místo kontroly buildu.** Chybějící balíček je fakt konfigurace, nikoli chyba skriptu.
- **Ponechání debug nástroje zapnutého** v produkci; ten v DisDev IPL je výchozně vypnutý a když je vypnutý, nic nestojí.

## Zdroje

- nativy `INTERIOR` (`GetInteriorAtCoords`, `IsInteriorReady`, `GetInteriorLocationAndNamehash`, `IsInteriorEntitySetActive`, `EnableExteriorCullModelThisFrame`), [`DisableOcclusionThisFrame`](https://docs.fivem.net/natives/?_0x3669F1B198DCAA4F), [`GetResourceState`](https://docs.fivem.net/natives/?_0x4039B485)
- [docs.fivem.net/docs/server-manual/server-commands/](https://docs.fivem.net/docs/server-manual/server-commands/), [docs.fivem.net/docs/developers/legacy-vs-enhanced/](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/)
- Zdroj DisDev IPL: `client/apply.lua`, `client/debug.lua`, `client/specials.lua`, `server/conflicts.lua`, `server/api.lua`
- Návrhové poznámky DisDev IPL (§2.6, §2.7, §2.8)
- `bob74_ipl` (MIT, jen ke čtení): `fxmanifest.lua`, `lib/observers/officeCullHandler.lua`
