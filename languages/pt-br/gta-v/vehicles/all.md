---
title: "Todos os veículos"
parent: "Veículos"
grand_parent: "GTA V"
nav_order: 0
permalink: "/pt-br/gta-v/vehicles/all.html"
icon: "search"
description: "Os 921 veículos de GTA V e GTA Online em uma só página. Busque por nome, modelo ou marca, ou filtre por energia, classe, marca e atualização; o endereço…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Todos os veículos

Os 921 veículos de GTA V e GTA Online em uma só página. Busque por nome, modelo ou marca, ou filtre por energia, classe, marca e atualização; o endereço guarda os filtros para você compartilhar.

<div class="dd-vall" data-src="{{ '/assets/data/vehicles-all.json' | relative_url }}" data-icons="{{ '/assets/images/icons.svg' | relative_url }}">
<div class="dd-toolbar">
<input type="search" class="dd-vsearch" placeholder="Buscar um nome, um modelo ou uma marca" aria-label="Buscar um nome, um modelo ou uma marca">
<div class="dd-chips" role="group" aria-label="Energia"><button type="button" class="dd-chip dd-vchip is-on" data-v="">Todos</button><button type="button" class="dd-chip dd-vchip" data-v="electric">Elétrico</button><button type="button" class="dd-chip dd-vchip" data-v="petrol">Gasolina</button><button type="button" class="dd-chip dd-vchip" data-v="none">Sem motor</button></div>
<div class="dd-vrow"><label class="dd-vselect"><span>Classe</span><select class="dd-vsel" data-f="class"></select></label><label class="dd-vselect"><span>Marca</span><select class="dd-vsel" data-f="brand"></select></label><label class="dd-vselect"><span>Atualização</span><select class="dd-vsel" data-f="update"></select></label></div>
<div class="dd-vstatus"><span class="dd-vcount" aria-live="polite"></span><button type="button" class="dd-vreset" hidden>Limpar filtros</button></div>
</div>
<p class="dd-empty" hidden>Nenhum veículo corresponde a esses filtros.</p>
<div class="vgrid dd-vgrid"></div>
<noscript><p>Esta página precisa de JavaScript. Veja os veículos classe por classe no <a href="catalogue/">catálogo</a>.</p></noscript>
<script type="application/json" class="dd-vall-texts">{"copy":"Copiar","copied":"Copiado","labelClass":"Classe","usedBy":"Usado por","noBrand":"Sem marca","noImage":"Sem imagem","fuel":{"label":"Energia","tip":"Elétrico: flag FLAG_IS_ELECTRIC dos dados do jogo. Sem motor: bicicletas, reboques e vagões. Gasolina: todos os outros veículos.","petrol":"Gasolina","electric":"Elétrico","none":"Sem motor"},"trunk":{"label":"Porta-malas","source":"Fonte","loc":{"front":"Frente","rear":"Traseira","both":"Frente e traseira","none":"Nenhum","unknown":"Desconhecido","n/a":"—"},"frontOnlyKnown":"Frente (traseira desconhecida)","notRear":"Não na traseira (frente desconhecida)","src":{"observed":"observação no jogo","measured":"medição no jogo (build 3889)","flags":"flags do vehicles.meta","type":"tipo de veículo"},"edition":"Edição","enhanced":"Só Enhanced","enhancedLong":"Só no GTA V Expanded & Enhanced Edition (PS5, Xbox Series X|S, PC Enhanced). Está nos dados do jogo (pacote DLC mpg9ec), mas não aparece num servidor FiveM Legacy (verificado no game build 3889)."},"one":"1 veículo","count":"{n} veículos","allBrands":"Todas as marcas","allClasses":"Todas as classes","allUpdates":"Todas as atualizações","copyIcon":"\u003csvg viewBox=\"0 0 16 16\" width=\"14\" height=\"14\" aria-hidden=\"true\">\u003cpath fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" d=\"M5.5 5.5V3.25c0-.69.56-1.25 1.25-1.25h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H10.5M3.25 5.5h6c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25h-6C2.56 14 2 13.44 2 12.75v-6c0-.69.56-1.25 1.25-1.25Z\"/>\u003c/svg>"}</script>
</div>
<script src="{{ '/assets/js/vehicles-all.js' | relative_url }}" defer></script>
