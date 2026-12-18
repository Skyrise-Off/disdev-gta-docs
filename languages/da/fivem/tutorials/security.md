---
title: "Grundlæggende sikkerhed"
parent: "Vejledninger"
grand_parent: "FiveM"
nav_order: 12
permalink: "/da/fivem/tutorials/security.html"
description: "Nogle få indstillinger og vaner stopper de fleste angreb på en ny FiveM-server. Gør dem, før du åbner serveren for offentligheden."
lang: "da"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Grundlæggende sikkerhed

Nogle få indstillinger og vaner stopper de fleste angreb på en ny FiveM-server. Gør dem, før du åbner serveren for offentligheden.

## 1. Hold hemmelighederne hemmelige

- Din **licensnøgle**, databasens adgangskode og eventuelle API-nøgler lægges i en separat fil, du aldrig deler, for eksempel `secrets.cfg`, der indlæses fra `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Brug `set` til private værdier. `setr` sender en værdi til alle clients, og `sets` offentliggør den på serverlisten.

## 2. Remote console slået fra

RCON (remote console over UDP) er slået fra, så længe `rcon_password` ikke er sat. Administrér i stedet serveren fra txAdmin.

{: .warning }
**Advarsel:** Hvis du virkelig har brug for RCON, så brug en lang, tilfældig adgangskode, og genbrug den aldrig. Enhver, der har den, styrer serveren.

## 3. Afvis Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (falsk) er standard: behold den. Hvis du tillader Script Hook V, kan spillere køre lokale mod-menuer på din server.

## 4. Steam-identifikatorer (valgfrit)

`steam_webApiKey` virker ikke længere (siden 2026-11-04). Hvis dine regler eller scripts er afhængige af `steam:`-identifikatorer, så kræv i stedet en tilknyttet Steam-konto:

```cfg
set sv_enforceSteamAuth true
```

Ellers foretræk identifikatorerne `license:` eller `fivem:`, som alle spillere har.

## 5. Tilladelser med ACE

FiveM's indbyggede adgangskontrol giver rettigheder (**ACE'er**) til **principals** (grupper eller spillere). Giv admin-rettigheder til identifikatorer, aldrig til navne:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tip:** Frameworks knytter deres egne grupper til ACE (`group.admin`, `qbcore.god`…): følg dit frameworks guide. txAdmin har sine egne administratorkonti og tilladelser, adskilt fra ACE i spillet.

## 6. Skjul spillernes IP'er

```cfg
set sv_endpointPrivacy true
```

Spillernes IP-adresser skjules så i offentlige serverrapporter.

## 7. Kør aldrig lækkede scripts

Lækkede, "nulled" eller kopibeskyttelsesfjernede resources er en almindelig måde at plante **bagdøre** på: skjult kode, der giver en fremmed admin-rettigheder, kører kommandoer, stjæler din database eller din licensnøgle eller kalder en fjernserver. De bryder også Cfx' vilkår og forfatterens rettigheder.

- Download kun resources fra deres forfatter (GitHub-releases, forfatterens butik, Cfx Portal til escrow-beskyttede assets).
- Før du installerer et gratis script fra en ukendt kilde, så søg i det efter `PerformHttpRequest`, `load(`, `assert(load`, lange kodede strenge og obfuskeret kode.
- Betalte resources beskyttet med Asset Escrow leveres til din Cfx-konto: du har aldrig brug for en "gratis kopi".

## 8. Servertjek i dine egne scripts

Clienten kan ændres: stol aldrig på det, den sender. Serveren skal kontrollere tilladelser, afstande, beløb og nedkølingstider for hvert event, der giver penge eller genstande. Slå `setr sv_stateBagStrictMode true` til, når dine resources kun skriver state bags fra serveren (se [State bags](../basics/state-bags.md)).

## Tjekliste

| Punkt | Færdigt, når |
|---|---|
| Licensnøgle og adgangskoder | i `secrets.cfg`, ikke delt |
| RCON | `rcon_password` er ikke sat |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE på identifikatorer, txAdmin-konti med stærke adgangskoder |
| txAdmin-port 40120 | lukket mod internettet eller begrænset til din IP |
| Ressourcer | kun fra deres forfattere, holdt opdateret ([Opdatér serveren](update.md)) |

<small>Kilder: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Set den 2026-12-13.</small>
