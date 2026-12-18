---
title: "NUI"
parent: "FiveM alapok"
grand_parent: "FiveM"
nav_order: 5
permalink: "/hu/fivem/basics/nui.html"
description: "A NUI egy resource HTML/JS felülete, amely teljes képernyős oldalként jelenik meg a játék fölött."
lang: "hu"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

A NUI egy resource HTML/JS felülete, amely teljes képernyős oldalként jelenik meg a játék fölött.

1. Az oldalt a `ui_page`-dzsel deklaráld, és minden betöltött fájlt sorolj fel a `files`-ban. A fájlokat a `https://cfx-nui-<resource>/` címről szolgálja ki.
2. Luából az oldalra: `SendNUIMessage(table)`; az oldal a `message` eseményben kapja meg.
3. Az oldalról Luába: POST a `https://<resource>/<name>` címre, amelyet a `RegisterNUICallback` kezel. A callbackre mindig válaszolj, különben a kérés lefagy.
4. Az egeret és a billentyűzetet a `SetNuiFocus(true, true)` adja át, és az oldal bezárásakor add vissza őket.

- A `nui_callback_strict_mode 'true'` esetén (az Enhanced-en alapértelmezett) csak a resource saját oldala hívhatja a callbackjeit.
- Az oldalt a `http://localhost:13172/` címen vagy az F8-ban a `nui_devTools`-szal debuggolhatod.

## Példa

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

<small>Források: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Megtekintve: 2026-12-13.</small>
