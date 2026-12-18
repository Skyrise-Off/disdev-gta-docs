---
title: "Alla fordon"
parent: "Fordon"
grand_parent: "GTA V"
nav_order: 0
permalink: "/sv/gta-v/vehicles/all.html"
icon: "search"
description: "De 921 fordonen i GTA V och GTA Online på en sida. Sök på namn, modell eller märke, eller filtrera på drivning, klass, märke och uppdatering; adressen…"
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Alla fordon

De 921 fordonen i GTA V och GTA Online på en sida. Sök på namn, modell eller märke, eller filtrera på drivning, klass, märke och uppdatering; adressen behåller filtren så att du kan dela den.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Sök ett namn, en modell eller ett märke" aria-label="Sök ett namn, en modell eller ett märke">
<div class="dd-chips" role="group" aria-label="Drivning"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Alla</button><button type="button" class="dd-chip dd-vchip" data-v="electric">El</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Bensin</button><button type="button" class="dd-chip dd-vchip" data-v="none">Ingen motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Klass</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Märke</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Uppdatering</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Rensa filter</button></div>
</div>
<p class="dd-empty" hidden>Inget fordon matchar dessa filter.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Den här sidan behöver JavaScript. Bläddra bland fordonen klass för klass i <a href="catalogue/">katalogen</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopiera","copied":"Kopierat","labelClass":"Klass","usedBy":"Används av","noBrand":"Inget märke","noImage":"Ingen bild","fuel":{"label":"Drivning","tip":"El: flaggan FLAG_IS_ELECTRIC i spelets data. Ingen motor: cyklar, släp och järnvägsvagnar. Bensin: alla andra fordon.","petrol":"Bensin","electric":"El","none":"Ingen motor"},"trunk":{"label":"Bagageutrymme","source":"Källa","loc":{"front":"Fram","rear":"Bak","both":"Fram och bak","none":"Inget","unknown":"Okänt","n/a":"—"},"frontOnlyKnown":"Fram (bak okänt)","notRear":"Inte bak (fram okänt)","src":{"observed":"iakttagelse i spelet","measured":"mätning i spelet (build 3889)","flags":"flaggor i vehicles.meta","type":"fordonstyp"},"edition":"Utgåva","enhanced":"Bara Enhanced","enhancedLong":"Bara i GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Finns i speldatan (DLC-paket mpg9ec) men dyker inte upp på en FiveM Legacy-server (kontrollerat med game build 3889)."},"one":"1 fordon","count":"{n} fordon","allBrands":"Alla märken","allClasses":"Alla klasser","allUpdates":"Alla uppdateringar","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
