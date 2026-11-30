---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.653478+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "87392b7f-3227-44af-92ce-ec87cea26201"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "QA Checklist"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Kontrolný zoznam pred vydaním a pred testom na trase."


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

# ☑️ QA Checklist

## Pred každým vydaním (build pre testerov)

- [ ] `./gradlew :app:testDebugUnitTest` – všetky testy prechádzajú
- [ ] aplikácia sa spustí bez pádu, úvodná obrazovka ukazuje správny názov a zastávky
- [ ] všetky postavičky trasy sa dajú naskenovať (z papiera aj 3D dosky)
- [ ] zbierka ostane po reštarte; odznak po poslednej postavičke
- [ ] v režime lietadlo všetko funguje
- [ ] zlúčený manifest nemá `INTERNET` ani `ACCESS_NETWORK_STATE`
- [ ] príbehy skontrolované (pravopis, zrozumiteľné pre 8-ročného)

## Pred testom na trase

- [ ] v `route.json`: `lengthKm`, `minutes`, `standOnGround: true`, odstránené dočasné `aliases`
- [ ] QR kódy 10 cm, 25 × 25 modulov, zalaminované alebo 3D tlačené, rovné
- [ ] kódy na stĺpikoch v rovnakom poradí ako `stops`
- [ ] telefón nabitý, nie horúci (`adb shell dumpsys thermalservice` ukáže stav 0 alebo 1)
- [ ] zastávky len na značenom chodníku (NFR-09)
- [ ] dotazník pre testerov pripravený

---
**Navigation:** [⬆️ Up](./index.md)
