---
title: "Używanie DisDev IPL"
parent: "Poradnik dla deweloperów"
grand_parent: "Miejsca"
nav_order: 7
permalink: "/pl/gta-v/places/guide/using-disdev-ipl.html"
description: "DisDev IPL to samodzielny resource (bez frameworka i zależności), który ładuje interiory GTA V i GTA Online oraz stany mapy z katalogu, synchronizuje wybory…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Używanie DisDev IPL

DisDev IPL to samodzielny resource (bez frameworka i zależności), który ładuje interiory GTA V i GTA Online oraz stany mapy z katalogu, synchronizuje wybory stylów z serwera i udostępnia niewielki zestaw exportów. Jeśli nie chcesz sam pisać ładowania, kolejności, wykrywania konfliktów i synchronizacji opisanych na stronach 2-6, możesz poprosić go o wykonanie tej pracy. Jest na licencji MIT.

Ta strona to krótki przewodnik. Pełna lista interiorów oraz style i współrzędne każdego z nich są w dokumentacji repozytorium DisDev IPL.

<!-- TODO: add the repository link here once the GitHub organisation rename is done -->

Nie dostarcza żadnego pliku gry: każdy IPL, interior i entity set jest ładowany po nazwie z własnej gry gracza. Nie jest powiązany z Rockstar Games ani Take-Two Interactive i nie ma ich poparcia.

## Instalacja

1. Umieść folder `disdev-ipl` w `resources`.
2. Dodaj `ensure disdev-ipl` do `server.cfg`, **po zatrzymaniu każdego innego loadera IPL** (strona 5).
3. Uruchom serwer. Konsola wypisze jedną linię, na przykład `[disdev-ipl] 1.0.0 ready: 214 interiors on build 3889 (Legacy), 0 skipped, 0 conflicts.`

Nic więcej nie jest wymagane. Opcjonalny `config.lua` zawiera grupy do załadowania (`world`, `online`, `northyankton`, `cayoperico`), wybory dla poszczególnych interiorów, listę interiorów, których nigdy nie dotykać, trwałość i szyldy. Komenda konsoli serwera `ipl` zmienia style dla wszystkich i zachowuje je po restarcie (ACE `command.ipl`).

## Identyfikatory interiorów

Interiory są adresowane ciągiem znaków z katalogu, takim jak `executive.office.arcadius` lub `biker.clubhouse.1`. Wylistuj je z kodu:

```lua
local list = exports['disdev-ipl']:ListInteriors({ family = 'executive', available = true })
for _, i in ipairs(list) do print(i.id, i.name, i.minBuild, i.enabled) end
```

## Exporty serwera

| Export | Zwraca |
|---|---|
| `SetStyle(id, choices, opts?)` | `true` lub `false, reason, detail` |
| `GetStyle(id)` | efektywne wybory lub `nil, reason` |
| `ResetStyle(id)` | `true` lub `false, reason` |
| `SetEnabled(id, state)` | `true` lub `false, reason, detail` |
| `IsEnabled(id)` | `boolean` lub `nil, reason` |
| `SetPlayerView(src, id, choices?)` | `true` lub `false, reason, detail` (`choices` równe nil czyści widok) |
| `ListInteriors(filter?)` | lista `{ id, name, family, dlc, minBuild, available, reason?, enabled }` |
| `GetInterior(id)` | wpis katalogu plus bieżący stan lub `nil, reason` |

`choices` przyjmuje pola `style`, `tint`, `tints`, `variants`, `options` i `sign` (każde inne pole jest odrzucane). `options` to `{ name = boolean }` z nazwami opcji z wpisu katalogu interioru (dla biura Arcadius: `chairs`, `booze`, `cash_01` do `cash_24`, `swag_art`...). `sign` to zwykły tekst w interiorach, które mają szyld. `opts.persist = false` wyłącza zmianę ze zapisanego stanu.

