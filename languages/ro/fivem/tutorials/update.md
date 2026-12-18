---
title: "Actualizarea serverului"
parent: "Tutoriale"
grand_parent: "FiveM"
nav_order: 11
permalink: "/ro/fivem/tutorials/update.html"
description: "A ține un server la zi înseamnă trei lucruri: programul serverului (artifacts, cu txAdmin inclus), resursele tale și build-ul jocului pe care îl încarcă…"
lang: "ro"
generated: true
---

<div class="inline-tools">{% include theme-toggle.html %}{% include lang-menu.html inline=true %}</div>

# Actualizarea serverului

A ține un server la zi înseamnă trei lucruri: programul serverului (artifacts, cu txAdmin inclus), resursele tale și build-ul jocului pe care îl încarcă jucătorii.

## De ce contează

- Cfx suportă un artifact **recommended** până la șase săptămâni după următorul, unul **latest** până la două săptămâni după următorul.
- Serverele depășite arată jucătorilor un avertisment de sfârșit de suport (gri) sau de sfârșit de viață (roșu). Artifacts-urile nesuportate mai vechi de trei luni nu mai pot fi accesate din lista de servere.

## 1. Actualizează artifacts (și txAdmin)

txAdmin vine în interiorul FXServer: actualizarea artifacts actualizează și txAdmin.

1. Anunță un restart și oprește serverul (txAdmin → *Stop*).
2. Fă o **copie de siguranță** a folderului cu artifacts (`server/`), a `txData/` și a bazei tale de date.
3. Descarcă noul build **Latest Recommended** ([Windows](https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/) sau [Linux](https://runtime.fivem.net/artifacts/fivem/build_proot_linux/master/)).
4. Șterge **conținutul** din `server/` și extrage noul build în el. Pe Linux: `rm -rf alpine run.sh` în acel folder, apoi `tar xf fx.tar.xz`.
5. Pornește serverul ca înainte și verifică consola și versiunea afișată de txAdmin.

{: .warning }
**Atenție:** Înlocuiește doar folderul cu artifacts. Resursele tale, `server.cfg` și datele txAdmin se află în `txData/` (sau în folderul tău cu datele serverului) și nu trebuie șterse.

{: .tip }
**Sfat:** Încearcă un artifact nou pe o copie de test mai întâi, mai ales unul *Latest Optional*. Dacă ceva se strică, pune la loc copia de siguranță a lui `server/`: întoarcerea înseamnă doar schimbarea folderelor.

## 2. Actualizează-ți resursele

1. Citește changelog-ul sau notele de release ale fiecărei resurse înainte de actualizare: caută **schimbări incompatibile (breaking changes)**, dependențe noi și migrări SQL.
2. Ține modificările tale în afara fișierelor originale când poți (fișiere de configurare, fișiere `editable`), ca o actualizare să nu le suprascrie.
3. Înlocuiește folderul cu noul release, păstrează-ți configurația, rulează migrarea SQL dacă există una.
4. Actualizează mai întâi nucleul, în ordine: oxmysql → ox_lib → framework → ox_inventory/ox_target → restul.
5. Repornește serverul și citește consola.

{: .note }
**Notă:** Resursele instalate cu Git pot fi actualizate cu `git pull` în folderul lor; verifică mai întâi conflictele cu editările tale locale.

## 3. Alege build-ul jocului

Build-ul jocului decide ce conținut DLC (vehicule, haine, interioare) există pe serverul tău. Se citește doar la pornire:

```cfg
sv_enforceGameBuild 3889
```

1. Verifică dacă resursele tale suportă build-ul dorit (hărțile și pachetele de haine numesc adesea un minim).
2. Schimbă linia, repornește tot serverul, conectează-te o dată: jucătorii schimbă build-ul automat.
3. După o schimbare de build, verifică hainele add-on și orice stochează indexuri de haine.

Toate build-urile, alias-urile și ce adaugă fiecare: [sv_enforceGameBuild](../basics/sv-enforcegamebuild.md).

## Depanare

| Problemă | Remediu |
|---|---|
| Serverul nu pornește după o actualizare | Restaurează folderul `server/` anterior, apoi actualizează resursa care eșuează (adesea una veche care folosește o funcție eliminată). |
| txAdmin cere să fie configurat din nou | Ai șters `txData/` sau i-ai schimbat locația: restaurează-l sau pornește cu același `txDataPath`. |
| Erori SQL după actualizarea unei resurse | O migrare nu a fost rulată: aplică actualizarea SQL a resursei. |
| Vehiculele DLC noi nu apar | Build-ul jocului este prea mic: ridică `sv_enforceGameBuild`. |
| Jucătorii văd un avertisment de sfârșit de viață | Artifacts-urile sunt prea vechi: actualizează-le (pasul 1). |

<small>Surse: [Cfx: txAdmin (updates come with FXServer)](https://docs.fivem.net/docs/resources/txAdmin/), [Cfx: server download](https://docs.fivem.net/docs/server-download/), [Cfx: end of support and end of life of server builds](https://docs.fivem.net/docs/server-manual/end-of-support-end-of-life/), [Cfx: server commands (sv_enforceGameBuild)](https://docs.fivem.net/docs/server-manual/server-commands/), [ESX: updating](https://documentation.esx-framework.org/legacy/updating). Consultat la 2026-12-13.</small>
