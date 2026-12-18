---
title: "Tutti i veicoli"
parent: "Veicoli"
grand_parent: "GTA V"
nav_order: 0
permalink: "/it/gta-v/vehicles/all.html"
icon: "search"
description: "I 921 veicoli di GTA V e GTA Online in una sola pagina. Cerca per nome, modello o marca, oppure filtra per energia, classe, marca e aggiornamento;…"
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tutti i veicoli

I 921 veicoli di GTA V e GTA Online in una sola pagina. Cerca per nome, modello o marca, oppure filtra per energia, classe, marca e aggiornamento; l’indirizzo conserva i filtri, puoi condividerlo.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Cerca un nome, un modello o una marca" aria-label="Cerca un nome, un modello o una marca">
<div class="dd-chips" role="group" aria-label="Energia"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Tutti</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elettrico</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzina</button><button type="button" class="dd-chip dd-vchip" data-v="none">Senza motore</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Classe</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marca</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Aggiornamento</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Azzera filtri</button></div>
</div>
<p class="dd-empty" hidden>Nessun veicolo corrisponde a questi filtri.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Questa pagina richiede JavaScript. Sfoglia i veicoli classe per classe nel <a href="catalogue/">catalogo</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Copia","copied":"Copiato","labelClass":"Classe","usedBy":"Usato da","noBrand":"Senza marca","noImage":"Nessuna immagine","fuel":{"label":"Energia","tip":"Elettrico: flag FLAG_IS_ELECTRIC dei dati del gioco. Senza motore: biciclette, rimorchi e vagoni. Benzina: tutti gli altri veicoli.","petrol":"Benzina","electric":"Elettrico","none":"Senza motore"},"trunk":{"label":"Bagagliaio","source":"Fonte","loc":{"front":"Anteriore","rear":"Posteriore","both":"Anteriore e posteriore","none":"Nessuno","unknown":"Sconosciuto","n/a":"—"},"frontOnlyKnown":"Anteriore (posteriore sconosciuto)","notRear":"Non posteriore (anteriore sconosciuto)","src":{"observed":"osservazione nel gioco","measured":"misurazione in gioco (build 3889)","flags":"flag di vehicles.meta","type":"tipo di veicolo"},"edition":"Edizione","enhanced":"Solo Enhanced","enhancedLong":"Solo in GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). È nei dati del gioco (pacchetto DLC mpg9ec) ma non compare su un server FiveM Legacy (verificato con il game build 3889)."},"one":"1 veicolo","count":"{n} veicoli","allBrands":"Tutte le marche","allClasses":"Tutte le classi","allUpdates":"Tutti gli aggiornamenti","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
