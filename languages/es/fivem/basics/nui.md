---
title: "NUI"
parent: "Conceptos básicos de FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/es/fivem/basics/nui.html"
description: "NUI is the HTML/JS interface of a resource, shown as a full-screen page over the game."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI is the HTML/JS interface of a resource, shown as a full-screen page over the game.

1. Declare the page with `ui_page` and list every file it loads in `files`. Files are served from `https://cfx-nui-<resource>/`.
2. Lua to page: `SendNUIMessage(table)`; the page receives it in a `message` event.
3. Page to Lua: a POST to `https://<resource>/<name>`, handled by `RegisterNUICallback`. Always answer the callback, or the request hangs.
4. Give the mouse and keyboard with `SetNuiFocus(true, true)`, and give them back when the page closes.

- With `nui_callback_strict_mode 'true'` (default on Enhanced), only the resource's own page may call its callbacks.
- Debug the page at `http://localhost:13172/` or with `nui_devTools` in F8.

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

<small>Las descripciones técnicas están en inglés.</small>

<small>Fuentes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consultado el 2026-12-13.</small>
