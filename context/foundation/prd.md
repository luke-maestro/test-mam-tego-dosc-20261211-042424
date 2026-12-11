---
project: Dziennik biegów
version: 1
status: draft
created: 2026-12-11
context_type: greenfield
product_type: web-app
target_scale: { users: small, qps: "jeden użytkownik, kilka wpisów w tygodniu", data_volume: "ok. 200 biegów rocznie" }
---

## Vision & Problem Statement

Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”. Notatka ma tylko dystans i czas, więc tempa nie zna, a sumę tygodnia liczy ręcznie. Aplikacja liczy tempo na kilometr i sumę kilometrów tygodnia za nią, więc suma nie może się pomylić.

Strava jej nie wystarczyła („chce zegarka i konta, a ja chcę tylko wpisać trzy liczby”), a arkusz w telefonie jest „za mały”, a formuła „rozjeżdża się przy wpisywaniu”.

## User & Persona

Jedna biegaczka, która biega cztery razy w tygodniu, sama, i wpisuje bieg na swoim telefonie zaraz po biegu. Jej biegi są tylko jej; nikt inny ich nie ogląda.

Biegi zostają w przeglądarce jednego telefonu (bez kont nie ma gdzie ich trzymać poza nim): na innym telefonie albo komputerze ich nie będzie, a po wyczyszczeniu danych przeglądarki znikną. Aplikacja zaczyna od pustej listy; stare biegi w notatkach telefonu zostają, jak są.

## Success Criteria

### Primary

- Po wpisaniu daty, dystansu i czasu biegaczka widzi na liście tempo na kilometr (5,2 km w 28:36 daje 5:30 min/km).
- Biegaczka widzi sumę kilometrów tygodnia bez liczenia ręcznego (biegi 5,2 km, 8 km i 10,3 km z jednego tygodnia dają 23,5 km).

### Secondary

- Bieg wpisuje się trzema liczbami (data, dystans, czas), bez zegarka i bez konta.

### Guardrails

- Bez kont i bez logowania.
- Biegi są tylko biegaczki; nikt inny ich nie ogląda.
- Suma tygodnia nigdy się nie myli.

### Scenariusz pierwszej wersji

Factory sprawdza sama każdy krok przed scaleniem kawałka; odpowiedź na każdy krok to tak albo nie. Aplikacja ma ekran oglądany w przeglądarce, więc każdy krok jest sprawdzany w Chromium w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. W obu układ ma być bez przewijania w poziomie, a elementy kroku widoczne i klikalne. Ekran wygląda jak w zaakceptowanym prototypie (`context/foundation/prototyp/prototyp.html`, sha256 `b45daba4a541b6ff8c461a76d3cb84ae54428e11f8c4f357d012a7093fcdcff8`): ciemne tło i duże liczby, układ na wąski ekran telefonu.

1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km. Czy bieg jest na liście z tempem 5:30 min/km, także po odświeżeniu strony?
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844, od pustej listy, wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km; w obu rozdzielczościach nie ma przewijania w poziomie, a pola daty, dystansu i czasu, przycisk zapisu i bieg na liście są widoczne i klikalne.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia. Czy suma tygodnia to 23,5 km?
   - Sprawdzenie: test w przeglądarce w Chromium w rozdzielczościach 1280×800 i 390×844 wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km; w obu rozdzielczościach nie ma przewijania w poziomie, a formularz i suma tygodnia są widoczne i klikalne.

## User Stories

### US-01: Biegaczka zapisuje bieg i widzi tempo

- **Given** biegaczka, która właśnie skończyła bieg i ma otwartą aplikację na telefonie
- **When** wpisuje datę, dystans 5,2 km i czas 28:36 i zapisuje bieg
- **Then** widzi bieg na liście z tempem 5:30 min/km

#### Acceptance Criteria

- Lista pokazuje dystans, datę, czas i tempo na kilometr; najnowsze biegi są na górze.
- Gdy brakuje daty, dystans nie jest większy od zera albo czasu nie da się odczytać, bieg się nie zapisuje, a biegaczka widzi komunikat, co poprawić.

### US-02: Biegaczka widzi sumę tygodnia

- **Given** biegaczka z biegami zapisanymi w bieżącym tygodniu (od poniedziałku do niedzieli)
- **When** w niedzielę otwiera aplikację
- **Then** widzi sumę kilometrów tego tygodnia (5,2 + 8 + 10,3 daje 23,5 km)

## Functional Requirements

- FR-001: Biegaczka może zapisać bieg, podając datę, dystans w kilometrach i czas (min:sek albo godz:min:sek). Priority: must-have
- FR-002: Biegaczka widzi zapisane biegi na liście z dystansem, datą, czasem i tempem na kilometr. Priority: must-have
- FR-003: Biegaczka widzi sumę kilometrów bieżącego tygodnia, liczonego od poniedziałku do niedzieli. Priority: must-have
- FR-004: Biegaczka dostaje komunikat zamiast zapisu, gdy data, dystans albo czas jest pusty lub nieprawidłowy. Priority: must-have
- FR-005: Zapisane biegi zostają w przeglądarce jej telefonu po zamknięciu i ponownym otwarciu aplikacji; aplikacja zaczyna od pustej listy. Priority: must-have

## Non-Functional Requirements

- Ekran działa na wąskim ekranie telefonu (390×844) i na ekranie komputera (1280×800), bez przewijania w poziomie.
- Wygląd: ciemne tło i duże liczby (jak w prototypie zaakceptowanym przez właściciela).
- Biegi nie opuszczają przeglądarki jej telefonu.
- Do wpisania biegu nie trzeba konta, logowania ani zegarka.

## Business Logic

Tempo biegu to jego czas podzielony przez dystans, pokazany jako min:sek na kilometr, a suma tygodnia to suma dystansów biegów od poniedziałku do niedzieli.

Biegaczka podaje datę, dystans i czas. Widzi tempo przy każdym biegu na liście i, nad formularzem, sumę kilometrów tygodnia, w którym jest dzisiejszy dzień.

## Access Control

Single user; no auth; data lives on-device only.

## Non-Goals

- Konta i logowanie: poza pierwszą wersją z woli właściciela („Bez kont i bez logowania.”).
- Te same biegi na dwóch urządzeniach i odporność na wyczyszczenie danych przeglądarki: poza pierwszą wersją, bo bez kont biegi mają tylko jedno miejsce, przeglądarkę telefonu.
- Przeniesienie starych biegów z notatek telefonu: poza pierwszą wersją, aplikacja zaczyna od pustej listy.
- Dodatkowe ekrany i wykresy: poza pierwszą wersją, tylko jeden ekran.

## Open Questions

None.
