---
title: "NUI"
parent: "Noțiuni de bază FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/ro/fivem/basics/nui.html"
description: "NUI este interfața HTML/JS a unei resurse, afișată ca o pagină pe tot ecranul, deasupra jocului."
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI este interfața HTML/JS a unei resurse, afișată ca o pagină pe tot ecranul, deasupra jocului.

1. Declară pagina cu `ui_page` și listează în `files` fiecare fișier pe care îl încarcă. Fișierele sunt servite de la `https://cfx-nui-<resource>/`.
2. Din Lua spre pagină: `SendNUIMessage(table)`; pagina îl primește într-un eveniment `message`.
3. Din pagină spre Lua: un POST la `https://<resource>/<name>`, tratat de `RegisterNUICallback`. Răspunde mereu la callback, altfel cererea rămâne agățată.
4. Dă mouse-ul și tastatura cu `SetNuiFocus(true, true)` și redă-le când pagina se închide.

- Cu `nui_callback_strict_mode 'true'` (implicit pe Enhanced), doar pagina proprie a resursei îi poate apela callback-urile.
- Depanează pagina la `http://localhost:13172/` sau cu `nui_devTools` în F8.

## Exemplu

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

<small>Surse: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consultat la 2026-12-13.</small>
