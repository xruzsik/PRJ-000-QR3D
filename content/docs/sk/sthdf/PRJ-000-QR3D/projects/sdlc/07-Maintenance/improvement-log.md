---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.664668+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "07822b55-542b-47d7-a94f-c960e4d70bee"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Improvement Log"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Zlepšenia aplikácie zistené pri testovaní a nápady na ďalšie."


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

# 📈 Improvement Log

## Urobené (zistené pri testovaní)

| Dátum | Problém z testu | Zlepšenie |
|-------|-----------------|-----------|
| prototyp | kocka sa posúvala a skákala (roviny ARCore, drift) | sledovanie QR kódu, kým je v zábere; kotva mimo záberu |
| prototyp | ARCore na A53 sa neustálil (senzory 6× za sekundu) | oprávnenie na rýchle snímanie senzorov |
| prototyp | model otočený o 90° voči kódu | určenie rohov podľa rohových štvorcov QR |
| 16.11. | postavičky zostávali naklonené s papierom | „zvislý“ rámec – postavička stojí rovno |
| 16.11. | obsah trasy v kóde | `route.json` s kontrolou chýb |
| 23.11. | prvé zachytenie niekedy trvalo dlho | tipy s príčinou od ARCore (tma, rýchly pohyb, málo detailov) |
| 23.11. | vlk a jeleň sa nedali naskenovať | QR kódy vždy 25 × 25 modulov |
| 23.11. | telefón sa prehrieval | čítanie QR 2× za sekundu cestou, upozornenie a polovičné tempo pri prehriatí |
| 23.11. | postavička po skoku súradníc ďaleko | objaví sa pri hráčovi |

## Nápady (backlog)

- skutočná veľkosť zvierat vonku (dnes 0,8–1,4 m pri sprevádzaní),
- čísla zastávok a návod „ako hrať“ na tlačených kódoch (US-12; treba font so slovenskými znakmi),
- webová stránka pre kód naskenovaný bez aplikácie (US-13),
- overenie polohy cez GPS (US-14),
- vlastné postavičky z Blenderu a postavy z povestí,
- vydanie cez Google Play.

---
**Navigation:** [⬆️ Up](./index.md)
