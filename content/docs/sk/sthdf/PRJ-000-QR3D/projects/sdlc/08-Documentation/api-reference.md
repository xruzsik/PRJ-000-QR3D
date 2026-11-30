---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.668190+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "08fbf889-bb63-4120-8de5-1099b59e589c"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "API Reference"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Rozhrania aplikácie: obsah QR kódu, súbor trasy a hlavné triedy."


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

# 📘 API Reference

Aplikácia nemá sieťové API ani server. Jej „rozhrania“ sú tri:

## 1. QR kód

`smvit-ar:<id>` – napr. `smvit-ar:fox`. Iný obsah aplikácia ohlási ako *„Neznámy kód: ...“*. Tlačená veľkosť musí zodpovedať `qrSizeMeters` v `route.json`.

## 2. Súbor trasy

`app/src/main/assets/route.json` – formát v [Data Model](../03-Design/data-model.md) a [`src/README.md`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src/README.md).

## 3. Hlavné triedy (pre vývojára)

| Trieda | Verejné rozhranie |
|--------|-------------------|
| `Catalog` | `Catalog.load(assets)`, `fromJson(text)`, `forPayload(payload)`, `byId(id)`, `trail`, `standOnGround` |
| `QrScanner` | `onFrame(frame)` raz za snímku; výsledok `QrSighting(payload, worldFromAnchor, reprojectionErrorPx, timestampNanos)`; `intervalNanos` sa dá meniť |
| `QrPoseSolver` | `solve(corners, intrinsics, qrSizeMeters)` vráti poloha kódu voči kamere a chyba v px |
| `QrPoseFilter` | `add(...)` vráti `Rejected` / `Collecting(count)` / `Stable(pose)` |
| `Frames` | `upright(anchor)`, `onGround(upright, groundY)` |
| `Companion` | `step(dt, player, playerForward, groundY)`, `pose`, `gait` |
| `SearchHint` | `update(now, searching, readyToScan, failure)` vráti tip alebo `null` |
| `ScanPacer` | `intervalNanos(now, followingACode, hot)` |
| `TrailProgress` | `find(id)` vráti nový stav, či je nová, či získal odznak |

Unit testy v `app/src/test/` ukazujú použitie každej z nich.

---
**Navigation:** [⬆️ Up](./index.md)
