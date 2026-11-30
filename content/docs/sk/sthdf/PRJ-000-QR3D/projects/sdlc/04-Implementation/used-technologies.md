---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.649972+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "2c4d888a-333a-474a-add7-01591888f618"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Used Technologies"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Technológie a knižnice použité v aplikácii Postavičky na trase a dôvody ich výberu."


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

# 🛠️ Used Technologies

| Technológia | Verzia | Na čo | Prečo |
|-------------|--------|-------|-------|
| Kotlin | 2.4 | jazyk aplikácie | natívny Android, priamy prístup k ARCore |
| Jetpack Compose (Material 3) | BOM 2026.09 | obrazovky a texty | deklaratívne UI, menej kódu |
| Google ARCore | 1.57 | sledovanie polohy telefónu v priestore | štandard pre AR na Androide |
| ML Kit Barcode Scanning | 17.3 (model v aplikácii) | čítanie QR kódu a jeho rohov | funguje offline, rýchly na mobile |
| SceneView (Filament) | 4.62 | vykreslenie animovaných 3D modelov | AR scéna v Compose, GLB s animáciami |
| GLB modely Quaternius | CC0 | zvieratá s animáciami Idle / Walk / Gallop | voľná licencia, hotové animácie |
| Android Gradle Plugin / Gradle | 9.4 / 9.8 | build | |
| JUnit 4 | 4.13 | unit testy | |
| ZXing core | 3.5 | nástroj na PC, ktorý generuje QR kódy do PDF | |
| Python | 3 | prevod modelov (glTF na GLB), QR dosky na 3D tlač (PDF na STL) | bez ďalších knižníc |

**Zámerne nepoužité:** hľadanie rovín a hĺbka v ARCore (na Galaxy A53 prerušovali sledovanie), knižnica na JSON (vlastná malá čítačka, aby šli testy na PC), server a účty (offline, súkromie).

Cieľové zariadenia: Android 9+ (minSdk 28) s podporou ARCore.

---
**Navigation:** [⬆️ Up](./index.md)
