---
title: "Wszystkie pojazdy"
parent: "Pojazdy"
grand_parent: "GTA V"
nav_order: 0
permalink: "/pl/gta-v/vehicles/all.html"
icon: "search"
description: "Wszystkie pojazdy GTA V i GTA Online na jednej stronie (921). Szukaj po nazwie, modelu lub marce albo filtruj po napędzie, klasie, marce i aktualizacji;…"
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Wszystkie pojazdy

Wszystkie pojazdy GTA V i GTA Online na jednej stronie (921). Szukaj po nazwie, modelu lub marce albo filtruj po napędzie, klasie, marce i aktualizacji; adres zachowuje filtry, więc możesz go udostępnić.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Szukaj nazwy, modelu lub marki" aria-label="Szukaj nazwy, modelu lub marki">
<div class="dd-chips" role="group" aria-label="Napęd"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Wszystkie</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektryczny</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzyna</button><button type="button" class="dd-chip dd-vchip" data-v="none">Bez silnika</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Klasa</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marka</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Aktualizacja</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Wyczyść filtry</button></div>
</div>
<p class="dd-empty" hidden>Żaden pojazd nie pasuje do tych filtrów.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Ta strona wymaga JavaScriptu. Przeglądaj pojazdy klasa po klasie w <a href="catalogue/">katalogu</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopiuj","copied":"Skopiowano","labelClass":"Klasa","usedBy":"Używany przez","noBrand":"Bez marki","noImage":"Brak obrazu","fuel":{"label":"Napęd","tip":"Elektryczny: flaga FLAG_IS_ELECTRIC w danych gry. Bez silnika: rowery, przyczepy i wagony. Benzyna: wszystkie pozostałe pojazdy.","petrol":"Benzyna","electric":"Elektryczny","none":"Bez silnika"},"trunk":{"label":"Bagażnik","source":"Źródło","loc":{"front":"Z przodu","rear":"Z tyłu","both":"Z przodu i z tyłu","none":"Brak","unknown":"Nieznane","n/a":"—"},"frontOnlyKnown":"Z przodu (tył nieznany)","notRear":"Nie z tyłu (przód nieznany)","src":{"observed":"obserwacja w grze","measured":"pomiar w grze (build 3889)","flags":"flagi vehicles.meta","type":"typ pojazdu"},"edition":"Edycja","enhanced":"Tylko Enhanced","enhancedLong":"Tylko w GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Jest w danych gry (pakiet DLC mpg9ec), ale nie pojawia się na serwerze FiveM Legacy (sprawdzono na game build 3889)."},"one":"1 pojazd","count":"Pojazdy: {n}","allBrands":"Wszystkie marki","allClasses":"Wszystkie klasy","allUpdates":"Wszystkie aktualizacje","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
