---
starter_id: prototyp
project_name: dziennik-biegow
hints:
  language_family: js
  team_size: solo
  deployment_target: cloudflare-pages
  ci_provider: github-actions
  ci_default_flow: auto-deploy-on-merge
  bootstrapper_confidence: best-effort
  path_taken: standard
  quality_override: false
  self_check_answers: null
  has_auth: false
  has_payments: false
  has_realtime: false
  has_ai: false
  has_background_jobs: false
---

## Why this stack

Dziennik biegów to jeden ekran dla jednej biegaczki: trzy pola, lista z tempem i suma tygodnia, a biegi zostają w przeglądarce jej telefonu (bez kont, bez bazy, bez serwera). Do tego wystarcza zwykła strona HTML, CSS i JavaScript, czyli technologia zaakceptowanego prototypu (wersja z sumą sha256 b45daba4…cdcff8), więc zostajemy przy niej: framework, krok budowania albo serwer wniosłyby części, których PRD nie potrzebuje. Biblioteki wyglądu nie ma: sam CSS prototypu (ciemne tło #121212, duże liczby, akcent #fc4c02, układ na wąski ekran) buduje cały wygląd i motyw, a tydzień od poniedziałku do niedzieli liczy kilkanaście linii JavaScriptu. Tryb lokalny jest pełny: strona uruchamia się i przechodzi testy bez żadnych kont. Usług zewnętrznych aplikacja nie potrzebuje.

## Testy w przeglądarce

Narzędzie: Playwright w wersji 1.65.0 (pakiet projektu `@playwright/test` w dokładnie tej wersji), klient w JavaScripcie, bo to język projektu. Uruchamiany wprost, bez `docker run`, w kontenerze projektu z obrazu `factory-projekt:v1.65.0-1` (zbudowanego z `mcr.microsoft.com/playwright:v1.65.0-noble@sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d`, z Chromium tej wersji i Node.js), na komputerze, na którym Factory buduje, bez roota. Testy sprawdzają kroki scenariusza pierwszej wersji w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. W obu układ ma być bez przewijania w poziomie, a elementy kroku widoczne i klikalne. Scenariusz ma 2 kroki, więc to aplikacja mała: oba kroki idą w obu rozdzielczościach. Strona nie nasłuchuje na porcie, testy otwierają ją jako plik albo przez tymczasowy serwer plików.

## Usługi zewnętrzne

Brak.
