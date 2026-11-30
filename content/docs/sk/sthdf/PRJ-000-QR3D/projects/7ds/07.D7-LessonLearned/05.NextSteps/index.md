---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.561605+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "9e45ac9e-f225-4d71-9a04-67abf30dacc9"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Next Steps"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Najbližšie kroky v projekte QR3D."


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
modified: "2026-11-16 09:00"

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

# Next Steps

- [ ] Oznámiť vyučujúcemu zmenu zamerania a dať schváliť nový Project Summary
- [x] Aktualizovať Project Summary podľa nového nápadu *(15.11.)*
- [x] Doplniť Q12 (biznis pohľad) a user stories v SDLC 01-Requirements *(koncept 15.11.)*
- [ ] Pripraviť pitch (5–7 min) – *obsah hotový, chýbajú slajdy a demo*
- [ ] Experiment: postaviť objekt vedľa QR kódu (offset) a otestovať vonku (M5)
- [ ] Prekresliť diagram architektúry v D4 (draw.io)
- [ ] Vybrať trasu a 3–5 zastávok; zistiť, kto povoľuje umiestnenie QR kódov
- [x] Nájsť alebo vytvoriť prvé 3D postavičky *(4 zvieratá Quaternius, CC0)*
- [x] Začať KNIFE článok „Ako postaviť AR objekt vedľa vytlačeného QR kódu“
- [x] Úvodná obrazovka trasy, bezpečnostné upozornenie a tip po 5 s (US-07, US-08, US-09) *(16.11.)*
- [ ] Po výbere trasy doplniť do `route.json` `lengthKm` a `minutes` (US-08) a nastaviť `offset` / veľkosti postavičiek pre stĺpiky na trase
- [x] QR kódy 25 × 25 a dosky na 3D tlač (STL) *(23.11.)*
- [x] QR dosky pre Creality K1C (jednofarebná aj dvojfarebná verzia) *(30.11.)*
- [ ] Vytlačiť na K1C jednu dosku (líška, `3d-k1c/two-colour/`), otestovať ju s aplikáciou (T11) a až potom zvyšné tri
- [ ] Po teste s novými kódmi odstrániť dočasné aliasy `test_cube`, `test_cube_2` z `route.json`
- [ ] Spustiť unit testy a zapísať výsledok do D6; vyplniť manuálne testy T1–T12
- [ ] Zlúčiť vetvu `dev` do `main` (odkazy na `src/` v dokumentácii vedú na `main`)

---
**Navigation:** [⬆️ Up](../index.md) · [🏠 Home](../../index.md)
