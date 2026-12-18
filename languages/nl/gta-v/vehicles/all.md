---
title: "Alle voertuigen"
parent: "Voertuigen"
grand_parent: "GTA V"
nav_order: 0
permalink: "/nl/gta-v/vehicles/all.html"
icon: "search"
description: "De 921 voertuigen van GTA V en GTA Online op één pagina. Zoek op naam, model of merk, of filter op energie, klasse, merk en update; het adres bewaart de…"
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Alle voertuigen

De 921 voertuigen van GTA V en GTA Online op één pagina. Zoek op naam, model of merk, of filter op energie, klasse, merk en update; het adres bewaart de filters, zodat je het kunt delen.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Zoek een naam, een model of een merk" aria-label="Zoek een naam, een model of een merk">
<div class="dd-chips" role="group" aria-label="Energie"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Alle</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektrisch</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzine</button><button type="button" class="dd-chip dd-vchip" data-v="none">Geen motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Klasse</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Merk</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Update</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Filters wissen</button></div>
</div>
<p class="dd-empty" hidden>Geen voertuig past bij deze filters.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Deze pagina heeft JavaScript nodig. Bekijk de voertuigen per klasse in de <a href="catalogue/">catalogus</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopiëren","copied":"Gekopieerd","labelClass":"Klasse","usedBy":"Gebruikt door","noBrand":"Geen merk","noImage":"Geen afbeelding","fuel":{"label":"Energie","tip":"Elektrisch: vlag FLAG_IS_ELECTRIC van de spelgegevens. Geen motor: fietsen, aanhangers en treinwagons. Benzine: alle andere voertuigen.","petrol":"Benzine","electric":"Elektrisch","none":"Geen motor"},"trunk":{"label":"Kofferbak","source":"Bron","loc":{"front":"Voor","rear":"Achter","both":"Voor en achter","none":"Geen","unknown":"Onbekend","n/a":"—"},"frontOnlyKnown":"Voor (achter onbekend)","notRear":"Niet achter (voor onbekend)","src":{"observed":"waarneming in het spel","measured":"meting in het spel (build 3889)","flags":"flags van vehicles.meta","type":"voertuigtype"},"edition":"Editie","enhanced":"Alleen Enhanced","enhancedLong":"Alleen in GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Staat in de speldata (DLC-pakket mpg9ec) maar spawnt niet op een FiveM Legacy-server (gecontroleerd op game build 3889)."},"one":"1 voertuig","count":"{n} voertuigen","allBrands":"Alle merken","allClasses":"Alle klassen","allUpdates":"Alle updates","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
