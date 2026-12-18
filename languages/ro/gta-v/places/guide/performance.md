---
title: "Performanță și bune practici"
parent: "Ghid pentru dezvoltatori"
grand_parent: "Locuri"
nav_order: 6
permalink: "/ro/gta-v/places/guide/performance.html"
description: "Un script de interioare ar trebui să nu coste nimic când nimeni nu este lângă un interior, puțin când cineva este, și să lase lumea așa cum a găsit-o când…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Performanță și bune practici

Un script de interioare ar trebui să nu coste nimic când nimeni nu este lângă un interior, puțin când cineva este, și să lase lumea așa cum a găsit-o când se oprește. Această pagină listează regulile, fiecare cu modelul de cod care o respectă.

> Numerele de mai jos provin din țintele de proiectare ale DisDev IPL și dintr-un benchmark offline al tick-ului watcher-ului său, nu dintr-o măsurătoare publicată în joc. Cifrele `resmon` din joc trebuie încă luate (**încă neverificat**, listate în notele de proiectare DisDev IPL). Folosește `resmon` pe propriul server pentru confirmare.

## Regulile

### 1. Cost zero în repaus

Starea implicită a unui script de interioare este adormit. O buclă care se trezește la fiecare cadru ca să întrebe „sunt lângă ceva?" este cauza obișnuită a unei resurse costisitoare.

- **Niciun `Wait(0)` decât dacă se desenează ceva în acel cadru.** Desenarea unui panou, cull-ul unei fațade și native-uri similare de la fiecare cadru sunt legitime; verificările de poziție nu.
- **Dormi mult când ești departe.** DisDev IPL doarme 1500 ms când niciun interior nu se află în cele 9 celule de grilă (de câte 256 m) din jurul jucătorului și citește doar acele celule (`client/watcher.lua`). Un benchmark offline al acelui tick a măsurat aproximativ 0,006 ms pe tick, adică aproximativ 0,00 ms în `resmon` (`AUDIT-PERF.md`).
- **Dormi mai puțin doar cât timp se încarcă ceva**: 250 ms lângă un interior pe care jocul nu l-a terminat de încărcat, cel mult 20 s, apoi înapoi la repaus.
- **Nicio buclă deloc când nu este configurat nimic.** Un thread de panou pornește doar dacă este setat un text de panou; thread-ul de culling există doar pentru intrările care îl cer.

### 2. Lucru la fiecare cadru doar în interior

```lua
-- check "inside" every 500 ms, work every frame only while inside, sleep otherwise
local inside, nextCheck = false, 0
while not state.stop do
    if GetGameTimer() >= nextCheck then
        inside = GetInteriorFromEntity(PlayerPedId()) == interior
        nextCheck = GetGameTimer() + 500
    end
    if inside then drawThing(); Wait(0) else Wait(500) end
end
```

Fără acea verificare, o buclă condiționată doar de distanță continuă să deseneze cât timp jucătorul stă pe stradă în rază (pagina 4, rețeta 3; `client/apply.lua`, `Apply.whileInside`).

### 3. Aplică diferența, dă refresh o singură dată

- Compară starea țintă cu `IsInteriorEntitySetActive` și schimbă doar ce diferă (pagina 3).
- Un singur `RefreshInterior(interior)` pe lot și niciunul când nu s-a schimbat nimic.
- Grupează scrierile pe server: o singură scriere de state bag pe tick sau cel mult la 250 ms, oricâte schimbări au avut loc (pagina 4, rețeta 2).
- Un apel care nu schimbă nimic trebuie să se întoarcă imediat și să nu publice nimic (API-ul DisDev IPL ignoră un apel care nu schimbă nimic; README).

### 4. Nu încărca ce jucătorul nu poate vedea

- Ține scenele îndepărtate oprite implicit (North Yankton, insula Cayo Perico: `northyankton = false`, `cayoperico = false` în `config.lua`).
- Cere entity sets, nuanțe și timecycle-uri **doar când jucătorul este aproape** (IPL-urile în sine sunt cerute devreme și încărcate de joc în funcție de distanță; seturile se aplică la apropiere). Acesta este designul lui `client/watcher.lua` și `client/apply.lua`.
- Sari peste interioarele pe care build-ul nu le poate afișa (pagina 1). Nu cere niciodată un pachet lipsă.

### 5. Descarcă și dă înapoi

Tot ce înregistrezi trebuie dat înapoi la ieșire sau la oprirea resursei.

