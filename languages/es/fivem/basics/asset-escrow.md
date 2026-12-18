---
title: "Asset Escrow"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 9
permalink: "/es/fivem/basics/asset-escrow.html"
description: "Asset Escrow es la protección de Cfx para recursos de pago: el código se cifra y un servidor que no posea el recurso no puede iniciarlo (consola: \"You lack…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Asset Escrow

Asset Escrow es la protección de Cfx para recursos de pago: el código se cifra y un servidor que no posea el recurso no puede iniciarlo (consola: "You lack the required entitlement").

- **Cifrado:** los archivos Lua y los modelos YFT, YDD y YDR. Los archivos NUI no se cifran.
- **Sin cifrar:** `fxmanifest.lua`, los archivos que no son Lua y toda ruta listada en `escrow_ignore` (archivos sueltos o globs como `'stream/**/*.yft'`).
- **Subida:** en portal.cfx.re, crea un recurso desde un zip (1 GB como máximo); volver a subirlo sustituye la versión para las nuevas descargas.
- **Venta:** mediante un paquete de Tebex que entrega el recurso; el comprador lo recibe en su cuenta de Cfx y por correo. Los recursos no se pueden pasar a otra cuenta; un recurso de suscripción deja de funcionar cuando termina la suscripción.
- No hace falta ofuscar además tu código. Escrow aún no está disponible en FiveM para GTA V Enhanced.

```lua
escrow_ignore {
  'config.lua',
  'client/editable.lua',
  'stream/**/*.ytd',
}
```

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultado el 2026-12-13.</small>
