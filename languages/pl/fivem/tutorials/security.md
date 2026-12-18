---
title: "Podstawy bezpieczeństwa"
parent: "Poradniki"
grand_parent: "FiveM"
nav_order: 12
permalink: "/pl/fivem/tutorials/security.html"
description: "Kilka ustawień i nawyków powstrzymuje większość ataków na nowy serwer FiveM. Zrób je, zanim otworzysz serwer publicznie."
lang: "pl"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Podstawy bezpieczeństwa

Kilka ustawień i nawyków powstrzymuje większość ataków na nowy serwer FiveM. Zrób je, zanim otworzysz serwer publicznie.

## 1. Trzymaj sekrety w tajemnicy

- Twój **klucz licencyjny**, hasło do bazy i wszelkie klucze API trafiają do osobnego pliku, którego nigdy nie udostępniasz, na przykład `secrets.cfg`, ładowanego z `server.cfg`:

```cfg
# server.cfg
exec secrets.cfg
```

```cfg
# secrets.cfg (never in screenshots, Discord or a public Git repository)
sv_licenseKey "your-key-from-portal.cfx.re"
set mysql_connection_string "mysql://fivem:password@localhost/fivem"
```

- Dla prywatnych wartości używaj `set`. `setr` wysyła wartość do każdego klienta, a `sets` publikuje ją na liście serwerów.

## 2. Wyłącz zdalną konsolę

RCON (zdalna konsola przez UDP) jest wyłączony, dopóki `rcon_password` nie jest ustawione. Zarządzaj serwerem zamiast tego przez txAdmin.

{: .warning }
**Uwaga:** Jeśli naprawdę potrzebujesz RCON, użyj długiego losowego hasła i nigdy go nie używaj ponownie. Każdy, kto je zna, kontroluje serwer.

## 3. Odrzuć Script Hook

```cfg
sv_scriptHookAllowed 0
```

`0` (false) to wartość domyślna: zostaw ją. Zezwolenie na Script Hook V pozwala graczom uruchamiać na twoim serwerze lokalne menu modów.

## 4. Identyfikatory Steam (opcjonalnie)

`steam_webApiKey` już nie działa (od 2026-11-04). Jeśli twoje zasady lub skrypty opierają się na identyfikatorach `steam:`, wymagaj zamiast tego połączonego konta Steam:

```cfg
set sv_enforceSteamAuth true
```

W przeciwnym razie preferuj identyfikatory `license:` lub `fivem:`, które ma każdy gracz.

## 5. Uprawnienia z ACE

Wbudowana kontrola dostępu FiveM nadaje prawa (**ACE**) **principalom** (grupom lub graczom). Nadawaj prawa admina identyfikatorom, nigdy nazwom:

```cfg
# rights of the admin group
add_ace group.admin command allow       # every command
add_ace group.admin command.quit deny   # except stopping the server

# put a player in the group (identifier from txAdmin or the console)
add_principal identifier.fivem:1234567 group.admin
```

{: .tip }
**Wskazówka:** Frameworki mapują własne grupy na ACE (`group.admin`, `qbcore.god`...): postępuj według poradnika swojego frameworka. txAdmin ma własne konta adminów i uprawnienia, oddzielne od ACE w grze.

## 6. Ukryj adresy IP graczy

```cfg
set sv_endpointPrivacy true
```

Adresy IP graczy są wtedy ukryte w publicznych raportach serwera.

## 7. Nigdy nie uruchamiaj wyciekłych skryptów

Wyciekłe, "nulled" lub złamane resource'y to częsty sposób na podłożenie **backdoorów**: ukrytego kodu, który daje obcej osobie prawa admina, uruchamia komendy, kradnie twoją bazę lub klucz licencyjny albo łączy się ze zdalnym serwerem. Łamią też warunki Cfx i prawa autora.

- Pobieraj resource'y tylko od ich autora (releases na GitHubie, sklep autora, Cfx Portal dla zasobów z escrow).
- Zanim zainstalujesz darmowy skrypt z nieznanego źródła, wyszukaj w nim `PerformHttpRequest`, `load(`, `assert(load`, długie zakodowane ciągi i zaciemniony kod.
- Płatne resource'y chronione przez Asset Escrow są dostarczane na twoje konto Cfx: nigdy nie potrzebujesz "darmowej kopii".

## 8. Sprawdzanie po stronie serwera we własnych skryptach

Klient można zmodyfikować: nigdy nie ufaj temu, co wysyła. Serwer musi sprawdzać uprawnienia, odległości, kwoty i cooldowny przy każdym evencie dającym pieniądze lub przedmioty. Włącz `setr sv_stateBagStrictMode true`, gdy twoje resource'y zapisują state bagi tylko z serwera (zob. [State bagi](../basics/state-bags.md)).

## Lista kontrolna

| Pozycja | Gotowe, gdy |
|---|---|
| Klucz licencyjny i hasła | w `secrets.cfg`, nieudostępniane |
| RCON | `rcon_password` nieustawione |
| Script Hook | `sv_scriptHookAllowed 0` |
| Admini | ACE na identyfikatorach, konta txAdmin z silnymi hasłami |
| Port txAdmin 40120 | zamknięty dla internetu lub ograniczony do twojego IP |
| Resource'y | tylko od ich autorów, aktualizowane ([Aktualizacja serwera](update.md)) |

<small>Źródła: [Cfx: server commands (rcon_password, sv_scriptHookAllowed, sv_enforceSteamAuth, add_ace)](https://docs.fivem.net/docs/server-manual/server-commands/), [Cfx: built-in ACL security](https://docs.fivem.net/docs/cookbook/2021/07/17/quick-note-on-using-built-in-acl-security/), [Cfx: txAdmin permissions](https://docs.fivem.net/docs/resources/txAdmin/permissions/), [Cfx: what's changed in FiveM for GTAV Enhanced](https://docs.fivem.net/docs/developers/legacy-vs-enhanced/), [Cfx: Asset Escrow](https://docs.fivem.net/docs/server-manual/asset-escrow/). Sprawdzono 2026-12-13.</small>
