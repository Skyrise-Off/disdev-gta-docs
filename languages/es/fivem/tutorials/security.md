---
title: "Seguridad básica"
parent: "Tutoriales"
grand_parent: "FiveM"
nav_order: 12
permalink: "/es/fivem/tutorials/security.html"
description: "Unos pocos ajustes y hábitos detienen la mayoría de los ataques a un servidor de FiveM nuevo. Hazlos antes de abrir el servidor al público."
lang: "es"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Seguridad básica

Unos pocos ajustes y hábitos detienen la mayoría de los ataques a un servidor de FiveM nuevo. Hazlos antes de abrir el servidor al público.

## 1. Mantén los secretos en secreto

- Tu **clave de licencia**, la contraseña de la base de datos y cualquier clave de API van en un archivo aparte que nunca compartes, por ejemplo `secrets.cfg`, cargado desde `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Usa `set` para los valores privados. `setr` envía un valor a todos los clientes y `sets` lo publica en la lista de servidores.

## 2. Consola remota desactivada

RCON (consola remota por UDP) está desactivado mientras no se defina `rcon_password`. Gestiona el servidor desde txAdmin en su lugar.

{: .warning }
**Atención:** Si de verdad necesitas RCON, usa una contraseña larga y aleatoria y no la reutilices. Cualquiera que la tenga controla el servidor.

## 3. Rechaza Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) es el valor por defecto: mantenlo. Permitir Script Hook V deja que los jugadores ejecuten menús de mods locales en tu servidor.

## 4. Identificadores de Steam (opcional)

`steam_webApiKey` ya no funciona (desde el 2026-11-04). Si tus normas o tus scripts dependen de los identificadores `steam:`, exige en su lugar una cuenta de Steam vinculada:

```cfg
set sv_enforceSteamAuth true
```

Si no, prefiere los identificadores `license:` o `fivem:`, que tiene todo jugador.

## 5. Permisos con ACE

El control de acceso integrado de FiveM da permisos (**ACE**) a **principales** (grupos o jugadores). Da los permisos de administrador a identificadores, nunca a nombres:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Consejo:** Los frameworks asignan sus propios grupos a ACE (`group.admin`, `qbcore.god`…): sigue la guía de tu framework. txAdmin tiene sus propias cuentas de administrador y permisos, separados de los ACE del juego.

## 6. Oculta las IP de los jugadores

```cfg
set sv_endpointPrivacy true
```

Las direcciones IP de los jugadores quedan entonces ocultas en los informes públicos del servidor.

## 7. No ejecutes nunca scripts filtrados

Los recursos filtrados, "nulled" o crackeados son una forma habitual de colar **backdoors**: código oculto que da permisos de administrador a un desconocido, ejecuta comandos, roba tu base de datos o tu clave de licencia, o llama a un servidor remoto. Además incumplen los términos de Cfx y los derechos del autor.

- Descarga los recursos solo de su autor (releases de GitHub, la tienda del autor, Cfx Portal para los assets con escrow).
- Antes de instalar un script gratuito de una fuente desconocida, busca en él `PerformHttpRequest`, `load(`, `assert(load`, cadenas largas codificadas y código ofuscado.
- Los recursos de pago protegidos con Asset Escrow se entregan a tu cuenta de Cfx: nunca necesitas una "copia gratuita".

## 8. Comprobaciones en el servidor en tus propios scripts

El cliente se puede modificar: no te fíes nunca de lo que envía. El servidor debe comprobar permisos, distancias, cantidades y tiempos de espera en cada evento que da dinero u objetos. Activa `setr sv_stateBagStrictMode true` cuando tus recursos escriban state bags solo desde el servidor (ver [State bags](../basics/state-bags.md)).

## Lista de comprobación

| Elemento | Hecho cuando |
|---|---|
| Clave de licencia y contraseñas | en `secrets.cfg`, sin compartir |
| RCON | `rcon_password` sin definir |
| Script Hook | `sv_scriptHookAllowed 0` |
| Administradores | ACE sobre identificadores, cuentas de txAdmin con contraseñas seguras |
| Puerto 40120 de txAdmin | cerrado a internet o limitado a tu IP |
| Recursos | solo de sus autores, mantenidos al día ([Actualizar el servidor](update.md)) |

<small>Fuentes: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultado el 2026-12-13.</small>
