---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.637908+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "9c6c88d7-cf54-4c0d-a478-9927c8cd24a5"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Data Model"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Dátový model: obsah QR kódu, súbor trasy route.json a uložená zbierka."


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

# 🗃️ Data Model

## Obsah QR kódu

Kód nesie len identifikátor: `smvit-ar:<id>`, napr. `smvit-ar:fox`. Všetko ostatné je v aplikácii, takže zmena modelu, príbehu alebo umiestnenia nevyžaduje novú tlač. Kódy sú vždy aspoň 25 × 25 modulov, s opravou chýb Q.

## Súbor trasy `route.json`

`src/app/src/main/assets/route.json` ([zobraziť](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src/app/src/main/assets/route.json))

| Pole | Význam |
|------|--------|
| `name`, `lengthKm`, `minutes` | názov trasy, dĺžka a čas pre úvodnú obrazovku (dĺžka a čas voliteľné) |
| `standOnGround` | `true`: postavičky stoja na zemi pod kódom (kódy na stĺpikoch) |
| `stops` | id postavičiek na zbieranie, v poradí chôdze; všetky = odznak |
| `aliases` | ďalšie vytlačené kódy, ktoré ukážu existujúcu postavičku (dočasne testovacie kódy) |
| `characters` | zoznam postavičiek, každá s poľami nižšie |
| `id`, `name` | id v kóde (a–z, 0–9, _), meno na obrazovke |
| `model` | GLB model v `assets/models/` |
| `qrSizeMeters` | tlačená veľkosť kódu (0,10) – z nej sa počíta vzdialenosť |
| `modelSizeMeters`, `roamSizeMeters` | veľkosť pri kóde a pri sprevádzaní |
| `offset` | posun voči kódu (x vpravo, y hore, z k hráčovi, otočenie) |
| `animations` | názvy animácií v GLB: `idle`, `walk`, `run` |
| `story` | príbeh – text alebo zoznam viet |

Chyba v súbore zastaví aplikáciu pri štarte so správou, ktorá menuje postavičku a pole; to isté hlásia unit testy. Úplný popis: [`src/README.md`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src/README.md).

## Zbierka v telefóne

Android `SharedPreferences` „collection“, kľúč `found` = množina id nájdených postavičiek. Žiadne osobné údaje, nič sa neodosiela (NFR-08). Postavičky odstránené z trasy sa do počtu nezarátajú.

---
**Navigation:** [⬆️ Up](./index.md)
