---
title: "Alle Fahrzeuge"
parent: "Fahrzeuge"
grand_parent: "GTA V"
nav_order: 0
permalink: "/de/gta-v/vehicles/all.html"
icon: "search"
description: "Die 921 Fahrzeuge von GTA V und GTA Online auf einer Seite. Suche nach Name, Modell oder Marke oder filtere nach Antrieb, Klasse, Marke und Update; die…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Alle Fahrzeuge

Die 921 Fahrzeuge von GTA V und GTA Online auf einer Seite. Suche nach Name, Modell oder Marke oder filtere nach Antrieb, Klasse, Marke und Update; die Adresse behält die Filter, du kannst sie teilen.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Name, Modell oder Marke suchen" aria-label="Name, Modell oder Marke suchen">
<div class="dd-chips" role="group" aria-label="Antrieb"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Alle</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektrisch</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzin</button><button type="button" class="dd-chip dd-vchip" data-v="none">Ohne Motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Klasse</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marke</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Update</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Filter zurücksetzen</button></div>
</div>
<p class="dd-empty" hidden>Kein Fahrzeug passt zu diesen Filtern.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Diese Seite braucht JavaScript. Durchsuche die Fahrzeuge Klasse für Klasse im <a href="catalogue/">Katalog</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopieren","copied":"Kopiert","labelClass":"Klasse","usedBy":"Genutzt von","noBrand":"Keine Marke","noImage":"Kein Bild","fuel":{"label":"Antrieb","tip":"Elektrisch: Flag FLAG_IS_ELECTRIC der Spieldaten. Ohne Motor: Fahrräder, Anhänger und Eisenbahnwagen. Benzin: alle anderen Fahrzeuge.","petrol":"Benzin","electric":"Elektrisch","none":"Ohne Motor"},"trunk":{"label":"Kofferraum","source":"Quelle","loc":{"front":"Vorne","rear":"Hinten","both":"Vorne und hinten","none":"Keiner","unknown":"Unbekannt","n/a":"—"},"frontOnlyKnown":"Vorne (hinten unbekannt)","notRear":"Nicht hinten (vorne unbekannt)","src":{"observed":"Beobachtung im Spiel","measured":"Messung im Spiel (Build 3889)","flags":"Flags in vehicles.meta","type":"Fahrzeugtyp"},"edition":"Edition","enhanced":"Nur Enhanced","enhancedLong":"Nur in GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). In den Spieldaten (DLC-Paket mpg9ec), erscheint aber nicht auf einem FiveM-Legacy-Server (geprüft mit Game-Build 3889)."},"one":"1 Fahrzeug","count":"{n} Fahrzeuge","allBrands":"Alle Marken","allClasses":"Alle Klassen","allUpdates":"Alle Updates","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
