---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.676266+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "fd2be7e6-fbf4-498f-8377-e97318ca308b"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Impact Analysis"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Dopad hlavných zmien projektu Postavičky na trase na kód, obsah, tlač a dokumentáciu."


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

# 🔎 Impact Analysis

| Zmena | Kód | Obsah / tlač | Dokumentácia | Testy | Riziko |
|-------|-----|--------------|--------------|-------|--------|
| CR-01 Nové zameranie | základ (QR kód, poloha, 3D model) bez zmeny; pribudla zbierka, odznak, príbehy | nové modely zvierat, nové kódy | 7Ds, Project Summary, pitch prepísané | nové testy zbierky | čaká na schválenie vyučujúcim |
| CR-02 Sprevádzanie | nový modul `companion/`, odhad podlahy | `roamSizeMeters`, animácie chôdze v GLB | D4, D5, US-16 | `CompanionTest` | skoky súradníc ARCore, riešené návratom k hráčovi |
| CR-03 `route.json` | `Catalog.kt`, `Json.kt` | obsah presunutý do JSON | README, D5, US-11, NFR-11 | `CatalogTest`, `JsonTest` | chyba v súbore zastaví aplikáciu, preto jasná správa a test |
| CR-04 QR 25 × 25 | nástroj `qrsheet` | **nová tlač** `animals.pdf` a STL dosiek | README, D6 | regresný scenár R1 | staré výtlačky nefungujú pod uhlom |
| CR-05 Bez siete | manifest | - | D5, NFR-08 | QA checklist | žiadne (aplikácia bola offline už predtým) |
| CR-06 Jeden telefón | - | - | D6 T5, NFR-05, riziká | - | správanie na iných telefónoch neoverené |

---
**Navigation:** [⬆️ Up](./index.md)
