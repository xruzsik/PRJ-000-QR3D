---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.636900+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "cc9e2974-fad0-4460-966c-1b450efeff46"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Architecture Diagram"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Architektúra aplikácie Postavičky na trase: komponenty a tok dát od kamery k postavičke."


# 👥 AUTHORSHIP ------------------------------------------------------

# Hlavný autor – z globálneho configu
author: "Roman Kazicka"

# Zoznam autorov – generuje skript
authors:
  - "Dániel Ruzsik, Lukáš Šebök"


# 🗂 CLASSIFICATION ---------------------------------------------------

# Nadradená kategória – môže doplniť používateľ
category: ""

# Typ dokumentu (guide, case, tutorial...) – používateľ (voliteľné)
type: ""

# Priorita (low/medium/high) – voliteľné
priority: ""

# Tagy – odporúča sa 2–6 tagov.
# Typy tagov:
#   - rámce: knife, 7ds, sdlc, q12
#   - účel: tutorial, guide, pattern, case-study
#   - téma: git, backup, ai, communication
#   - úroveň: beginner, intermediate, advanced
tags: []


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-10-26 09:24"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-11-30 15:27"

# Stav dokumentu – default "backlog"
status: "draft"

# Viditeľnosť – default "public"
privacy: "public"


# ⚖ INTELLECTUAL PROPERTY -------------------------------------------

# Držiteľ práv k obsahu – dopĺňa skript
rights_holder_content: "Roman Kazicka"

# Systémový vlastník práv
rights_holder_system: "CAA / KNIFE / LetItGrow"

# Licencia
license: "CC-BY-NC-SA-4.0"

# Disclaimer
disclaimer: "Use at your own risk. Methods provided as-is; participation is voluntary and context-aware."

# Copyright
copyright: "© 2025 Roman Kazicka"


# 🔗 ORIGIN / PROVENANCE ---------------------------------------------

# Repozitár pôvodu
origin_repo: ""

# URL pôvodného repozitára
origin_repo_url: ""

# Commit pôvodu
origin_commit: ""

# Branch pôvodu
origin_branch: ""

# Systém pôvodu (CAA/KNIFE/STHDF…)
origin_system: "CAA"

# Pôvodný autor
origin_author: "Roman Kazicka"

# Importovaný zdroj
origin_imported_from: ""

# Dátum importu
origin_import_date: ""


# 🧱 RESERVED ---------------------------------------------------------

fm_reserved1: ""
fm_reserved2: ""
---

<!-- SDLC_INSTANCE_ID: PRJ-000-QR3D -->

# 🗺️ Architecture Diagram

Všetko beží v telefóne, bez servera a bez internetu.

```mermaid
flowchart TB
  camera["Kamera a pohybové senzory"]
  arcore["ARCore<br/>poloha telefónu v priestore"]
  scan["QrScanner + ML Kit<br/>obsah QR a 4 rohy, 2 až 8-krát za sekundu"]
  pose["qr/: poloha kódu<br/>z rohov a tlačenej veľkosti, 3 zhodné merania"]
  screen["ArScreen<br/>postavička pri kóde alebo na zemi"]
  render["SceneView<br/>vykreslenie 3D modelu"]
  route[("route.json a GLB modely")]
  companion["companion/<br/>sprevádzanie hráča"]
  ui["TrailUi<br/>príbeh, zbierka, odznak, tipy"]
  store[("Zbierka v telefóne")]

  camera --> arcore --> scan --> pose --> screen --> render
  route -. veľkosť kódu .-> pose
  route -. model, posun, príbeh .-> screen
  screen <--> companion
  screen --> ui --> store
```

## Tok dát od kamery k postavičke

1. **ARCore** sleduje polohu telefónu v priestore z kamery a pohybových senzorov. Okrem toho dáva body v priestore, z ktorých sa odhaduje výška podlahy.
2. **ML Kit** dostane obraz z kamery 2 až 8-krát za sekundu (podľa `ScanPacer`) a vráti obsah QR kódu, napr. `smvit-ar:fox`, a jeho 4 rohy v obraze.
3. **Katalóg trasy** (`Catalog.kt` zo súboru `route.json`) podľa obsahu kódu povie, ktorá postavička to je, aký veľký je vytlačený kód, aký model, posun a príbeh.
4. **Výpočet polohy kódu** (`qr/`): z rohov, tlačenej veľkosti a polohy telefónu vypočíta polohu a natočenie kódu v priestore, určí, ktorý roh je ktorý, a polohu prijme až po 3 zhodných meraniach.
5. **AR obrazovka** (`ArScreen.kt`) postaví postavičku ku kódu, alebo na zem pod neho. Keď kód zmizne zo záberu, drží ju na kotve ARCore.
6. Keď hráč odíde, prevezme postavičku **sprevádzanie** (`companion/`): ide za hráčom po odhadnutej podlahe.
7. **SceneView (Filament)** vykreslí animovaný 3D model a **UI** (`TrailUi.kt`) ukáže príbeh, zbierku, odznak a tipy. Zbierka sa uloží v telefóne (`CollectionStore.kt`).

## Komponenty

| Komponent | Úloha | Kód |
|-----------|-------|-----|
| ARCore | sleduje polohu telefónu v priestore | knižnica Google |
| QrScanner + ML Kit | prečíta QR v obraze kamery, vráti obsah a 4 rohy | `qr/QrScanner.kt` |
| Výpočet polohy kódu | z rohov a tlačenej veľkosti (10 cm) vypočíta polohu a natočenie kódu, určí, ktorý roh je ktorý, a prijme polohu až po 3 zhodných meraniach | `qr/QrPoseSolver.kt`, `QrOrientation.kt`, `QrPoseFilter.kt` |
| Katalóg trasy | načíta a skontroluje `route.json` | `Catalog.kt`, `Json.kt` |
| AR obrazovka | zobrazí postavičku pri kóde alebo na zemi pod ním, drží ju na kotve, keď kód zmizne zo záberu | `ArScreen.kt` |
| Sprevádzanie | pohyb postavičky za hráčom, odhad podlahy | `companion/Companion.kt`, `Floor.kt` |
| UI a zbierka | obrazovky, texty, uloženie zbierky | `TrailUi.kt`, `CollectionStore.kt`, `TrailProgress.kt` |

## Rámce súradníc

Kód má os +Y kolmo von z papiera. Postavička však stojí vo **„zvislom“ rámci** kódu: +Y je hore podľa gravitácie, +Z vodorovne k hráčovi. Preto stojí rovno aj pri kóde na stĺpiku či ležiacom na zemi. Pri `standOnGround` sa tento rámec posunie na výšku podlahy.

---
**Navigation:** [⬆️ Up](./index.md)
