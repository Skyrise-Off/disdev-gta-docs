---
title: "Asset Escrow"
parent: "Podstawy FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/pl/fivem/basics/asset-escrow.html"
description: "Asset Escrow to ochrona Cfx dla płatnych resource'ów: kod jest szyfrowany, a serwer, który nie posiada zasobu, nie może go uruchomić (konsola: \"You lack the…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow to ochrona Cfx dla płatnych resource'ów: kod jest szyfrowany, a serwer, który nie posiada zasobu, nie może go uruchomić (konsola: "You lack the required entitlement").

- **Szyfrowane:** pliki Lua oraz modele YFT, YDD i YDR. Pliki NUI nie są szyfrowane.
- **Zostają otwarte:** `fxmanifest.lua`, pliki inne niż Lua i każda ścieżka z `escrow_ignore` (pojedyncze pliki lub wzorce glob, np. `'stream/**/*.yft'`).
- **Wysyłka:** na portal.cfx.re utwórz zasób z pliku zip (maks. 1 GB); ponowne wysłanie zastępuje wersję dla nowych pobrań.
- **Sprzedaż:** przez pakiet Tebex, który dostarcza zasób; kupujący dostaje go na koncie Cfx i e-mailem. Zasobów nie można przenieść na inne konto; zasób w subskrypcji przestaje działać po jej zakończeniu.
- Dodatkowa obfuskacja kodu nie jest potrzebna. Escrow nie jest jeszcze dostępny w FiveM dla GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Źródła: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Sprawdzono 2026-12-13.</small>
