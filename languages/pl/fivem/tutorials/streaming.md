---
title: "Streaming i limity assetów"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 9
permalink: "/pl/fivem/tutorials/streaming.html"
description: "\"Streaming\" to sposób, w jaki FiveM wysyła graczom własne pliki gry (modele, tekstury, mapy, kolizje) i ładuje je tak jak własne pliki gry. Jest prosty w…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Streaming i limity assetów

"Streaming" to sposób, w jaki FiveM wysyła graczom własne pliki gry (modele, tekstury, mapy, kolizje) i ładuje je tak jak własne pliki gry. Jest prosty w użyciu, ale ciężkie zasoby to pierwsza przyczyna niewidocznych aut, brakujących tekstur i długich pobrań.

## Jak działa folder stream

- Każdy plik w folderze `stream/` resource'a (razem z podfolderami) jest wysyłany klientom i rejestrowany w grze. Nie potrzeba żadnej linii w manifeście.
- W FiveM for GTAV Enhanced folder `stream_enhanced/` jest ładowany **zamiast** `stream/`, jeśli istnieje. Jeden resource może zawierać oba, by obsłużyć Legacy i Enhanced.
- Pliki są dopasowywane **po nazwie**. Dwa resource'y strumieniujące `police.yft` walczą: wygrywa ten, który wystartował później. Plik nazwany jak plik gry zastępuje go.
- Pliki danych (`.meta`) nie są strumieniowane: deklaruj je przez `files` i `data_file` (zob. [Dodawanie pojazdów](vehicles.md)).

| Rozszerzenie | Zawartość |
|---|---|
| `.yft` | Model fragmentowy (pojazdy, obiekty do zniszczenia) |
| `.ydr` | Model drawable (propy) |
| `.ydd` | Słownik drawable (ubrania, części pedów) |
| `.ytd` | Słownik tekstur |
| `.ybn` | Kolizja |
| `.ymap` / `.ytyp` | Rozmieszczenie mapy / archetypy |
| `.ymt` | Dane wariantów peda (ubrania) |
| `.ypt` | Efekty cząsteczkowe |

## 1. Zwracaj uwagę na ostrzeżenia o rozmiarze

Gdy resource startuje, konsola serwera sprawdza każdy strumieniowany zasób. Powyżej pewnego rozmiaru wypisuje ostrzeżenie, takie jak:

```text
Asset mypack/myvehicle.ytd uses 42.5 MiB of physical memory. Oversized assets can and WILL lead to streaming issues (such as models not loading/rendering).
```

{: .warning }
**Uwaga:** Traktuj każde ostrzeżenie jak błąd. Cel społeczności to **poniżej 16 MiB pamięci fizycznej na zasób**; ostrzeżenia robią się głośniejsze powyżej 32 i 48 MiB. Te progi pochodzą z testów społeczności, a nie z oficjalnej tabeli Cfx.

## 2. Optymalizuj tekstury

Tekstury (`.ytd`) to prawie zawsze problem: pojedyncza tekstura 4096×4096 waży więcej niż cały dobrze zrobiony samochód.

1. Otwórz `.ytd` w edytorze tekstur ([Narzędzia do zasobów](asset-tools.md): CodeWalker lub OpenIV) i wyeksportuj tekstury.
2. Zmniejsz duże: 4096 → 2048 lub 1024 jest w grze niewidoczne na większości powierzchni. Trzymaj rozmiary będące potęgami dwójki (512, 1024, 2048).
3. Zapisuj w skompresowanych formatach DXT: DXT1 (BC1) bez przezroczystości, DXT5 (BC3) z przezroczystością. Formaty nieskompresowane (A8R8G8B8) są od czterech do ośmiu razy większe.
4. Wygeneruj mipmapy, inaczej tekstura migocze z dystansu i kosztuje więcej pamięci.
5. Zaimportuj z powrotem do `.ytd` i sprawdź konsolę jeszcze raz.

{: .tip }
**Wskazówka:** Napraw paczkę źródłową raz, zamiast na każdym serwerze: jeśli sprzedajesz lub udostępniasz zasoby, dostarczaj je od razu poniżej 16 MiB.

## 3. Utrzymuj rozsądne pobrania

- Każdy gracz pobiera wszystko, co strumieniujesz, przy pierwszym dołączeniu i ponownie po każdej zmianie. Usuń to, czego nie używasz.
- Grupuj wiele małych plików w kilka resource'ów zamiast setek drobnych.
- Gracze z małą ilością pamięci mogą obniżyć `str_maxVehicleTextureRes` (konsola klienta, domyślnie `1024`), żeby ograniczyć tekstury pojazdów kosztem jakości.

## 4. Legacy i Enhanced

Zasoby zrobione dla GTA V Legacy (Gen8) trzeba przekonwertować dla FiveM for GTAV Enhanced (Gen9). **Alchemist** od Cfx (Windows 11, z [Cfx Portal](https://portal.cfx.re/)) konwertuje folder zasobów Legacy i potrafi też oczyścić ("refine") zasoby Legacy zrobione starymi narzędziami. Umieść przekonwertowane pliki w `stream_enhanced/`.

## Rozwiązywanie problemów

| Problem | Rozwiązanie |
|---|---|
| Auto lub prop niewidoczny albo tylko niska szczegółowość | Zbyt duży zasób: zmniejsz jego tekstury. |
| Tekstury pojawiają się i znikają podczas jazdy | Za dużo strumieniowanej pamięci wokół gracza: najpierw zoptymalizuj największe pliki `.ytd`. |
| Dwa różne modele pod tą samą nazwą | Dwa resource'y strumieniują plik o tej samej nazwie: zmień nazwę jednego lub usuń go. |
| Zmiany niewidoczne | `refresh`, restart resource'a i ponowne połączenie (klienci buforują strumieniowane pliki). |
| Zasób działa na Legacy, nie na Enhanced | Nieprzekonwertowany: przepuść go przez Alchemist i użyj `stream_enhanced/`. |

## Następne kroki

- [Narzędzia do zasobów](asset-tools.md).

<small>Źródła: [Cfx: introduction to resources](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/), [Cfx: what's changed in FiveM for GTAV Enhanced (stream_enhanced)](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: client console commands (str_maxVehicleTextureRes)](https://docs.fivem.net/docs/client-manual/console-commands/), [Cfx forum: optimize texture size, fixing oversized assets](https://forum.cfx.re/t/how-to-optimize-texture-size-fixing-oversized-assets-bring-any-texture-dictionary-under-16-mb-physical-memory/1764640), [Cfx: Alchemist](https://docs.fivem.net/docs/alchemist/). Sprawdzono 2026-12-13.</small>
