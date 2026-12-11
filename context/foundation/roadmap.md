---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
updated: 2026-12-11
prd_version: 1
---

# Roadmap: Dziennik biegów

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.

## At a glance

| ID   | Change ID                 | Outcome (user can …)                                                                                          | Prerequisites | PRD refs                                    | Status |
| ---- | ------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------- | ------------------------------------------- | ------ |
| S-01 | pierwsza-wersja-dziennika | wpisać bieg (data, dystans, czas), zobaczyć go na liście z tempem na kilometr i zobaczyć sumę kilometrów tygodnia | —             | US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005 | ready  |

## Foundations

Brak. Szkielet (strona z prototypu w `public/index.html`, testy Playwright w dwóch rozdzielczościach, polecenie `npm run verify`) jest już gotowy, a PRD nie wymaga niczego, co musiałoby powstać przed pierwszym kawałkiem: bez kont, bazy, serwera i usług zewnętrznych.

## Slices

### S-01: Pierwsza wersja Dziennika biegów

- **Outcome:** user can wpisać datę, dystans i czas biegu, zobaczyć go na liście z tempem na kilometr (5,2 km w 28:36 to 5:30 min/km) i zobaczyć nad formularzem sumę kilometrów bieżącego tygodnia od poniedziałku do niedzieli (5,2 + 8 + 10,3 to 23,5 km), przy czym biegi zostają w przeglądarce jej telefonu po odświeżeniu i ponownym otwarciu strony.
- **Change ID:** pierwsza-wersja-dziennika
- **PRD refs:** US-01, US-02, FR-001, FR-002, FR-003, FR-004, FR-005
- **Potrzebuje:** nic
- **Prerequisites:** —
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:** —
- **Zakres:**
  - Faza US-01 (FR-001, FR-002, FR-004, FR-005): prawdziwy zapis biegu w przeglądarce telefonu, lista od najnowszego z dystansem, datą, czasem i tempem, komunikat zamiast zapisu przy pustej albo nieprawidłowej dacie, dystansie i czasie (min:sek albo godz:min:sek), start od pustej listy bez zmyślonych biegów i bez banera prototypu; ekran jak w zaakceptowanym prototypie `context/foundation/prototyp/prototyp.html?state=ekran` (prototyp ma jeden ekran bez osobnych stanów, parametr jest tylko odnośnikiem do tego ekranu).
  - Faza US-02 (FR-003): suma kilometrów bieżącego tygodnia (poniedziałek–niedziela) liczona od prawdziwej dzisiejszej daty, nie od stałej daty prototypu, bez błędów zaokrągleń.
  - Sprawdzenie obu kroków scenariusza z PRD: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 (`npm test`): krok 1 (bieg 5,2 km w 28:36 daje tempo 5:30 min/km, także po odświeżeniu strony) i krok 2 (trzy biegi z jednego tygodnia dają sumę 23,5 km); w obu rozdzielczościach bez przewijania w poziomie, a formularz, lista i suma widoczne i klikalne.
- **Risk:** Jedyny kawałek pierwszej wersji, więc kończy go koniec PRD; ryzyko to poprawność sumy tygodnia (granice poniedziałek–niedziela, zaokrąglenia dziesiętne), którą pilnuje test kroku 2.
- **Status:** ready

## Done

(Empty on first generation; `/archive` appends entries. Format:)

- **<Slice ID>: <Outcome>** — Archived <YYYY-MM-DD> → `context/archive/<YYYY-MM-DD-change-id>/`. Lesson: <pointer to lessons.md, or `—`>.
