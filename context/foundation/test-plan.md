# Test Plan

> Risk-based test plan for this project. Read before writing a new test.
>
> Last updated: 2026-12-11

## 1. Strategy

Dziennik biegów to jeden ekran bez serwera, bazy i kont, więc najwięcej testów to tanie testy czystej logiki (tempo, sumę tygodnia i odczyt czasu da się sprawdzić bez przeglądarki), a testy w przeglądarce Chromium w dwóch rozdzielczościach (1280×800 i 390×844) pilnują tylko dwóch kroków scenariusza z PRD, zapisu po odświeżeniu i układu. Ryzyka pochodzą z tego, że jedyny kawałek roadmapy (S-01) zamienia prototyp ze zmyślonymi danymi, stałą datą i zapisem w pamięci strony w prawdziwą aplikację, oraz z reguły PRD „suma tygodnia nigdy się nie myli”. Wartości oczekiwane biorą się z PRD i opisu „Co zbuduję” (5,2 km w 28:36 to 5:30 min/km; 5,2 + 8 + 10,3 to 23,5 km), nigdy z wyniku programu.

## 2. Risk Map

| # | Risk (failure scenario) | Impact | Likelihood | Source (evidence, not anchor) | Response |
|---|---|---|---|---|---|
| 1 | Suma kilometrów tygodnia jest błędna: bieg z niedzieli wpada do następnego tygodnia albo bieg z poniedziałku do poprzedniego, suma wychodzi z ułamkiem (np. 23,499999 zamiast 23,5), albo tydzień liczy się od stałej daty z prototypu, a nie od prawdziwej dzisiejszej daty (także gdy telefon jest w innej strefie czasu) | High | High | PRD Guardrails „Suma tygodnia nigdy się nie myli”; PRD US-02, FR-003; roadmap S-01 `Risk` i Zakres US-02 („nie od stałej daty prototypu, bez błędów zaokrągleń”); co-zbuduje.md `Przykład` krok 2 | Trzy biegi z jednego tygodnia (5,2 km, 8 km, 10,3 km) dają dokładnie „23,5 km”, bieg w poniedziałek i w niedzielę liczy się do tygodnia, a bieg w niedzielę przed i poniedziałek po nie; test jednostkowy z ustawianą datą „dziś” plus krok 2 w przeglądarce z ustawionym zegarem; avoid wartości oczekiwanej wyliczanej tą samą funkcją co w aplikacji i testu, który przechodzi tylko dlatego, że w aplikacji zostaje data prototypu 2026-12-11 |
| 2 | Tempo na kilometr jest złe: błąd zaokrąglenia sekund (np. „5:60” zamiast „6:00”), czas w formacie godz:min:sek liczony jako min:sek, dystans z przecinkiem „5,2” odczytany jako 5 albo jako błąd | High | Medium | PRD US-01, FR-001, FR-002; co-zbuduje.md `Przykład` krok 1; roadmap S-01 Zakres US-01 („min:sek albo godz:min:sek”) | Wpis „5,2” km i „28:36” pokazuje na liście dokładnie „5:30 min/km”; ten sam bieg wpisany jako „0:28:36” daje to samo tempo; tempo, którego sekundy zaokrąglają się do 60, pokazuje pełną minutę; test jednostkowy tabelą przypadków z PRD plus krok 1 w przeglądarce; avoid oczekiwanych tempa przeliczanych w teście wzorem skopiowanym z aplikacji |
| 3 | Biegi giną: po odświeżeniu strony albo ponownym otwarciu lista jest pusta, bo zapis zostaje w pamięci strony jak w prototypie, albo uszkodzony zapis w przeglądarce wywala całą stronę | High | High | PRD FR-005; PRD Business/Persona („po wyczyszczeniu danych przeglądarki znikną”); roadmap S-01 Zakres US-01 („prawdziwy zapis biegu w przeglądarce”); prototyp.html: dane zmyślone, „znikają po odświeżeniu” (baner prototypu) | Po zapisie biegu i przeładowaniu strony (a w drugim teście po zamknięciu i otwarciu nowej strony w tym samym profilu) bieg 5,2 km, 5:30 min/km jest nadal na liście i w sumie tygodnia; uszkodzony albo pusty zapis daje pustą listę bez błędu; krok 1 „także po odświeżeniu”, w przeglądarce, bo tylko ona ma prawdziwy magazyn; avoid sprawdzania listy bez przeładowania i testów, które dzielą stan między sobą (każdy test zaczyna od czystego profilu) |
| 4 | Do dziennika trafia nieprawidłowy bieg (pusta data, dystans 0 albo ujemny, czas „abc”, „28:75”, „0:00”), co psuje sumę tygodnia (NaN) albo tempo (dzielenie przez zero) | High | Medium | PRD FR-004; PRD US-01 Acceptance Criteria („bieg się nie zapisuje, a biegaczka widzi komunikat, co poprawić”); roadmap S-01 Zakres US-01 | Każde z pustych i nieprawidłowych pól daje komunikat, co poprawić, nie dodaje wiersza i nie zmienia sumy tygodnia ani zapisu; poprawny bieg po błędnym zapisuje się normalnie; test jednostkowy odczytu pól tabelą przypadków, jeden przypadek w przeglądarce (komunikat widoczny); avoid sprawdzania samego braku wiersza bez sprawdzenia komunikatu i sumy |
| 5 | Prototypowe resztki w gotowej aplikacji: biegaczka widzi baner „Prototyp: dane są zmyślone”, zmyślone biegi albo sumę z cudzych danych zamiast pustej listy | High | High | PRD Persona („aplikacja zaczyna od pustej listy”); PRD FR-005; roadmap S-01 Zakres US-01 („bez zmyślonych biegów i bez banera prototypu”); co-zbuduje.md Istniejące dane | Od czystego profilu lista jest pusta, suma tygodnia to 0 km, nie ma banera prototypu; krok 1 i krok 2 zaczynają „od pustej listy” (jak w scenariuszu PRD), więc zmyślone biegi zepsułyby sumę 23,5 km; e2e w obu rozdzielczościach; avoid zaczynania testu od zasianej listy, bo ukryje zmyślone biegi |
| 6 | Wygląd i układ odbiegają od zaakceptowanego prototypu albo rozsypują się na telefonie: przewijanie w poziomie, pola, przycisk zapisu, lista lub suma niewidoczne albo nieklikalne w 390×844 lub 1280×800 | Medium | Medium | PRD NFR (390×844 i 1280×800, bez przewijania w poziomie, ciemne tło i duże liczby); PRD `Scenariusz pierwszej wersji` (ekran jak w prototypie `prototyp.html`, sha256 b45daba4…cdcff8); tech-stack.md `Testy w przeglądarce` | Układ w obu rozdzielczościach bez przewijania w poziomie, a elementy kroku widoczne i klikalne (istniejący test układu zostaje i obejmuje listę po zapisie); porównanie ekranów gotowej aplikacji z zaakceptowanym prototypem `context/foundation/prototyp/prototyp.html` (te same elementy, teksty i układ, ten sam stan: pusty i po trzech biegach), w obu rozdzielczościach; e2e; avoid wzorca zrzutu zrobionego z własnej implementacji zamiast z zaakceptowanego prototypu |
| 7 | Niezaufany tekst z zapisu przeglądarki trafia na stronę jako kod HTML (ręcznie zmieniony albo uszkodzony zapis, wartości ze zmyślonych pól), co psuje listę albo wykonuje cudzy skrypt na stronie biegaczki | Low | Medium | PRD Access Control („single user, no auth, data on-device”); PRD NFR („biegi nie opuszczają przeglądarki”); roadmap S-01 Zakres US-01 (lista budowana z zapisanych wartości, nowy zapis w przeglądarce) | Zapis z tekstem w rodzaju `<img src=x onerror=…>` zamiast liczb nie wykonuje skryptu i nie psuje listy (wiersz pominięty albo pokazany jako zwykły tekst); test integracyjny w przeglądarce z podmienionym zapisem; avoid testu, który tylko sprawdza, że pole „data” przyjmuje tylko daty |

