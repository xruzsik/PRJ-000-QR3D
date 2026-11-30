---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.673255+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "fad9c7ee-ca65-4260-99b1-33225d373973"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Change Log"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Zoznam zmien projektu Postavičky na trase podľa dátumu."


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

# 📝 Change Log

Úplná história: `git log` v repozitári (vetva `dev`).

| Dátum | Zmena | Commit |
|-------|-------|--------|
| 26.10.2026 | Repozitár zo šablóny, Docusaurus, GitHub Pages | `6ae8f21` až `673d440` |
| 2.11.2026 | 7Ds inicializované; AR prototyp – kocka na QR kóde (M2) | `d9d5dbf` |
| 9.11.2026 | **Zmena zamerania** na *Postavičky na trase* | `76490fc` |
| 15.11.2026 | Project Summary, KNIFE, pitch, user stories, NFR, Q12 | `d528ec0`, `c6c1e84` |
| 16.11.2026 | Aplikácia v `src/`: 4 zvieratá, príbehy, zbierka, odznak, sprevádzanie hráča (M6) | `4685821` |
| 16.11.2026 | Obsah trasy v `route.json` | `c691613` |
| 16.11.2026 | Úvodná obrazovka a tip po 5 s | `277b3ca` |
| 23.11.2026 | 3D tlačené QR dosky | `9b8c696`, `71a9761` |
| 23.11.2026 | Tipy s príčinou od ARCore; QR kódy vždy 25 × 25 modulov | `ee0bc02` |
| 23.11.2026 | Postavička na zemi pod kódom; redšie čítanie QR cestou | `8b0340c` |
| 23.11.2026 | Návrat vzdialenej postavičky k hráčovi | `f819d9a` |
| 23.11.2026 | Upozornenie pri prehriatí | `3e6da54` |
| 23.11.2026 | Odstránené sieťové oprávnenia (NFR-08) | `fc3223b` |
| 23.11.2026 | Dokumentácia zosúladená s aplikáciou | `3f6a9ed`, `20ebdf5` |

---
**Navigation:** [⬆️ Up](./index.md)
