---
title: "NUI"
parent: "FiveM-Grundlagen"
grand_parent: "FiveM"
nav_order: 5
permalink: "/de/fivem/basics/nui.html"
description: "NUI ist die HTML/JS-Oberfläche einer Resource, als Vollbildseite über dem Spiel angezeigt."
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI ist die HTML/JS-Oberfläche einer Resource, als Vollbildseite über dem Spiel angezeigt.

1. Deklariere die Seite mit `ui_page` und liste jede Datei, die sie lädt, in `files` auf. Die Dateien werden unter `https://cfx-nui-<resource>/` ausgeliefert.
2. Lua an Seite: `SendNUIMessage(table)`; die Seite empfängt es in einem `message`-Event.
3. Seite an Lua: ein POST an `https://<resource>/<name>`, verarbeitet von `RegisterNUICallback`. Beantworte den Callback immer, sonst hängt die Anfrage.
4. Maus und Tastatur gibst du mit `SetNuiFocus(true, true)`, und du gibst sie zurück, wenn die Seite schließt.

- Mit `nui_callback_strict_mode 'true'` (auf Enhanced Standard) darf nur die eigene Seite der Resource ihre Callbacks aufrufen.
- Debugge die Seite unter `http://localhost:13172/` oder mit `nui_devTools` in F8.

## Beispiel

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

<small>Quellen: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Abgerufen am 2026-12-13.</small>
