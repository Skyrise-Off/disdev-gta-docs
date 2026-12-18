---
title: "Použití DisDev IPL"
parent: "Průvodce pro vývojáře"
grand_parent: "Místa"
nav_order: 7
permalink: "/cs/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL je samostatný resource (bez frameworku, bez závislostí), který načítá interiéry a stavy mapy GTA V a GTA Online z katalogu, synchronizuje volby…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Použití DisDev IPL

DisDev IPL je samostatný resource (bez frameworku, bez závislostí), který načítá interiéry a stavy mapy GTA V a GTA Online z katalogu, synchronizuje volby stylů ze serveru a nabízí malou sadu exportů. Pokud nechceš sám psát načítání, řazení, detekci konfliktů a synchronizaci popsané na stránkách 2 až 6, můžeš ho o práci požádat. Je pod licencí MIT.

Tato stránka je rychlý přehled. Úplný seznam interiérů a styly a souřadnice každého z nich jsou v dokumentaci repozitáře DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Nedodává žádný herní soubor: každé IPL, interiér a entity set se načítá podle názvu z vlastní hry hráče. Není spojen s Rockstar Games ani Take-Two Interactive ani jimi podporován.

## Instalace

1. Dej složku `disdev-ipl` do `resources`.
2. Přidej `ensure disdev-ipl` do `server.cfg`, **až po zastavení jakéhokoli jiného loaderu IPL** (stránka 5).
3. Spusť server. Konzole vypíše jeden řádek, například `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Nic dalšího není potřeba. Volitelný `config.lua` obsahuje skupiny k načtení (`world`, `online`, `northyankton`, `cayoperico`), volby pro jednotlivé interiéry, seznam interiérů, kterých se nikdy nedotkne, persistenci a cedule. Příkaz serverové konzole `ipl` mění styly pro všechny a zachová je po restartu (ACE `command.ipl`).

## ID interiérů

Interiéry se adresují řetězcovým id z katalogu, například `executive.office.arcadius` nebo `biker.clubhouse.1`. Vypiš je z kódu:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exporty serveru

| Export | Vrací |
|---|---|
| `SetStyle(id, choices, opts?)` | `true`, nebo `false, reason, detail` |
| `GetStyle(id)` | efektivní volby, nebo `nil, reason` |
| `ResetStyle(id)` | `true`, nebo `false, reason` |
| `SetEnabled(id, state)` | `true`, nebo `false, reason, detail` |
| `IsEnabled(id)` | `boolean`, nebo `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true`, nebo `false, reason, detail` (nil `choices` pohled zruší) |
| `ListInteriors(filter?)` | seznam `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | záznam katalogu plus aktuální stav, nebo `nil, reason` |

`choices` přijímá pole `style`, `tint`, `tints`, `variants`, `options` a `sign` (jakékoli jiné pole je odmítnuto). `options` je `{ name = boolean }` s názvy voleb ze záznamu katalogu daného interiéru (pro kancelář Arcadius: `chairs`, `booze`, `cash_01` až `cash_24`, `swag_art`...). `sign` je prostý text u interiérů, které mají ceduli. `opts.persist = false` drží změnu mimo uložený stav.

Důvody vracené při selhání: `unknown_interior`, `invalid_choice`, `needs_build` (detail je potřebný build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Chování, které je dobré znát:

- Každé volání je validováno; neplatné nic nezmění.
- Volání provedené před tím, než je resource připraven, se zařadí do fronty a vrátí `true, 'queued'` (fronta je omezená).
- Lokální serverový event `disdev-ipl:ready` se spustí, když je stav připraven, po každém startu resourcu.
- Volání, které nic nemění, se ignoruje; skutečné změny se publikují nejvýše jednou za 250 ms.
- **Pokud může hráč spustit některé tvé volání** (tlačítko, menu), omez ho na své straně, například jedním voláním na hráče za několik sekund. Každá skutečná změna dorazí ke každému hráči.
- Text cedule je prostý text: `~`, `<` a `>` (formátovací kódy hry) jsou odmítnuty.

## Exporty klienta

Lokální pro hráče.

| Export | Role |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokální náhled, zrušený, když hráč interiér opustí (nejvýše 32 najednou) |
| `GetActive(id)` | Efektivní volby na tomto klientu, nebo `nil, reason` |
| `IsReady(id)` | `true`, jakmile je interiér načten a nastaven |
| `OnReady(id, cb)` | Jednou zavolá `cb(interiorHandle)`, když je interiér načten a nastaven |
| `GetInteriorAt(coords)` | Id katalogu spravovaného interiéru na těchto souřadnicích, nebo `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Libovolné IPL hry podle názvu, s kontrolou buildu, když je build znám |
| `ListInteriors(filter?)` / `GetInterior(id)` | Jako na serveru, dostupnost se ověřuje proti hře tohoto klienta |

```lua
-- client: place your own objects once the interior is loaded and set
exports['disdev-ipl']:OnReady('executive.office.arcadius', function(interior)
    -- create your props here; 'interior' is the game's interior handle
end)

-- client: re-place them after each change of style
AddEventHandler('disdev-ipl:applied', function(id, choices)
    if id == 'executive.office.arcadius' then
        -- rebuild what depends on the style
    end
end)
```

Lokální klientský event `disdev-ipl:applied` (`id`, `choices`) se spustí při vstupu a po každé skutečné změně, takže skripty, které umisťují objekty, je zbytečně neumisťují znovu.

## Kdy ho použít a kdy ne

Použij ho, pokud potřebuješ stylizované, synchronizované interiéry bez psaní logiky načítání. Napiš si vlastní, pokud potřebuješ jen jedno IPL na jednom buildu a chceš nulovou další závislost: stačí stránky 2 a 3. V obou případech provozuj **jeden** loader IPL (stránka 5).

## Časté chyby

- **Provoz DisDev IPL spolu s jiným loaderem IPL.** Varuje, ale druhý nezastaví.
- **Volání `SetStyle` ve smyčce** nebo z eventu spouštěného klientem bez omezení na tvé straně.
- **Umisťování rekvizit před `OnReady`** (interiér ještě nemusí být načten).
- **Předpoklad, že interiér existuje na každém buildu.** Zkontroluj `available` / `reason` z `ListInteriors` nebo `GetInterior`.
- **Zapsání id z jiného loaderu napevno.** Použij id z katalogu.

## Zdroje

Zdroj DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
