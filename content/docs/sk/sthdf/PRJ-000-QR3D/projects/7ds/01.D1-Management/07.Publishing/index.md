---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.521389+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "55b5891b-f4d7-4ea6-bd24-f98e8595be01"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Publishing"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Kde a ako projekt QR3D publikuje dokumentáciu, kód a aplikáciu."


# 👥 AUTHORSHIP ------------------------------------------------------

# Hlavný autor – z globálneho configu
author: "Roman Kazicka"

# Zoznam autorov – generuje skript
authors:
  - "Dániel Ruzsik"
  - "Lukáš Šebök"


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
modified: "2026-10-26 09:24"

# Stav dokumentu – default "backlog"
status: "backlog"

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

# Publishing

| Výstup | Kde | Ako sa aktualizuje |
|--------|-----|--------------------|
| Dokumentácia (tento web) | https://xruzsik.github.io/PRJ-000-QR3D/ | automaticky po zlúčení do vetvy `main` (GitHub Actions) |
| Zdrojový kód a dokumentácia | https://github.com/xruzsik/PRJ-000-QR3D | push do `dev`, Pull Request do `main` |
| Android aplikácia (APK) | GitHub Releases v tomto repozitári *(zatiaľ žiadna release – APK sa builduje lokálne podľa `src/README.md`)* | pred testom na trase (M8) a pri každej demo verzii nová release s APK súborom |
| QR kódy testovacej trasy | v repozitári (PDF na tlač, STL na 3D tlač) | pri zmene trasy |
| KNIFE článok | v tomto repozitári, sekcia Knowledge Contribution | `make knifes-new`, potom PR do `main` |
| Odovzdanie vyučujúcemu | odkaz na repozitár podľa pokynov vyučujúceho | jednorazovo pri odovzdaní |

## 📜 Licencia

- kód a skripty: MIT,
- texty a dokumentácia: CC-BY 4.0,
- 3D postavičky: podľa licencie autora (uvádzame pri každom modeli).

---
**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
