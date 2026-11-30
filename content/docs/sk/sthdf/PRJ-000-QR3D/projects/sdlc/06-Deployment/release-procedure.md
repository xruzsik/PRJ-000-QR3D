---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.662522+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "ce67bbe4-c3f7-4138-98c5-0d41df34c080"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Release Procedure"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Postup vydania novej verzie aplikácie a prípravy trasy."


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
modified: "2026-11-30 15:29"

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

# 📦 Release Procedure

## Aplikácia

1. Na vetve `dev` prejdú unit testy: `cd src && ./gradlew :app:testDebugUnitTest`.
2. Prejsť [QA Checklist](../05-Testing/qa-checklist.md).
3. Zvýšiť `versionCode` a `versionName` v `src/app/build.gradle.kts`.
4. Zostaviť a nainštalovať: `./gradlew :app:assembleDebug`, potom `adb install -r app/build/outputs/apk/debug/app-debug.apk`.
5. Commit, push na `dev`; po kontrole zlúčiť do `main` (z `main` sa publikuje aj táto dokumentácia na GitHub Pages).
6. Zapísať zmenu do [Change Log](../09-ChangeManagement/change-log.md).

Testerom sa APK dáva priamo (USB alebo súbor). Vydanie do Google Play nie je v rozsahu MVP – vyžadovalo by podpisový kľúč, účet vývojára a release build.

## Trasa

1. Doplniť v `route.json` postavičky, poradie `stops`, `lengthKm`, `minutes`; `standOnGround: true` pre kódy na stĺpikoch.
2. Vygenerovať kódy: `./gradlew :qrsheet:run --args="content/markers/<trasa>.pdf 100 smvit-ar:fox smvit-ar:wolf ..."`.
3. Pre 3D tlač: `python3 content/tools/qr_pdf_to_stl.py content/markers/<trasa>.pdf content/markers/3d`.
4. Vytlačiť v 100 % mierke (pravítko na hárku musí mať 10 cm), zalaminovať alebo vytlačiť matne v PETG.
5. Pripevniť rovno na stĺpiky na značenom chodníku, v poradí `stops`.

Podrobnosti: [`src/README.md`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src/README.md).

---
**Navigation:** [⬆️ Up](./index.md)