Not tested on purpose: wdrożenie i hosting (awaria dostawcy to sprawa monitoringu i kroku wdrożenia, nie testu aplikacji), te same biegi na dwóch urządzeniach, odporność na wyczyszczenie danych przeglądarki i import notatek (poza pierwszą wersją z PRD Non-Goals), konta i logowanie (nie istnieją).

## 3. Risks by Roadmap Item

| Roadmap item | Risks |
|---|---|
| S-01 `pierwsza-wersja-dziennika` — wpisać bieg (data, dystans, czas), zobaczyć go na liście z tempem na kilometr i zobaczyć sumę kilometrów tygodnia | #1, #2, #3, #4, #5, #6, #7 |

## 4. Stack

Test base: sparse — jest konfiguracja Playwright (dwa projekty: komputer 1280×800 i telefon 390×844) i jeden plik testów z dwoma przypadkami (układ i krok 1 bez daty, bez przeładowania, bez kroku 2); brak testów logiki, zapisu i walidacji.

| Layer | Tool | Version | Notes |
|---|---|---|---|
| unit + integration | `@playwright/test` (runner Node bez przeglądarki dla czystej logiki; `page` z podmienionym zegarem i zapisem przeglądarki dla integracji) | 1.65.0 | Jedno narzędzie, bez nowej zależności, uruchamiane przez `npm test`; czystą logikę (tempo, tydzień, odczyt czasu) da się testować wprost, gdy S-01 wyniesie ją z wbudowanego skryptu strony; plan testów nie wybiera, w którym pliku (to ustala `/research` kawałka) |
| e2e | `@playwright/test`, Chromium; first needed by S-01 | 1.65.0 | Strona otwierana jako plik, bez serwera i portu; dwa projekty: komputer 1280×800 i telefon 390×844, w obu sprawdzenie układu (bez przewijania w poziomie, elementy kroku widoczne i klikalne); scenariusz ma 2 kroki, więc oba kroki idą w obu rozdzielczościach |

## 5. Quality Gates

The gates are the `## Verify` command in `CLAUDE.md` (and the CI tests section, when present); this plan does not repeat them.
