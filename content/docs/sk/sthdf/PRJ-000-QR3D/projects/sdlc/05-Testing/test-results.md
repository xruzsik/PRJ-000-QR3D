---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.656488+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "cb3a164c-461c-4ee5-9305-5bb6f010a7eb"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Test Results"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Výsledky testov aplikácie Postavičky na trase (unit testy a testy na telefóne)."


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

# 📊 Test Results

## Unit testy

**57 / 57 prechádza** (vetva `dev`, `fc3223b`, 23.11.2026), `./gradlew :app:testDebugUnitTest`.

## Testy na telefóne (Samsung Galaxy A53, pri stole)

| Test | Dátum | Výsledok |
|------|-------|----------|
| T2 Offline | 11/2026 | ✅ hra prešla v režime lietadlo; od 23.11. nemá aplikácia sieťové oprávnenia vôbec |
| T3 Čas zobrazenia | 23.11. | ✅ prvá postavička 2,4–3,3 s od začiatku sledovania ARCore; ďalšie do 1–4 s (QR z papiera aj obrazovky). Čas od namierenia rukou sa nemeral |
| T6 Zbierka | 16.11. | ✅ po zatvorení a znovuotvorení ukazuje úvodná obrazovka nájdené postavičky s ✓ |
| T9 Úvodná obrazovka | 16.11. | ✅ zastávky, ✓ a „???“, *Pokračovať*, kamera až po ťuknutí, Späť vráti na úvod |
| T10 Nápoveda | 16.–23.11. | 🔄 tip „priblíž sa ku kódu...“ po 5 s bez kódu, zmizne po nájdení; tip pri zakrytom objektíve neoverený |
| T12 Prehriatie | 23.11. | 🔄 upozornenie „Telefón je horúci...“ sa zobrazilo; pokles batérie za 30 min sa nemeral |
| QR 25 × 25 vs. 21 × 21 | 23.11. | ✅ s 21 × 21 sa vlk a jeleň zamietali (chyba rohov 4–15 px), s 25 × 25 sa všetky 4 zvieratá chytili bez zamietnutia |

Podrobnosti a ďalšie testy: [D6](../../7ds/06.D6-Verification-Testing/index.md). Zatiaľ neotestované: T1, T4, T5, T7, T8, T11 a test na trase (M8).

---
**Navigation:** [⬆️ Up](./index.md)
