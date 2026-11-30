---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.675267+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "941d0416-5367-4050-82d2-4bf66c971793"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Change Request"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Šablóna žiadosti o zmenu a schválené žiadosti projektu Postavičky na trase."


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

# 📨 Change Request

## Šablóna

| Pole | |
|------|---|
| ID | CR-xx |
| Navrhol / dátum | |
| Popis zmeny | |
| Dôvod | |
| Dotknuté časti | kód / `route.json` / tlačené kódy / dokumentácia / testy |
| Rozhodnutie | schválené / zamietnuté / odložené |

## Žiadosti

| ID | Zmena | Dôvod | Rozhodnutie |
|----|-------|-------|-------------|
| CR-01 | Zameranie z *Okno do minulosti* na *Postavičky na trase* | jasnejší používateľ a dôvod hrať; rovnaký technický základ | ✅ tímom (9.11.), čaká na schválenie vyučujúcim |
| CR-02 | Postavičky sprevádzajú hráča namiesto státia pri kóde | silnejší zážitok, kódy na stĺpikoch | ✅ (16.11.), US-16 |
| CR-03 | Obsah trasy z kódu do JSON | zmena obsahu bez programovania (US-11) | ✅ (16.11.) |
| CR-04 | QR kódy 25 × 25 modulov namiesto 21 × 21 | 21 × 21 sa pri naklonení nedali spoľahlivo určiť | ✅ (23.11.), treba znova vytlačiť `animals.pdf` |
| CR-05 | Odstrániť sieťové oprávnenia | NFR-08, ML Kit odosielal anonymné štatistiky | ✅ (23.11.) |
| CR-06 | Testovať len na jednom telefóne | druhý Android v tíme nemá ARCore, iPhone aplikáciu nespustí | ✅ (23.11.), NFR-05 nesplnené |

---
**Navigation:** [⬆️ Up](./index.md)
