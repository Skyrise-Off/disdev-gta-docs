---
title: "NUI"
parent: "Noções básicas de FiveM"
grand_parent: "FiveM"
nav_order: 5
permalink: "/pt-br/fivem/basics/nui.html"
description: "NUI é a interface HTML/JS de um resource, exibida como página em tela cheia sobre o jogo."
lang: "pt-br"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# NUI

NUI é a interface HTML/JS de um resource, exibida como página em tela cheia sobre o jogo.

1. Declare a página com `ui_page` e liste em `files` todos os arquivos que ela carrega. Os arquivos são servidos em `https://cfx-nui-<resource>/`.
2. Lua para a página: `SendNUIMessage(table)`; a página recebe a mensagem em um evento `message`.
3. Página para Lua: um POST para `https://<resource>/<name>`, tratado por `RegisterNUICallback`. Sempre responda ao callback, senão a requisição trava.
4. Dê o mouse e o teclado com `SetNuiFocus(true, true)` e devolva-os quando a página fechar.

- Com `nui_callback_strict_mode 'true'` (padrão no Enhanced), só a página do próprio resource pode chamar seus callbacks.
- Depure a página em `http://localhost:13172/` ou com `nui_devTools` no F8.

## Exemplo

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

<small>Fontes: [Cfx documentation](https://docs.fivem.net/docs/scripting-manual/nui-development/). Consultado em 2026-12-13.</small>