Powody zwracane przy niepowodzeniu: `unknown_interior`, `invalid_choice`, `needs_build` (szczegół to wymagany build), `enhanced_only`, `disabled`, `invalid_player`, `too_many_views`.

```lua
-- server: same style for every player, kept after a restart
exports['disdev-ipl']:SetStyle('executive.office.arcadius', { style = 'rich', options = { cash_05 = true }, sign = 'My Company' })

-- server: only one player sees the owner's decor (not persistent, cleared on drop)
exports['disdev-ipl']:SetPlayerView(source, 'biker.clubhouse.1', { style = 'brick' })
```

Co warto wiedzieć:

- Każde wywołanie jest walidowane; nieprawidłowe nic nie zmienia.
- Wywołanie wykonane, zanim resource jest gotowy, trafia do kolejki i zwraca `true, 'queued'` (kolejka jest ograniczona).
- Lokalny event serwera `disdev-ipl:ready` wywołuje się, gdy stan jest gotowy, po każdym starcie resource'a.
- Wywołanie, które nic nie zmienia, jest ignorowane; prawdziwe zmiany są publikowane najwyżej raz na 250 ms.
- **Jeśli gracz może wywołać jedno z twoich wywołań** (przycisk, menu), ogranicz je po swojej stronie, na przykład jedno wywołanie na gracza co kilka sekund. Każda prawdziwa zmiana trafia do wszystkich graczy.
- Tekst szyldu to zwykły tekst: `~`, `<` i `>` (kody formatowania gry) są odrzucane.

## Exporty klienta

Lokalne dla gracza.

| Export | Rola |
|---|---|
| `Preview(id, choices)` / `EndPreview(id)` | Lokalny podgląd, usuwany, gdy gracz opuszcza interior (najwyżej 32 naraz) |
| `GetActive(id)` | Efektywne wybory na tym kliencie lub `nil, reason` |
| `IsReady(id)` | `true`, gdy interior jest załadowany i ustawiony |
| `OnReady(id, cb)` | Wywołuje `cb(interiorHandle)` raz, gdy interior jest załadowany i ustawiony |
| `GetInteriorAt(coords)` | Identyfikator katalogu zarządzanego interioru w tych współrzędnych lub `nil` |
| `LoadIpl(name)` / `UnloadIpl(name)` | Dowolny IPL gry po nazwie, ze sprawdzeniem buildu, gdy build jest znany |
| `ListInteriors(filter?)` / `GetInterior(id)` | Jak na serwerze, z dostępnością sprawdzaną względem gry tego klienta |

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

Lokalny event klienta `disdev-ipl:applied` (`id`, `choices`) wywołuje się przy wejściu i po każdej prawdziwej zmianie, więc skrypty umieszczające obiekty nie robią tego bez potrzeby.

## Kiedy używać, a kiedy nie

Użyj go, jeśli potrzebujesz interiorów ze stylami i synchronizacją bez pisania logiki ładowania. Napisz własny kod, jeśli potrzebujesz tylko jednego IPL-a na jednym buildzie i chcesz zero dodatkowych zależności: strony 2 i 3 wystarczą. W obu przypadkach uruchom **jeden** loader IPL (strona 5).

## Częste błędy

- **Uruchamianie DisDev IPL razem z innym loaderem IPL.** Ostrzega, ale nie zatrzymuje drugiego.
- **Wołanie `SetStyle` w pętli** lub z eventu wywołanego przez klienta bez limitu po twojej stronie.
- **Umieszczanie propów przed `OnReady`** (interior może jeszcze nie być załadowany).
- **Zakładanie, że interior istnieje na każdym buildzie.** Sprawdź `available` / `reason` z `ListInteriors` lub `GetInterior`.
- **Wpisywanie na sztywno identyfikatorów z innego loadera.** Używaj identyfikatorów z katalogu.

## Źródła

Źródło DisDev IPL: `README.md`, `server/api.lua`, `client/api.lua`, `config.lua`, `server/conflicts.lua`.
