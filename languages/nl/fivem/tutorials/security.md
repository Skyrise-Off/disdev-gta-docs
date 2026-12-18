---
title: "Basisbeveiliging"
parent: "Handleidingen"
grand_parent: "FiveM"
nav_order: 12
permalink: "/nl/fivem/tutorials/security.html"
description: "Een paar instellingen en gewoonten stoppen de meeste aanvallen op een nieuwe FiveM-server. Doe ze voordat je de server voor het publiek opent."
lang: "nl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Basisbeveiliging

Een paar instellingen en gewoonten stoppen de meeste aanvallen op een nieuwe FiveM-server. Doe ze voordat je de server voor het publiek opent.

## 1. Houd de geheimen geheim

- Je **licentiesleutel**, het databasewachtwoord en eventuele API-sleutels horen in een apart bestand dat je nooit deelt, bijvoorbeeld `secrets.cfg`, geladen vanuit `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Gebruik `set` voor privéwaarden. `setr` stuurt een waarde naar elke client en `sets` publiceert hem in de serverlijst.

## 2. Remote console uit

RCON (remote console via UDP) staat uit zolang `rcon_password` niet is ingesteld. Beheer de server liever vanuit txAdmin.

{: .warning }
**Let op:** Als je RCON echt nodig hebt, gebruik dan een lang willekeurig wachtwoord en hergebruik het nooit. Wie het heeft, bestuurt de server.

## 3. Script Hook weigeren

```cfg
sv_scriptHookAllowed 0
```

`0` (false) is de standaard: houd dat zo. Als je Script Hook V toestaat, kunnen spelers lokale modmenu's op je server draaien.

## 4. Steam-identifiers (optioneel)

`steam_webApiKey` werkt niet meer (sinds 2026-11-04). Als je regels of scripts op `steam:`-identifiers vertrouwen, eis dan in plaats daarvan een gekoppeld Steam-account:

```cfg
set sv_enforceSteamAuth true
```

Gebruik anders liever de identifiers `license:` of `fivem:`, die elke speler heeft.

## 5. Rechten met ACE

De ingebouwde toegangscontrole van FiveM geeft rechten (**ACE's**) aan **principals** (groepen of spelers). Geef adminrechten aan identifiers, nooit aan namen:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tip:** Frameworks koppelen hun eigen groepen aan ACE (`group.admin`, `qbcore.god`…): volg de gids van je framework. txAdmin heeft eigen beheerdersaccounts en rechten, los van de ACE in de game.

## 6. Speler-IP's verbergen

```cfg
set sv_endpointPrivacy true
```

IP-adressen van spelers zijn dan verborgen in openbare serverrapporten.

## 7. Draai nooit gelekte scripts

Gelekte, "nulled" of gekraakte resources zijn een gangbare manier om **backdoors** te planten: verborgen code die een vreemde adminrechten geeft, commando's uitvoert, je database of je licentiesleutel steelt of een externe server aanroept. Ze overtreden ook de voorwaarden van Cfx en de rechten van de auteur.

- Download resources alleen bij hun auteur (GitHub-releases, de winkel van de auteur, het Cfx Portal voor escrow-assets).
- Doorzoek een gratis script van een onbekende bron voor je het installeert op `PerformHttpRequest`, `load(`, `assert(load`, lange gecodeerde strings en geobfusceerde code.
- Betaalde resources die met Asset Escrow zijn beschermd, worden aan je Cfx-account geleverd: je hebt nooit een "gratis kopie" nodig.

## 8. Servercontroles in je eigen scripts

De client kan worden aangepast: vertrouw nooit wat hij stuurt. De server moet rechten, afstanden, bedragen en cooldowns controleren voor elk event dat geld of items geeft. Zet `setr sv_stateBagStrictMode true` aan als je resources state bags alleen vanaf de server schrijven (zie [State bags](../basics/state-bags.md)).

## Checklist

| Onderdeel | Klaar als |
|---|---|
| Licentiesleutel en wachtwoorden | in `secrets.cfg`, niet gedeeld |
| RCON | `rcon_password` niet ingesteld |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE op identifiers, txAdmin-accounts met sterke wachtwoorden |
| txAdmin-poort 40120 | gesloten voor het internet of beperkt tot jouw IP |
| Resources | alleen van hun auteurs, up-to-date gehouden ([De server bijwerken](update.md)) |

<small>Bronnen: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Geraadpleegd op 2026-12-13.</small>
