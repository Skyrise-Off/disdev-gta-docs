---
title: "Tüm araçlar"
parent: "Araçlar"
grand_parent: "GTA V"
nav_order: 0
permalink: "/tr/gta-v/vehicles/all.html"
icon: "search"
description: "GTA V ve GTA Online'ın 921 aracı tek sayfada. Ad, model veya markaya göre arayın ya da enerji, sınıf, marka ve güncellemeye göre filtreleyin; adres…"
lang: "tr"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Tüm araçlar

GTA V ve GTA Online'ın 921 aracı tek sayfada. Ad, model veya markaya göre arayın ya da enerji, sınıf, marka ve güncellemeye göre filtreleyin; adres filtreleri saklar, paylaşabilirsiniz.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Ad, model veya marka arayın" aria-label="Ad, model veya marka arayın">
<div class="dd-chips" role="group" aria-label="Enerji"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Tümü</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elektrikli</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Benzin</button><button type="button" class="dd-chip dd-vchip" data-v="none">Motorsuz</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Sınıf</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marka</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Güncelleme</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Filtreleri temizle</button></div>
</div>
<p class="dd-empty" hidden>Bu filtrelere uyan araç yok.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Bu sayfa JavaScript gerektirir. Araçlara sınıf sınıf <a href="catalogue/">katalogdan</a> göz atın.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Kopyala","copied":"Kopyalandı","labelClass":"Sınıf","usedBy":"Kullanan","noBrand":"Markasız","noImage":"Görsel yok","fuel":{"label":"Enerji","tip":"Elektrikli: oyun verilerindeki FLAG_IS_ELECTRIC bayrağı. Motorsuz: bisikletler, römorklar ve tren vagonları. Benzin: diğer tüm araçlar.","petrol":"Benzin","electric":"Elektrikli","none":"Motorsuz"},"trunk":{"label":"Bagaj","source":"Kaynak","loc":{"front":"Önde","rear":"Arkada","both":"Önde ve arkada","none":"Yok","unknown":"Bilinmiyor","n/a":"—"},"frontOnlyKnown":"Önde (arka bilinmiyor)","notRear":"Arkada değil (ön bilinmiyor)","src":{"observed":"oyun içi gözlem","measured":"oyun içi ölçüm (build 3889)","flags":"vehicles.meta bayrakları","type":"araç türü"},"edition":"Sürüm","enhanced":"Yalnızca Enhanced","enhancedLong":"Yalnızca GTA V Expanded & Enhanced Edition’da (PS5, Xbox Series X|S, PC Enhanced). Oyun verilerinde var (DLC paketi mpg9ec) ama FiveM Legacy sunucusunda çıkmıyor (game build 3889’da denendi)."},"one":"1 araç","count":"{n} araç","allBrands":"Tüm markalar","allClasses":"Tüm sınıflar","allUpdates":"Tüm güncellemeler","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
