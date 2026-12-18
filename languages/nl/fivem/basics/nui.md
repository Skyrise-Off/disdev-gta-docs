---
title: "NUI"
parent: "FiveM-basis"
grand_parent: "FiveM"
nav_order: 5
permalink: "/nl/fivem/basics/nui.html"
description: "NUI is de HTML/JS-interface van een resource, getoond als volledige pagina over de game."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI is de HTML/JS-interface van een resource, getoond als volledige pagina over de game.

1. Declareer de pagina met `ui_page` en noem elk bestand dat ze laadt in `files`. Bestanden worden geserveerd vanaf `https://cfx-nui-<resource>/`.
2. Van Lua naar pagina: `SendNUIMessage(table)`; de pagina ontvangt dit in een `message`-event.
3. Van pagina naar Lua: een POST naar `https://<resource>/<name>`, afgehandeld door `RegisterNUICallback`. Beantwoord de callback altijd, anders blijft het verzoek hangen.
4. Geef muis en toetsenbord met `SetNuiFocus(true, true)` en geef ze terug als de pagina sluit.

- Met `nui_callback_strict_mode 'true'` (standaard aan op Enhanced) mag alleen de eigen pagina van de resource haar callbacks aanroepen.
- Debug de pagina op `http://localhost:13172/` of met `nui_devTools` in F8.

## Voorbeeld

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

<small>Bronnen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Geraadpleegd op 2026-12-13.</small>
