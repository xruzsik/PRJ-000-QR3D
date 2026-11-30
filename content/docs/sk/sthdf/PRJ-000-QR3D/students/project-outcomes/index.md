---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-10-26T08:24:38.689817+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript

# Unikátne UUID – generuje skript
guid: "9a65b485-a843-4a52-b40a-391aee47a252"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "sthdf"

# Názov zápisu – dopĺňa používateľ
title: "Project Outcomes"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Čo tím reálne dodal v projekte Postavičky na trase – stav, výstupy podľa SDLC a porovnanie s plánom."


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

# 📦 Project Outcomes

*Stav k 30.11.2026 (vetva `dev`, commit `fc3223b` + dokumentácia). Doplniť po teste na trase (M8).*

## 🔖 Stav projektu

**Funguje (otestované na Samsung Galaxy A53, pri stole a z obrazovky notebooku):**
- celá hracia slučka: úvodná obrazovka trasy, skenovanie QR, animovaná postavička s príbehom, zbierka a odznak po nájdení všetkých štyroch zvierat,
- postavička stojí na zemi pod kódom na stĺpiku a keď hráč odíde, sprevádza ho (krok, cval, túlanie),
- zbierka ostane v telefóne aj po reštarte; aplikácia funguje v režime lietadlo a nemá prístup na internet,
- tipy, keď sa kód nedarí nájsť alebo ARCore nesleduje priestor (tma, rýchly pohyb, málo detailov), upozornenie pri prehriatí telefónu,
- obsah trasy (postavičky, príbehy, veľkosti, zastávky) v súbore `route.json` – mení sa bez zmeny kódu,
- QR kódy na tlač (PDF, 10 cm) aj ako 3D tlačené dosky (STL).

**Zatiaľ nie / neoverené:**
- test vonku (čitateľnosť z diaľky, slnko, posun postavičky pri obchádzaní) a test na trase s používateľmi (M8),
- druhý telefón (NFR-05) – v tíme nie je ďalší Android s podporou ARCore,
- skutočná trasa: dĺžka a čas v `route.json`, veľkosť zvierat v teréne,
- zvieratá sú hotové modely (Quaternius, CC0), nie vlastné z Blenderu; povesťové postavy chýbajú.

## 🧩 Výstupy podľa SDLC / V-modelu

| Fáza | Výstup | Kde |
|------|--------|-----|
| 1. Business požiadavky | problém, cieľ, kritériá úspechu, zainteresované strany | [Project Summary](../project-summary/index.md) · [D1 Measures](../../projects/7ds/01.D1-Management/04.Decisions/05.Measures/index.md) · [D2 Motivation](../../projects/7ds/02.D2-Motivation/index.md) |
| 2. Top Level Architecture | telefón (ARCore + ML Kit + SceneView), obsah trasy v aplikácii, tlačené kódy v teréne; žiadny server | [D4 Design](../../projects/7ds/04.D4-Design/index.md) · [Architektúra](../../projects/sdlc/03-Design/architecture-diagram.md) |
| 3. Solution Architecture | moduly `qr/`, `companion/`, obsah `route.json`, UI v Compose | [Štruktúra kódu](../../projects/sdlc/04-Implementation/code-structure.md) |
| 4. Analysis | user stories (MoSCoW), NFR, uskutočniteľnosť | [User stories](../../projects/sdlc/01-Requirements/user-stories.md) · [NFR](../../projects/sdlc/01-Requirements/non-functional.md) · [Feasibility](../../projects/sdlc/02-Analysis/feasibility-study.md) |
| 5. Design | dátový model trasy, obrazovky, umiestnenie postavičky voči kódu | [Dátový model](../../projects/sdlc/03-Design/data-model.md) · [Obrazovky](../../projects/sdlc/03-Design/ui-mockups.md) |
| 6. Implementation | Android aplikácia v Kotline, nástroj na tlač kódov, 3D dosky | [D5 Implementation](../../projects/7ds/05.D5-Implementation/index.md) · [kód `src/`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src) |
| 7. Verification & Testing | 57 unit testov, testy na telefóne, plán testov v teréne | [D6](../../projects/7ds/06.D6-Verification-Testing/index.md) · [Výsledky testov](../../projects/sdlc/05-Testing/test-results.md) |
| 8. Operation | build a inštalácia, údržba obsahu trasy, tlač kódov | [Release](../../projects/sdlc/06-Deployment/release-procedure.md) · [Návod na použitie](../../projects/sdlc/08-Documentation/user-guide.md) |

## 🏆 Finálny produkt

- **Aplikácia:** *Postavičky na trase* pre Android s ARCore (balík `com.smvit.ar`, verzia 0.1), 4 postavičky – Líška, Vlk, Srna, Jeleň.
- **Kód a návod na build:** [`src/`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src) · [`src/README.md`](https://github.com/xruzsik/PRJ-000-QR3D/tree/dev/src/README.md)
- **QR kódy:** `src/content/markers/animals.pdf` (papier) a `src/content/markers/3d/` (3D tlač)
- **KNIFE článok:** [Knowledge Contribution](../knowledge-contribution/index.md) – ako nájsť polohu QR kódu v priestore a postaviť pri ňom 3D objekt
- **Screenshoty / video z trasy:** _(doplniť po teste na trase)_

## 🧭 Porovnanie s Project Summary

| Plán | Skutočnosť |
|------|------------|
| Funkčné MVP s 3–5 postavičkami | ✅ 4 postavičky, celá hracia slučka |
| Postavička vedľa kódu, aj pri kóde na stĺpiku | ✅ stojí na zemi pod kódom; navyše sprevádza hráča (US-16, nebolo v pôvodnom pláne) |
| Obsah trasy mimo kódu (JSON) | ✅ `route.json` s kontrolou chýb |
| Offline | ✅ režim lietadlo otestovaný; sieťové oprávnenia odstránené |
| QR 10 cm čitateľný z 1 m, do 3 s, posun ≤ 10 cm | 🔄 pri stole do 3 s od začiatku sledovania; z diaľky a vonku neoverené |
| 2 rôzne telefóny | ❌ len Galaxy A53 (iný Android tímu nemá ARCore, iPhone aplikáciu nespustí) |
| Vlastné postavičky z Blenderu | 🔄 použité hotové CC0 modely zvierat |
| Testovacia trasa s 3–5 používateľmi | ⏳ čaká |
| Rozšírenia (GPS, web pre kód bez aplikácie) | ❌ mimo rozsahu |

**Nečakané zistenia** (podrobne v [KNIFE článku](../knowledge-contribution/index.md)): najmenšia veľkosť QR (21 × 21 modulov) nemá zarovnávací štvorec, takže pri naklonení je štvrtý roh nepresný a polohu nejde spoľahlivo určiť – preto všetky kódy majú 25 × 25 modulov. ARCore na telefóne strednej triedy občas posunie celý svet aj o 2,5 m; aplikácia to zaznamená a postavičku vráti k hráčovi.

## Navigácia
- [↩️ Späť](../index.md)
