---
title: "Összes jármű"
parent: "Járművek"
grand_parent: "GTA V"
nav_order: 0
permalink: "/hu/gta-v/vehicles/all.html"
icon: "search"
description: "A GTA V és a GTA Online 921 járműve egy oldalon. Keress név, modell vagy márka szerint, vagy szűrj energia, osztály, márka és frissítés szerint; a cím…"
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Összes jármű

A GTA V és a GTA Online 921 járműve egy oldalon. Keress név, modell vagy márka szerint, vagy szűrj energia, osztály, márka és frissítés szerint; a cím megőrzi a szűrőket, így megoszthatod.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Név, modell vagy márka keresése" aria-label="Név, modell vagy márka keresése">
<div class="dd-chips" role="group" aria-label="Energia"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Mind</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektromos</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzin</button><button type="button" class="dd-chip dd-vchip" data-v="none">Nincs motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Osztály</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Márka</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Frissítés</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Szűrők törlése</button></div>
</div>
<p class="dd-empty" hidden>Egy jármű sem felel meg ezeknek a szűrőknek.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Ehhez az oldalhoz JavaScript kell. Böngészd a járműveket osztályonként a <a href="catalogue/">katalógusban</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Másolás","copied":"Másolva","labelClass":"Osztály","usedBy":"Használja","noBrand":"Nincs márka","noImage":"Nincs kép","fuel":{"label":"Energia","tip":"Elektromos: a játék adataiban a FLAG_IS_ELECTRIC jelző. Nincs motor: kerékpárok, pótkocsik és vasúti kocsik. Benzin: minden más jármű.","petrol":"Benzin","electric":"Elektromos","none":"Nincs motor"},"trunk":{"label":"Csomagtartó","source":"Forrás","loc":{"front":"Elöl","rear":"Hátul","both":"Elöl és hátul","none":"Nincs","unknown":"Ismeretlen","n/a":"—"},"frontOnlyKnown":"Elöl (hátsó ismeretlen)","notRear":"Hátul nincs (első ismeretlen)","src":{"observed":"megfigyelés a játékban","measured":"játékon belüli mérés (build 3889)","flags":"vehicles.meta jelzők","type":"járműtípus"},"edition":"Kiadás","enhanced":"Csak Enhanced","enhancedLong":"Csak a GTA V Expanded & Enhanced Editionben (PS5, Xbox Series X|S, PC Enhanced). Benne van a játék adataiban (mpg9ec DLC-csomag), de FiveM Legacy szerveren nem jelenik meg (3889-es game builden ellenőrizve)."},"one":"1 jármű","count":"{n} jármű","allBrands":"Összes márka","allClasses":"Összes osztály","allUpdates":"Összes frissítés","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
