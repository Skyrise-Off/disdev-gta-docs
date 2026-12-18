---
title: "Tous les véhicules"
parent: "Véhicules"
grand_parent: "GTA V"
nav_order: 0
permalink: "/fr/gta-v/vehicles/all.html"
icon: "search"
description: "Les 921 véhicules de GTA V et GTA Online sur une seule page. Cherchez par nom, modèle ou marque, ou filtrez par énergie, classe, marque et mise à jour ;…"
lang: "fr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tous les véhicules

Les 921 véhicules de GTA V et GTA Online sur une seule page. Cherchez par nom, modèle ou marque, ou filtrez par énergie, classe, marque et mise à jour ; l’adresse garde les filtres, vous pouvez la partager.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Chercher un nom, un modèle ou une marque" aria-label="Chercher un nom, un modèle ou une marque">
<div class="dd-chips" role="group" aria-label="Énergie"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Tous</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Électrique</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Essence</button><button type="button" class="dd-chip dd-vchip" data-v="none">Sans moteur</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Classe</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marque</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Mise à jour</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Effacer les filtres</button></div>
</div>
<p class="dd-empty" hidden>Aucun véhicule ne correspond à ces filtres.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Cette page a besoin de JavaScript. Parcourez les véhicules classe par classe dans le <a href="catalogue/">catalogue</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Copier","copied":"Copié","labelClass":"Classe","usedBy":"Utilisé par","noBrand":"Sans marque","noImage":"Pas d'image","fuel":{"label":"Énergie","tip":"Électrique : drapeau FLAG_IS_ELECTRIC des données du jeu. Sans moteur : vélos, remorques et wagons. Essence : tous les autres véhicules.","petrol":"Essence","electric":"Électrique","none":"Sans moteur"},"trunk":{"label":"Coffre","source":"Source","loc":{"front":"Avant","rear":"Arrière","both":"Avant et arrière","none":"Aucun","unknown":"Inconnu","n/a":"—"},"frontOnlyKnown":"Avant (arrière inconnu)","notRear":"Pas à l’arrière (avant inconnu)","src":{"observed":"observation en jeu","measured":"mesure en jeu (build 3889)","flags":"drapeaux de vehicles.meta","type":"type de véhicule"},"edition":"Édition","enhanced":"Enhanced seulement","enhancedLong":"Uniquement dans GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Présent dans les données du jeu (pack DLC mpg9ec) mais n’apparaît pas sur un serveur FiveM Legacy (vérifié en game build 3889)."},"one":"1 véhicule","count":"{n} véhicules","allBrands":"Toutes les marques","allClasses":"Toutes les classes","allUpdates":"Toutes les mises à jour","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
