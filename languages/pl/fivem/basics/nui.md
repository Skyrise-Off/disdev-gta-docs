---
title: "NUI"
parent: "Podstawy FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/pl/fivem/basics/nui.html"
description: "NUI to interfejs HTML/JS resource'a, wyświetlany jako pełnoekranowa strona nad grą."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI to interfejs HTML/JS resource'a, wyświetlany jako pełnoekranowa strona nad grą.

1. Zadeklaruj stronę przez `ui_page` i wypisz w `files` każdy ładowany przez nią plik. Pliki są serwowane spod `https://cfx-nui-<resource>/`.
2. Z Lua do strony: `SendNUIMessage(table)`; strona odbiera to w zdarzeniu `message`.
3. Ze strony do Lua: POST na `https://<resource>/<name>`, obsługiwany przez `RegisterNUICallback`. Zawsze odpowiadaj na callback, inaczej żądanie zawisa.
4. Mysz i klawiaturę oddajesz stronie przez `SetNuiFocus(true, true)`; odbierz je z powrotem, gdy strona się zamyka.

- Z `nui_callback_strict_mode 'true'` (domyślnie włączone w Enhanced) callbacki może wywoływać tylko własna strona resource'a.
- Debuguj stronę pod `http://localhost:13172/` lub przez `nui_devTools` w F8.

## Przykład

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

<small>Źródła: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Sprawdzono 2026-12-13.</small>
