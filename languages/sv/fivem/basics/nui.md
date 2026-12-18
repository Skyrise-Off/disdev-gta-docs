---
title: "NUI"
parent: "Grunderna i FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/sv/fivem/basics/nui.html"
description: "NUI är en resources HTML/JS-gränssnitt, som visas som en helskärmssida över spelet."
lang: "sv"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI är en resources HTML/JS-gränssnitt, som visas som en helskärmssida över spelet.

1. Deklarera sidan med `ui_page` och lista varje fil den laddar i `files`. Filerna serveras från `https://cfx-nui-<resource>/`.
2. Lua till sidan: `SendNUIMessage(table)`; sidan tar emot det i ett `message`-event.
3. Sidan till Lua: en POST till `https://<resource>/<name>`, hanterad av `RegisterNUICallback`. Svara alltid på callbacken, annars hänger förfrågan.
4. Ge musen och tangentbordet med `SetNuiFocus(true, true)`, och ge tillbaka dem när sidan stängs.

- Med `nui_callback_strict_mode 'true'` (standard på Enhanced) får bara resourcens egen sida anropa dess callbacks.
- Felsök sidan på `http://localhost:13172/` eller med `nui_devTools` i F8.

## Exempel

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

<small>Källor: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Hämtad 2026-12-13.</small>
