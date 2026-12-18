---
title: "NUI"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/es/fivem/basics/nui.html"
description: "NUI es la interfaz HTML/JS de un recurso, que se muestra como una página a pantalla completa sobre el juego."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI es la interfaz HTML/JS de un recurso, que se muestra como una página a pantalla completa sobre el juego.

1. Declara la página con `ui_page` y lista en `files` todos los archivos que carga. Los archivos se sirven desde `https://cfx-nui-<resource>/`.
2. De Lua a la página: `SendNUIMessage(table)`; la página lo recibe en un evento `message`.
3. De la página a Lua: un POST a `https://<resource>/<name>`, gestionado por `RegisterNUICallback`. Responde siempre al callback, o la petición se queda colgada.
4. Cede el ratón y el teclado con `SetNuiFocus(true, true)` y devuélvelos cuando la página se cierre.

- Con `nui_callback_strict_mode 'true'` (por defecto en Enhanced), solo la página del propio recurso puede llamar a sus callbacks.
- Depura la página en `http://localhost:13172/` o con `nui_devTools` en F8.

## Ejemplo

```lua
-- client.lua
RegisterCommand('shop', function()
  SetNuiFocus(true, true)
  SendNUIMessage({ action = 'open' })
end)

RegisterNUICallback('close', function(data, cb)
  SetNuiFocus(false, false)
  cb({ ok = true })
end)
```

```js
// web/app.js
window.addEventListener('message', (e) => {
  if (e.data.action === 'open') document.body.hidden = false;
});

function close() {
  fetch(`https://${GetParentResourceName()}/close`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    body: JSON.stringify({}),
  });
}
```

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consultado el 2026-12-13.</small>
