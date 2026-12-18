---
title: "Todos los vehículos"
parent: "Vehículos"
grand_parent: "GTA V"
nav_order: 0
permalink: "/es/gta-v/vehicles/all.html"
icon: "search"
description: "Los 921 vehículos de GTA V y GTA Online en una sola página. Busca por nombre, modelo o marca, o filtra por energía, clase, marca y actualización; la…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Todos los vehículos

Los 921 vehículos de GTA V y GTA Online en una sola página. Busca por nombre, modelo o marca, o filtra por energía, clase, marca y actualización; la dirección guarda los filtros para compartirla.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Buscar un nombre, un modelo o una marca" aria-label="Buscar un nombre, un modelo o una marca">
<div class="dd-chips" role="group" aria-label="Energía"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Todos</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Eléctrico</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Gasolina</button><button type="button" class="dd-chip dd-vchip" data-v="none">Sin motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Clase</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marca</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Actualización</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Quitar filtros</button></div>
</div>
<p class="dd-empty" hidden>Ningún vehículo coincide con estos filtros.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Esta página necesita JavaScript. Recorre los vehículos clase por clase en el <a href="catalogue/">catálogo</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Copiar","copied":"Copiado","labelClass":"Clase","usedBy":"Usado por","noBrand":"Sin marca","noImage":"Sin imagen","fuel":{"label":"Energía","tip":"Eléctrico: flag FLAG_IS_ELECTRIC de los datos del juego. Sin motor: bicicletas, remolques y vagones. Gasolina: todos los demás vehículos.","petrol":"Gasolina","electric":"Eléctrico","none":"Sin motor"},"trunk":{"label":"Maletero","source":"Fuente","loc":{"front":"Delante","rear":"Detrás","both":"Delante y detrás","none":"Ninguno","unknown":"Desconocido","n/a":"—"},"frontOnlyKnown":"Delante (detrás desconocido)","notRear":"No detrás (delante desconocido)","src":{"observed":"observación en el juego","measured":"medición en el juego (build 3889)","flags":"flags de vehicles.meta","type":"tipo de vehículo"},"edition":"Edición","enhanced":"Solo Enhanced","enhancedLong":"Solo en GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Está en los datos del juego (paquete DLC mpg9ec) pero no aparece en un servidor FiveM Legacy (comprobado con el game build 3889)."},"one":"1 vehículo","count":"{n} vehículos","allBrands":"Todas las marcas","allClasses":"Todas las clases","allUpdates":"Todas las actualizaciones","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
