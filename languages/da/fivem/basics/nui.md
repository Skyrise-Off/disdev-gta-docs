---
title: "NUI"
parent: "Grundlæggende FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/da/fivem/basics/nui.html"
description: "NUI er en resources HTML/JS-brugerflade, vist som en fuldskærmsside over spillet."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI er en resources HTML/JS-brugerflade, vist som en fuldskærmsside over spillet.

1. Deklarér siden med `ui_page` og list alle filer, den indlæser, i `files`. Filerne leveres fra `https://cfx-nui-<resource>/`.
2. Lua til siden: `SendNUIMessage(table)`; siden modtager det i en `message`-event.
3. Siden til Lua: et POST til `https://<resource>/<name>`, håndteret af `RegisterNUICallback`. Besvar altid callbacken, ellers hænger anmodningen.
4. Giv mus og tastatur med `SetNuiFocus(true, true)`, og giv dem tilbage, når siden lukkes.

- Med `nui_callback_strict_mode 'true'` (standard på Enhanced) kan kun resourcens egen side kalde dens callbacks.
- Fejlfind siden på `http://localhost:13172/` eller med `nui_devTools` i F8.

## Eksempel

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

<small>Kilder: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Set den 2026-12-13.</small>
