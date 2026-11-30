---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.655487+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "6b5aff3d-b2b6-4fa7-945f-014d57bc605c"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Test Cases"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Testovacie scenáre pre aplikáciu Postavičky na trase."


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

# ✅ Test Cases

Manuálne testy na telefóne a v teréne sú vedené v [D6](../../7ds/06.D6-Verification-Testing/index.md) ako **T1–T12** (čitateľnosť QR, offline, čas zobrazenia, stabilita, zariadenia, zbierka, cudzí kód, svetlo, úvodná obrazovka, nápoveda, 3D tlačená doska, prehriatie). Výsledky: [Test Results](./test-results.md).

## Automatické testy (unit)

| Trieda | Počet | Čo overuje |
|--------|-------|------------|
| `QrPoseSolverTest` | 2 | poloha kódu zo 4 rohov, aj so šumom |
| `QrOrientationTest` | 7 | ktorý roh je ktorý, pre 21–41 modulov a všetky natočenia |
| `FramesAndFilterTest` | 9 | prevody súradníc, filter zhodných meraní |
| `OnGroundTest` | 2 | postavička na zemi pod kódom na stĺpiku |
| `PoseSmootherTest` | 3 | plynulý pohyb |
| `CompanionTest` | 8 | sprevádzanie: krok, cval, túlanie, návrat po skoku súradníc |
| `ScanPacerTest` | 3 | ako často čítať QR (pri kóde, cestou, pri prehriatí) |
| `CatalogTest` | 11 | skutočný `route.json`: modely a animácie existujú, chyby hlásia miesto |
| `JsonTest` | 3 | čítačka JSON |
| `SearchHintTest` | 4 | kedy a aký tip |
| `TrailProgressTest` | 5 | zbierka a odznak |

## Regresné scenáre z vývoja

| ID | Scenár | Očakávanie | Prečo vznikol |
|----|--------|------------|---------------|
| R1 | Naskenovať kód naklonený o 45° | postavička sa objaví, žiadne „rejected ... reprojection“ v logu | kódy 21 × 21 modulov sa pri naklonení zamietali |
| R2 | Kód otočený o 90° na stole | postavička stojí rovnako ako pri neotočenom | ML Kit číslujú rohy podľa obrazu, nie kódu |
| R3 | Zakryť objektív na 3 s | tip „je tu príliš tma...“ | US-07 |
| R4 | Chybný `route.json` (preklep v poli) | unit test aj aplikácia ohlásia postavičku a pole | US-11 |

---
**Navigation:** [⬆️ Up](./index.md)