| Ce ai luat | Cum îl dai înapoi |
|---|---|
| Un render target | `ReleaseNamedRendertarget(name)`, doar dacă tu l-ai înregistrat și când ultimul lui utilizator se oprește (pagina 4) |
| Un film scaleform | `SetScaleformMovieAsNoLongerNeeded(movie)` |
| Un model pe care l-ai cerut | `SetModelAsNoLongerNeeded(hash)` |
| Un obiect pe care l-ai creat | `DeleteObject` / șterge în `onResourceStop` |
| Un IPL pe care l-ai eliminat (o „stare veche") | `RequestIpl(name)` din nou când starea ta este oprită (`client/apply.lua`: `removedIpls`) |
| Un IPL pe care l-ai cerut | `RemoveIpl(name)` când nu mai este dorit, și doar nume pe care tu le-ai cerut |
| Un thread | Un flag `stop` pe care thread-ul îl citește; setează-l la ieșire |
| Un flag de lume setat pentru un loc | Flag-ul invers (minimapa insulei și a prologului din DisDev IPL este activată doar cât timp jucătorul este aproape și oprită după aceea, `client/specials.lua`) |

La oprirea resursei, anulează-ți schimbările (`onResourceStop`): DisDev IPL își oprește panourile și dă înapoi ce a schimbat (`Watcher.stop`, `Signage.stopAll`).

> **Încă neverificat:** dacă jocul însuși descarcă și reîncarcă un interior când jucătorul pleacă nu este documentat în sursele noastre. DisDev IPL presupune că poate („jocul îl poate descărca") și reaplică la întoarcere. Fă la fel și nu păstra în cache starea entity sets între vizite.

### 6. Persistență

**Serverul** deține starea aleasă, **clientul** doar o afișează.

- Stochează alegerea pe server: DisDev IPL folosește key-value store-ul resursei, o cheie pentru fiecare interior schimbat, cu dimensiune limitată (`server/persist.lua`: `SetResourceKvp`, `GetResourceKvpString`, `DeleteResourceKvp`, `StartFindKvp`). Nu este nevoie de SQL pentru o stare mică; folosește baza ta de date dacă starea aparține unui jucător sau unei proprietăți.
- Validează ce citești înapoi: id-urile necunoscute și valorile invalide sunt ignorate, cheile greșite sunt șterse (`Persist.readAll`).
- **Nu** salva la fiecare schimbare dintr-o rafală. Folosește debounce sau salvează doar cheile care diferă de valoarea implicită.
- Un client nu decide niciodată starea salvată.

### 7. Fii un vecin bun

- **Un singur loader de IPL-uri pe server** (pagina 5).
- **Nu atinge IPL-uri pe care nu le-ai cerut.** Ține evidența propriului set.
- **Niciun fișier de joc în resursa ta.** DisDev IPL nu livrează niciun fișier Rockstar: IPL-urile, interioarele și entity sets se încarcă după nume din jocul propriu al jucătorului.
- **Nu face testele parte din clientul livrat**; ține unealta de depanare oprită implicit și fără cost când este oprită (DisDev IPL: niciun thread nu rulează când `disdev_ipl_debug` este oprit).
- **Documentează fiecare nume pe care îl folosești** (IPL, set, archetype) cu build-ul de care are nevoie, ca următorul dezvoltator să nu ghicească.

## Măsurare

- `resmon true` în consola F8 deschide monitorul de resurse (utilizare `resmon <true|false>`, [docs.fivem.net/docs/client-manual/console-commands/](https://docs.fivem.net/docs/client-manual/console-commands/); cere clientul în modul developer). Uită-te la coloana CPU a resursei tale în timp ce stai pe stradă, la ușă și în interior.
- Testează o rafală (40 de schimbări de stil la rând) ca să vezi ce costă schimbările, nu doar starea stabilă. Acesta este planul prescris de auditul de performanță al DisDev IPL.

> **Încă neverificat:** planul de audit folosește și comanda `profiler` pentru o vedere la nivel de funcție. Acea comandă nu se află în documentația noastră locală FiveM, deci nu este descrisă aici; verifică documentația oficială înainte de a o adăuga.

## Greșeli frecvente

- **`Wait(0)` pentru a detecta poziția.** Interoghează lent și condiționează lucrul de la fiecare cadru.
- **Verificarea fiecărui interior din catalog la fiecare tick** în loc de celulele din jurul jucătorului.
- **Un refresh pentru fiecare set** în loc de unul pentru fiecare lot.
- **Reîncărcarea întregii stări la fiecare mișcare a jucătorului.** Aplică diferența.
- **Scurgerea unui render target, a unui film, a unui model sau a unui thread** când jucătorul pleacă sau resursa se oprește.
- **Eliminarea IPL-urilor pe care nu le-ai cerut** ca să „faci curat".
- **Scrierea stării salvate de pe client** sau salvarea la fiecare tastă apăsată.
- **Persistarea valorilor doar de runtime** (handle-uri, id-uri de thread). Persistă doar nume și alegeri.

## Surse

- Sursa DisDev IPL: `client/watcher.lua`, `client/apply.lua`, `client/signage.lua`, `client/specials.lua`, `server/state.lua`, `server/persist.lua`, `config.lua`
- Note de proiectare DisDev IPL (§7.3)
- [`SetResourceKvp`](https://docs.fivem.net/natives/?_0x21C7A35B), `GetResourceKvpString.md`
- [`ReleaseNamedRendertarget`](https://docs.fivem.net/natives/?_0xE9F6FFE837354DD4), [`SetScaleformMovieAsNoLongerNeeded`](https://docs.fivem.net/natives/?_0x1D132D614DD86811)
