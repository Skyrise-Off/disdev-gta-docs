---
title: "Asset Escrow"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/pt-br/fivem/basics/asset-escrow.html"
description: "O Asset Escrow é a proteção da Cfx para resources pagos: o código é criptografado e um servidor que não possui o asset não consegue iniciá-lo (console: \"You…"
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

O Asset Escrow é a proteção da Cfx para resources pagos: o código é criptografado e um servidor que não possui o asset não consegue iniciá-lo (console: "You lack the required entitlement").

- **Criptografados:** arquivos Lua e os modelos YFT, YDD e YDR. Arquivos de NUI não são criptografados.
- **Deixados abertos:** `fxmanifest.lua`, arquivos que não são Lua e todo caminho listado em `escrow_ignore` (arquivos avulsos ou globs como `'stream/**/*.yft'`).
- **Envio:** em portal.cfx.re, crie um asset a partir de um zip (máximo de 1 GB); reenviar substitui a versão para novos downloads.
- **Venda:** por um pacote Tebex que entrega o asset; o comprador o recebe na conta Cfx e por e-mail. Assets não podem ser transferidos para outra conta; um asset de assinatura para quando a assinatura termina.
- Ofuscar seu código além disso não é necessário. O Escrow ainda não está disponível no FiveM para GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultado em 2026-12-13.</small>
