---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.631800+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "b57a8207-a7bc-480b-b0da-584b5347c792"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Feasibility Study"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Technická, časová a nákladová uskutočniteľnosť hry Postavičky na trase a porovnanie zvažovaných riešení."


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

# 📊 Feasibility Study

## Technická uskutočniteľnosť

| Otázka | Zvažované možnosti | Rozhodnutie a prečo |
|--------|--------------------|---------------------|
| Platforma | Unity, Flutter, natívny Kotlin, web (WebXR) | **Natívny Kotlin + ARCore**: priamy prístup k obrazu kamery a polohe telefónu, bez veľkého enginu; WebXR na Androide nevie čítať obraz kamery pre QR |
| Nájdenie QR kódu | ML Kit, ZXing, ARCore Augmented Images | **ML Kit** (offline model v aplikácii) na prečítanie kódu + **vlastný výpočet polohy** zo 4 rohov a tlačenej veľkosti. Augmented Images vyžaduje vopred zaregistrované obrázky a QR kódy sa navzájom príliš podobajú |
| Umiestnenie v priestore | hit test na roviny, kotvy ARCore, sledovanie kódu | **Sledovanie kódu, kým je v zábere** a kotva ARCore, keď nie je. Hľadanie rovín na Galaxy A53 opakovane prerušovalo sledovanie a roviny boli nepresné o niekoľko cm |
| 3D obsah | vlastné modely z Blenderu, hotové CC0 modely | **Hotové animované zvieratá Quaternius (CC0)** – na MVP rýchlejšie; vlastné modely sa dajú doplniť cez `route.json` |
| Offline | stiahnutie obsahu zo servera, obsah v aplikácii | **Obsah v aplikácii** (modely ~2 MB/postavička); netreba server ani signál |

Overené prototypom: kocka na QR kóde (M2, 2.11.2026), potom zvieratá (M6, 16.11.2026). Podrobný postup a merania: [KNIFE článok](../../../students/knowledge-contribution/index.md).

## Časová uskutočniteľnosť

5 týždňov (24.10.–28.11.2026), aplikácia je popri dokumentácii predmetu. MVP stihnuté; test v teréne presahuje do decembra. Plán: [Plans & Milestones](../../7ds/01.D1-Management/02.Plans-Milestones/index.md).

## Nákladová uskutočniteľnosť

| Položka | Náklad |
|---------|--------|
| Vývojové nástroje (Android Studio, SDK, Gradle) | 0 € |
| Knižnice (ARCore, ML Kit, SceneView) a modely (CC0) | 0 € |
| Tlač QR kódov (papier, laminovanie) alebo 3D tlač v laboratóriu | jednotky € na trasu |
| Server, účty, licencie | žiadne – aplikácia je offline |

## Riziká

Hlavné riziká (prehriatie telefónu, nepresnosť ARCore, len jeden testovací telefón, počasie pri teste) sú v [registri rizík](../../7ds/01.D1-Management/04.Decisions/04.Risks/index.md).

## Záver

Uskutočniteľné na jednom telefóne s ARCore, bez nákladov na prevádzku. Najväčšia neistota je správanie vonku (slnko, vzdialenosť, nerovný terén) – to overí test M5/M8.

---
**Navigation:** [⬆️ Up](./index.md)
