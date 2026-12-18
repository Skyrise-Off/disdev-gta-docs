---
title: "NUI"
parent: "Basi di FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/it/fivem/basics/nui.html"
description: "La NUI è l'interfaccia HTML/JS di una resource, mostrata come pagina a schermo intero sopra il gioco."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

La NUI è l'interfaccia HTML/JS di una resource, mostrata come pagina a schermo intero sopra il gioco.

1. Dichiara la pagina con `ui_page` ed elenca in `files` ogni file che carica. I file sono serviti da `https://cfx-nui-<resource>/`.
2. Da Lua alla pagina: `SendNUIMessage(table)`; la pagina lo riceve in un evento `message`.
3. Dalla pagina a Lua: una POST a `https://<resource>/<name>`, gestita da `RegisterNUICallback`. Rispondi sempre alla callback, altrimenti la richiesta resta in sospeso.
4. Dai mouse e tastiera con `SetNuiFocus(true, true)` e restituiscili quando la pagina si chiude.

- Con `nui_callback_strict_mode 'true'` (attivo di default su Enhanced), solo la pagina della resource stessa può chiamare le sue callback.
- Fai il debug della pagina su `http://localhost:13172/` o con `nui_devTools` in F8.

## Esempio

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

<small>Fonti: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consultato il 2026-12-13.</small>
