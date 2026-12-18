---
title: "Všechna vozidla"
parent: "Vozidla"
grand_parent: "GTA V"
nav_order: 0
permalink: "/cs/gta-v/vehicles/all.html"
icon: "search"
description: "Všechna vozidla GTA V a GTA Online na jedné stránce (921). Hledejte podle názvu, modelu nebo značky, nebo filtrujte podle pohonu, třídy, značky a…"
lang: "cs"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Všechna vozidla

Všechna vozidla GTA V a GTA Online na jedné stránce (921). Hledejte podle názvu, modelu nebo značky, nebo filtrujte podle pohonu, třídy, značky a aktualizace; adresa si filtry pamatuje, můžete ji sdílet.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Hledat název, model nebo značku" aria-label="Hledat název, model nebo značku">
<div class="dd-chips" role="group" aria-label="Pohon"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Vše</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektrický</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzín</button><button type="button" class="dd-chip dd-vchip" data-v="none">Bez motoru</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Třída</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Značka</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Aktualizace</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Zrušit filtry</button></div>
</div>
<p class="dd-empty" hidden>Těmto filtrům neodpovídá žádné vozidlo.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Tato stránka potřebuje JavaScript. Procházejte vozidla po třídách v <a href="catalogue/">katalogu</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopírovat","copied":"Zkopírováno","labelClass":"Třída","usedBy":"Používá","noBrand":"Bez značky","noImage":"Bez obrázku","fuel":{"label":"Pohon","tip":"Elektrický: příznak FLAG_IS_ELECTRIC v datech hry. Bez motoru: kola, přívěsy a železniční vozy. Benzín: všechna ostatní vozidla.","petrol":"Benzín","electric":"Elektrický","none":"Bez motoru"},"trunk":{"label":"Kufr","source":"Zdroj","loc":{"front":"Vpředu","rear":"Vzadu","both":"Vpředu i vzadu","none":"Žádný","unknown":"Neznámé","n/a":"—"},"frontOnlyKnown":"Vpředu (zadní neznámý)","notRear":"Ne vzadu (přední neznámý)","src":{"observed":"pozorování ve hře","measured":"měření ve hře (build 3889)","flags":"příznaky vehicles.meta","type":"typ vozidla"},"edition":"Edice","enhanced":"Jen Enhanced","enhancedLong":"Jen v GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Je v datech hry (balíček DLC mpg9ec), ale na serveru FiveM Legacy se neobjeví (ověřeno na game buildu 3889)."},"one":"1 vozidlo","count":"Vozidla: {n}","allBrands":"Všechny značky","allClasses":"Všechny třídy","allUpdates":"Všechny aktualizace","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
