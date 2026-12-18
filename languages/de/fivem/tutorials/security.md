---
title: "Grundlegende Sicherheit"
parent: "Anleitungen"
grand_parent: "FiveM"
nav_order: 12
permalink: "/de/fivem/tutorials/security.html"
description: "Ein paar Einstellungen und Gewohnheiten stoppen die meisten Angriffe auf einen neuen FiveM-Server. Erledige sie, bevor du den Server für die Öffentlichkeit…"
lang: "de"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Grundlegende Sicherheit

Ein paar Einstellungen und Gewohnheiten stoppen die meisten Angriffe auf einen neuen FiveM-Server. Erledige sie, bevor du den Server für die Öffentlichkeit öffnest.

## 1. Geheimnisse geheim halten

- Dein **Lizenzschlüssel**, das Datenbankpasswort und alle API-Schlüssel gehören in eine separate Datei, die du nie teilst, zum Beispiel `secrets.cfg`, die von der `server.cfg` geladen wird:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Nutze `set` für private Werte. `setr` sendet einen Wert an jeden Client und `sets` veröffentlicht ihn in der Serverliste.

## 2. Remote-Konsole aus

RCON (Remote-Konsole über UDP) ist aus, solange `rcon_password` nicht gesetzt ist. Verwalte den Server stattdessen über txAdmin.

{: .warning }
**Achtung:** Wenn du RCON wirklich brauchst, nutze ein langes zufälliges Passwort und verwende es nie wieder. Wer es kennt, kontrolliert den Server.

## 3. Script Hook ablehnen

```cfg
sv_scriptHookAllowed 0
```

`0` (false) ist der Standard: Behalte ihn bei. Wenn du Script Hook V erlaubst, können Spieler lokale Mod-Menüs auf deinem Server nutzen.

## 4. Steam-Identifier (optional)

`steam_webApiKey` funktioniert nicht mehr (seit dem 04.11.2026). Wenn deine Regeln oder Scripts auf `steam:`-Identifier angewiesen sind, verlange stattdessen ein verknüpftes Steam-Konto:

```cfg
set sv_enforceSteamAuth true
```

Andernfalls bevorzuge die Identifier `license:` oder `fivem:`, die jeder Spieler hat.

## 5. Berechtigungen mit ACE

Die eingebaute Zugriffskontrolle von FiveM vergibt Rechte (**ACEs**) an **Principals** (Gruppen oder Spieler). Gib Admin-Rechte an Identifier, nie an Namen:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Tipp:** Frameworks ordnen ihre eigenen Gruppen ACE zu (`group.admin`, `qbcore.god`…): Folge der Anleitung deines Frameworks. txAdmin hat eigene Admin-Konten und Berechtigungen, getrennt vom ACE im Spiel.

## 6. Spieler-IPs verbergen

```cfg
set sv_endpointPrivacy true
```

Die IP-Adressen der Spieler werden dann in öffentlichen Serverberichten verborgen.

## 7. Nie geleakte Scripts betreiben

Geleakte, „genullte“ oder gecrackte Resources sind ein häufiger Weg, **Backdoors** einzuschleusen: versteckten Code, der einem Fremden Admin-Rechte gibt, Befehle ausführt, deine Datenbank oder deinen Lizenzschlüssel stiehlt oder einen entfernten Server aufruft. Sie verstoßen außerdem gegen die Cfx-Bedingungen und die Rechte des Autors.

- Lade Resources nur von ihrem Autor herunter (GitHub-Releases, der Store des Autors, Cfx Portal für Escrow-Assets).
- Durchsuche ein kostenloses Script aus unbekannter Quelle vor der Installation nach `PerformHttpRequest`, `load(`, `assert(load`, langen kodierten Strings und obfuskiertem Code.
- Kostenpflichtige Resources mit Asset-Escrow-Schutz werden in dein Cfx-Konto geliefert: Du brauchst nie eine „kostenlose Kopie“.

## 8. Serverseitige Prüfungen in deinen eigenen Scripts

Der Client kann manipuliert werden: Vertraue nie dem, was er sendet. Der Server muss bei jedem Event, das Geld oder Items vergibt, Berechtigungen, Entfernungen, Mengen und Cooldowns prüfen. Aktiviere `setr sv_stateBagStrictMode true`, wenn deine Resources State Bags nur vom Server aus schreiben (siehe [State Bags](../basics/state-bags.md)).

## Checkliste

| Punkt | Erledigt, wenn |
|---|---|
| Lizenzschlüssel und Passwörter | in `secrets.cfg`, nicht geteilt |
| RCON | `rcon_password` nicht gesetzt |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admins | ACE auf Identifiern, txAdmin-Konten mit starken Passwörtern |
| txAdmin-Port 40120 | zum Internet geschlossen oder auf deine IP beschränkt |
| Ressourcen | nur von ihren Autoren, aktuell gehalten ([Den Server aktualisieren](update.md)) |

<small>Quellen: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Abgerufen am 2026-12-13.</small>
