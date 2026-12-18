---
title: "Sicurezza di base"
parent: "Tutorial"
grand_parent: "FiveM"
nav_order: 12
permalink: "/it/fivem/tutorials/security.html"
description: "Poche impostazioni e abitudini fermano la maggior parte degli attacchi a un nuovo server FiveM. Falle prima di aprire il server al pubblico."
lang: "it"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Sicurezza di base

Poche impostazioni e abitudini fermano la maggior parte degli attacchi a un nuovo server FiveM. Falle prima di aprire il server al pubblico.

## 1. Tieni segreti i segreti

- La tua **chiave di licenza**, la password del database e qualsiasi chiave API vanno in un file separato che non condividi mai, per esempio `secrets.cfg`, caricato da `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Usa `set` per i valori privati. `setr` invia un valore a ogni client e `sets` lo pubblica nell'elenco dei server.

## 2. Console remota disattivata

La RCON (console remota via UDP) è disattivata finché `rcon_password` non è impostata. Gestisci invece il server da txAdmin.

{: .warning }
**Attenzione:** Se ti serve davvero la RCON, usa una password lunga e casuale e non riutilizzarla mai. Chiunque la conosca controlla il server.

## 3. Rifiuta Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) è il valore predefinito: mantienilo. Consentire Script Hook V permette ai giocatori di usare mod menu locali sul tuo server.

## 4. Identificatori Steam (facoltativo)

`steam_webApiKey` non funziona più (dal 04-11-2026). Se le tue regole o i tuoi script si basano su identificatori `steam:`, richiedi invece un account Steam collegato:

```cfg
set sv_enforceSteamAuth true
```

Altrimenti preferisci gli identificatori `license:` o `fivem:`, che ogni giocatore ha.

## 5. Permessi con ACE

Il controllo degli accessi integrato di FiveM assegna diritti (**ACE**) a **principal** (gruppi o giocatori). Dai i diritti di admin agli identificatori, mai ai nomi:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Consiglio:** I framework mappano i propri gruppi su ACE (`group.admin`, `qbcore.god`…): segui la guida del tuo framework. txAdmin ha propri account amministratore e permessi, separati dagli ACE in gioco.

## 6. Nascondi gli IP dei giocatori

```cfg
set sv_endpointPrivacy true
```

Gli indirizzi IP dei giocatori vengono così nascosti dai report pubblici del server.

## 7. Non usare mai script trapelati

Le resource trapelate, "nulled" o crackate sono un modo frequente per piantare **backdoor**: codice nascosto che dà a uno sconosciuto i diritti di admin, esegue comandi, ruba il tuo database o la tua chiave di licenza, o chiama un server remoto. Violano inoltre i termini di Cfx e i diritti dell'autore.

- Scarica le resource solo dal loro autore (release su GitHub, lo store dell'autore, Cfx Portal per gli asset con escrow).
- Prima di installare uno script gratuito da una fonte sconosciuta, cercaci dentro `PerformHttpRequest`, `load(`, `assert(load`, lunghe stringhe codificate e codice offuscato.
- Le resource a pagamento protette con Asset Escrow vengono consegnate al tuo account Cfx: non ti serve mai una "copia gratuita".

## 8. Controlli lato server nei tuoi script

Il client può essere modificato: non fidarti mai di ciò che invia. Il server deve controllare permessi, distanze, quantità e cooldown per ogni evento che dà denaro o oggetti. Attiva `setr sv_stateBagStrictMode true` quando le tue resource scrivono gli state bag solo dal server (vedi [State bag](../basics/state-bags.md)).

## Checklist

| Voce | Fatto quando |
|---|---|
| Chiave di licenza e password | in `secrets.cfg`, non condivisi |
| RCON | `rcon_password` non impostata |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admin | ACE sugli identificatori, account txAdmin con password robuste |
| Porta 40120 di txAdmin | chiusa a internet o limitata al tuo IP |
| Resource | solo dai loro autori, tenute aggiornate ([Aggiornare il server](update.md)) |

<small>Fonti: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Consultato il 2026-12-13.</small>
