---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.643427+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "656c1cc2-7cfa-4bf1-934b-80690a587b9a"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Code Structure"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Štruktúra repozitára a kódu aplikácie Postavičky na trase."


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

# 📁 Code Structure

| Priečinok / súbor | Obsah |
|-------------------|-------|
| `content/docs/` | táto dokumentácia (Docusaurus: 7Ds, SDLC, Q12, študenti) |
| `src/` | Android aplikácia, samostatný Gradle projekt |
| `src/app/src/main/java/com/smvit/ar/` | `MainActivity.kt`, `ArScreen.kt`, `TrailUi.kt` (obrazovky); `Catalog.kt`, `Json.kt` (`route.json`); `TrailProgress.kt`, `CollectionStore.kt` (zbierka, odznak); `SearchHint.kt` (tipy) |
| `.../ar/qr/` | poloha QR kódu: solver, orientácia, filter, tempo čítania |
| `.../ar/companion/` | sprevádzanie hráča, odhad podlahy |
| `src/app/src/main/assets/` | `route.json` a `models/*.glb`: obsah trasy |
| `src/app/src/test/` | unit testy (bežia na PC) |
| `src/content/markers/` | `animals.pdf`, `qr-test-sheet.pdf`, `3d/*.stl` |
| `src/content/qrsheet/` | nástroj na PC, ktorý z QR kódov urobí PDF na tlač |
| `src/content/tools/` | prevod glTF na GLB, PDF na STL dosky |
| `src/env.sh`, `studio.sh`, `gradlew` | voliteľné lokálne nástroje v `src/tools/` |
| `src/README.md` | build, testy, formát `route.json` |

Rozpis jednotlivých súborov s popisom: [D5 – Štruktúra kódu](../../7ds/05.D5-Implementation/index.md).

**Zásady:** výpočty bez závislosti na Androide (geometria, poloha kódu, sprevádzanie, katalóg, tipy) sú v samostatných triedach a pokryté unit testami na PC. Obsah trasy je v dátach, nie v kóde.

---
**Navigation:** [⬆️ Up](./index.md)
