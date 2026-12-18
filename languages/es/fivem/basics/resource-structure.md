---
title: "Estructura de un recurso"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 1
permalink: "/es/fivem/basics/resource-structure.html"
description: "Un recurso es una carpeta dentro de resources/ con un fxmanifest.lua. El servidor puede iniciarlo, detenerlo y reiniciarlo en cualquier momento. Las…"
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Estructura de un recurso

Un recurso es una carpeta dentro de `resources/` con un `fxmanifest.lua`. El servidor puede iniciarlo, detenerlo y reiniciarlo en cualquier momento. Las carpetas entre corchetes, como `[gameplay]`, son categorías: `ensure [gameplay]` inicia todo lo que contienen.

- **Scripts de cliente**: se ejecutan en el juego de cada jugador: dibujo, controles, NUI, natives que actúan sobre el mundo local.
- **Scripts de servidor**: se ejecutan una sola vez en el servidor: base de datos, dinero, objetos, permisos. El servidor debe comprobar todo lo que envía un cliente.
- **Scripts compartidos**: se ejecutan en ambos lados: configuración, idiomas, constantes.

Cliente y servidor se comunican con eventos (`TriggerServerEvent`, `TriggerClientEvent`, `RegisterNetEvent`), con callbacks (`lib.callback` de ox_lib o los del propio framework) y comparten estado con los state bags. Los recursos se llaman entre sí con exports.

Entornos de ejecución: **Lua** (CfxLua, Lua 5.4 con vectores, cuaterniones y hashes con comillas invertidas como `` `adder` ``), **JavaScript** (ES2017 en el cliente; Node.js 16 en el servidor, o 22 con `node_version '22'`) y **C#**.

```lua
-- resource "bank", server side
exports('getBalance', function(source) return 0 end)

-- any other server script
local balance = exports.bank:getBalance(source)
```

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/introduction/introduction-to-resources/). Consultado el 2026-12-13.</small>
