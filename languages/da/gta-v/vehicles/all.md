---
title: "Alle køretøjer"
parent: "Køretøjer"
grand_parent: "GTA V"
nav_order: 0
permalink: "/da/gta-v/vehicles/all.html"
icon: "search"
description: "De 921 køretøjer i GTA V og GTA Online på én side. Søg efter navn, model eller mærke, eller filtrér efter drivmiddel, klasse, mærke og opdatering; adressen…"
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Alle køretøjer

De 921 køretøjer i GTA V og GTA Online på én side. Søg efter navn, model eller mærke, eller filtrér efter drivmiddel, klasse, mærke og opdatering; adressen gemmer filtrene, så du kan dele den.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Søg et navn, en model eller et mærke" aria-label="Søg et navn, en model eller et mærke">
<div class="dd-chips" role="group" aria-label="Drivmiddel"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Alle</button><button type="button" class="dd-chip dd-vchip" data-v="electric">El</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzin</button><button type="button" class="dd-chip dd-vchip" data-v="none">Ingen motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Klasse</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Mærke</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Opdatering</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Nulstil filtre</button></div>
</div>
<p class="dd-empty" hidden>Intet køretøj passer til disse filtre.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Denne side kræver JavaScript. Gennemse køretøjerne klasse for klasse i <a href="catalogue/">kataloget</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopiér","copied":"Kopieret","labelClass":"Klasse","usedBy":"Bruges af","noBrand":"Intet mærke","noImage":"Intet billede","fuel":{"label":"Drivmiddel","tip":"El: flaget FLAG_IS_ELECTRIC i spillets data. Ingen motor: cykler, trailere og togvogne. Benzin: alle andre køretøjer.","petrol":"Benzin","electric":"El","none":"Ingen motor"},"trunk":{"label":"Bagagerum","source":"Kilde","loc":{"front":"Foran","rear":"Bagi","both":"Foran og bagi","none":"Intet","unknown":"Ukendt","n/a":"—"},"frontOnlyKnown":"Foran (bagi ukendt)","notRear":"Ikke bagi (foran ukendt)","src":{"observed":"iagttagelse i spillet","measured":"måling i spillet (build 3889)","flags":"flag i vehicles.meta","type":"køretøjstype"},"edition":"Udgave","enhanced":"Kun Enhanced","enhancedLong":"Kun i GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Findes i spildataene (DLC-pakke mpg9ec), men dukker ikke op på en FiveM Legacy-server (tjekket med game build 3889)."},"one":"1 køretøj","count":"{n} køretøjer","allBrands":"Alle mærker","allClasses":"Alle klasser","allUpdates":"Alle opdateringer","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
