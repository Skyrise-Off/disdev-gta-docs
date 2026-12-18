---
title: "Toate vehiculele"
parent: "Vehicule"
grand_parent: "GTA V"
nav_order: 0
permalink: "/ro/gta-v/vehicles/all.html"
icon: "search"
description: "Toate vehiculele din GTA V și GTA Online pe o singură pagină (921). Caută după nume, model sau marcă ori filtrează după energie, clasă, marcă și…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Toate vehiculele

Toate vehiculele din GTA V și GTA Online pe o singură pagină (921). Caută după nume, model sau marcă ori filtrează după energie, clasă, marcă și actualizare; adresa păstrează filtrele, o poți distribui.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Caută un nume, un model sau o marcă" aria-label="Caută un nume, un model sau o marcă">
<div class="dd-chips" role="group" aria-label="Energie"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Toate</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Electrică</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzină</button><button type="button" class="dd-chip dd-vchip" data-v="none">Fără motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Clasă</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marcă</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Actualizare</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Șterge filtrele</button></div>
</div>
<p class="dd-empty" hidden>Niciun vehicul nu corespunde acestor filtre.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Această pagină are nevoie de JavaScript. Răsfoiește vehiculele pe clase în <a href="catalogue/">catalog</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Copiază","copied":"Copiat","labelClass":"Clasă","usedBy":"Folosit de","noBrand":"Fără marcă","noImage":"Fără imagine","fuel":{"label":"Energie","tip":"Electrică: flagul FLAG_IS_ELECTRIC din datele jocului. Fără motor: biciclete, remorci și vagoane. Benzină: toate celelalte vehicule.","petrol":"Benzină","electric":"Electrică","none":"Fără motor"},"trunk":{"label":"Portbagaj","source":"Sursă","loc":{"front":"Față","rear":"Spate","both":"Față și spate","none":"Niciunul","unknown":"Necunoscut","n/a":"—"},"frontOnlyKnown":"Față (spate necunoscut)","notRear":"Nu în spate (față necunoscută)","src":{"observed":"observație în joc","measured":"măsurătoare în joc (build 3889)","flags":"flaguri vehicles.meta","type":"tip de vehicul"},"edition":"Ediție","enhanced":"Doar Enhanced","enhancedLong":"Doar în GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Este în datele jocului (pachet DLC mpg9ec), dar nu apare pe un server FiveM Legacy (verificat pe game build 3889)."},"one":"1 vehicul","count":"Vehicule: {n}","allBrands":"Toate mărcile","allClasses":"Toate clasele","allUpdates":"Toate actualizările","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
