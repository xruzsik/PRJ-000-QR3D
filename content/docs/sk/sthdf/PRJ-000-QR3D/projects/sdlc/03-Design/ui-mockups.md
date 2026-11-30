---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.641920+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "51c97a88-c850-46a6-a39c-f381e299fbb1"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "UI Mockups"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Obrazovky aplikácie Postavičky na trase a prechody medzi nimi."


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

# 📱 UI Mockups

Texty sú po slovensky (pre deti od 8 rokov).

**Prechody medzi obrazovkami:**

```mermaid
flowchart TB
  start["Úvodná obrazovka"] -- Začať / Pokračovať --> ar["AR obrazovka"]
  ar -- Späť --> start
  ar -- Zbierka n/N --> coll["Zbierka"]
  coll -- Zavrieť --> ar
  ar -- posledná postavička --> badge["Odznak"]
  badge -- Zavrieť --> ar
```

- z úvodnej obrazovky sa tlačidlom *Začať* / *Pokračovať* ide na AR obrazovku,
- z AR obrazovky sa systémovým tlačidlom Späť ide naspäť na úvodnú (kamera sa vypne),
- tlačidlo *Zbierka n/N* na AR obrazovke otvorí zbierku, *Zavrieť* ju zatvorí,
- po nájdení poslednej postavičky sa na AR obrazovke ukáže dialóg s odznakom.

| Obrazovka | Obsah |
|-----------|-------|
| **Úvodná** | názov trasy, dĺžka a čas (ak sú v `route.json`), „ako hrať“, zastávky v poradí (nájdené s menom a ✓, ostatné „???“), počítadlo *Zbierka n/N*, ⚠️ *Bezpečne na trase*, tlačidlo *Začať* / *Pokračovať*. Kamera ešte nebeží. |
| **AR** | obraz kamery s postavičkami; dole stavový riadok (*„Namier kameru na QR kód“*, *„Nájdené: Líška – podrž telefón (2/3)“*), tip pri problémoch, upozornenie pri prehriatí, karta s menom a príbehom, tlačidlá *Zbierka n/N* a *Znova skenovať* |
| **Zbierka** | všetky postavičky trasy, nájdené s príbehom, chýbajúce „??? – ešte si ju nenašiel“, odznak po dokončení, vymazanie zbierky (2 ťuknutia) |
| **Odznak** | dialóg 🏅 *„Odznak získaný!“* po nájdení poslednej postavičky |

Podrobný popis správania obrazoviek: [D5 Implementation](../../7ds/05.D5-Implementation/index.md) (časť *Čo aplikácia robí*). Screenshoty: _(doplniť z telefónu)_

---
**Navigation:** [⬆️ Up](./index.md)
