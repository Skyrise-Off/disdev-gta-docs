---
title: "IPLs"
parent: "Lugares"
grand_parent: "GTA V"
nav_order: 3
has_children: false
has_toc: false
cards:
  - title: "IPLs com função conhecida"
    url: "/pt-br/gta-v/places/ipls/named.html"
    image: "/assets/images/cards/places.webp"
    badge: "279"
  - title: "Jogo base"
    url: "/pt-br/gta-v/places/ipls/base-game.html"
    image: "/assets/images/cards/places.webp"
    badge: "84"
  - title: "Atualizações do jogo base"
    url: "/pt-br/gta-v/places/ipls/title-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "215"
  - title: "Executives and Other Criminals"
    url: "/pt-br/gta-v/places/ipls/mpapartment.html"
    image: "/assets/images/cards/places.webp"
    badge: "121"
  - title: "Heists"
    url: "/pt-br/gta-v/places/ipls/mpheist.html"
    image: "/assets/images/cards/places.webp"
    badge: "78"
  - title: "The Chop Shop"
    url: "/pt-br/gta-v/places/ipls/mp2023_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Bottom Dollar Bounties"
    url: "/pt-br/gta-v/places/ipls/mp2024_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "15"
  - title: "Agents of Sabotage"
    url: "/pt-br/gta-v/places/ipls/mp2024_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "Money Fronts"
    url: "/pt-br/gta-v/places/ipls/mp2025_01.html"
    image: "/assets/images/cards/places.webp"
    badge: "9"
  - title: "A Safehouse in the Hills"
    url: "/pt-br/gta-v/places/ipls/mp2025_02.html"
    image: "/assets/images/cards/places.webp"
    badge: "20"
  - title: "The Diamond Casino & Resort"
    url: "/pt-br/gta-v/places/ipls/mpvinewood.html"
    image: "/assets/images/cards/places.webp"
    badge: "8"
  - title: "After Hours"
    url: "/pt-br/gta-v/places/ipls/mpbattle.html"
    image: "/assets/images/cards/places.webp"
    badge: "61"
  - title: "The Doomsday Heist"
    url: "/pt-br/gta-v/places/ipls/mpchristmas2017.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
  - title: "Arena War"
    url: "/pt-br/gta-v/places/ipls/mpchristmas2018.html"
    image: "/assets/images/cards/places.webp"
    badge: "5"
  - title: "Los Santos Drug Wars"
    url: "/pt-br/gta-v/places/ipls/mpchristmas3.html"
    image: "/assets/images/cards/places.webp"
    badge: "10"
  - title: "Further Adventures in Finance and Felony"
    url: "/pt-br/gta-v/places/ipls/mpexecutive.html"
    image: "/assets/images/cards/places.webp"
    badge: "36"
  - title: "Gunrunning"
    url: "/pt-br/gta-v/places/ipls/mpgunrunning.html"
    image: "/assets/images/cards/places.webp"
    badge: "17"
  - title: "Cayo Perico Heist"
    url: "/pt-br/gta-v/places/ipls/mpheist4.html"
    image: "/assets/images/cards/places.webp"
    badge: "125"
  - title: "Import/Export"
    url: "/pt-br/gta-v/places/ipls/mpimportexport.html"
    image: "/assets/images/cards/places.webp"
    badge: "16"
  - title: "The Contract"
    url: "/pt-br/gta-v/places/ipls/mpsecurity.html"
    image: "/assets/images/cards/places.webp"
    badge: "19"
  - title: "Los Santos Tuners"
    url: "/pt-br/gta-v/places/ipls/mptuner.html"
    image: "/assets/images/cards/places.webp"
    badge: "7"
  - title: "Outras atualizações"
    url: "/pt-br/gta-v/places/ipls/other-updates.html"
    image: "/assets/images/cards/places.webp"
    badge: "13"
permalink: "/pt-br/gta-v/places/ipls/"
icon: "list-details"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# IPLs

Um IPL (item placement list) é um bloco do mapa que o jogo carrega ou descarrega de uma vez: estados de prédios, interiores, cenários de missões, áreas de DLC. Aqui estão os 895 IPLs dos dados do jogo, com posição, o interior (MLO) que contêm e o pacote DLC que os adiciona.

## Carregar e descarregar um IPL

`RequestIpl(name)` (`REQUEST_IPL`, `0x41B4893843BBDB74`), `RemoveIpl(name)` (`REMOVE_IPL`, `0xEE6C5AD3ECE0A82D`), `IsIplActive(name)` (`IS_IPL_ACTIVE`, `0x88A741E44A2B3495`). A primeira native carrega um IPL, a segunda o descarrega e a terceira diz se ele está carregado. As três recebem o nome do IPL como texto. Exemplo no cliente:

```lua
-- Trevor's trailer: swap the tidy state for the trashed one
if IsIplActive('trevorstrailertidy') then
  RemoveIpl('trevorstrailertidy')
end
RequestIpl('trevorstrailertrash')
```

- Os dados do jogo não dizem quais IPLs o jogo carrega ao iniciar: confira com `IsIplActive` antes de contar com um.
- Muitos IPLs são estados de um mesmo lugar (normal, danificado, fechado com tábuas…): carregue um e remova os outros.
- IPLs de uma atualização precisam desse pacote DLC no servidor (no FiveM: o `sv_enforceGameBuild` correspondente).
- *Posição* é o centro do IPL segundo os dados do jogo, arredondado a duas casas decimais.

## Navegar pelos IPLs

{% include cards.html items=page.cards size="small" %}

Fontes: [DurtyFree/gta-v-data-dumps](https://github.com/DurtyFree/gta-v-data-dumps) (`ipls.json`, v3717); nomes das atualizações encontrados pelos pacotes DLC dos veículos; natives: [FiveM native reference](https://docs.fivem.net/natives/). Consultado em 2026-12-13.
