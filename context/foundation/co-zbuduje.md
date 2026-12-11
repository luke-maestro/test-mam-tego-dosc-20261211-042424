# Co zbuduję: Dziennik biegów

**Problem.** Biegaczka zapisuje biegi w notatkach telefonu i co niedzielę sumuje tydzień na kalkulatorze: „często się mylę”.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Nie zna tempa biegu | Notatka ma tylko dystans i czas, a tempo trzeba liczyć ręcznie | „aplikacja pokazuje tempo na kilometr” | krok 1 |
| Suma tygodnia wychodzi źle | Biegi z notatek sumuje ręcznie na kalkulatorze | „co niedzielę sumuję tydzień na kalkulatorze, często się mylę” | krok 2 |

**Przykład.**
1. Biegaczka po biegu wpisuje datę, dystans 5,2 km i czas 28:36 i widzi bieg na liście z tempem 5:30 min/km.
   - Sprawdzenie: test wpisuje bieg 5,2 km w 28:36 i widzi na liście tempo 5:30 min/km.
2. W niedzielę biegaczka widzi sumę kilometrów tego tygodnia.
   - Sprawdzenie: test wpisuje trzy biegi z jednego tygodnia (5,2 km, 8 km i 10,3 km) i widzi sumę tygodnia 23,5 km.

**Po co w strategii.** Biegaczka przestaje liczyć tempo i sumę tygodnia ręcznie; aplikacja nie może pomylić sumy.

**Istniejące dane.** Brak danych do przeniesienia: aplikacja zaczyna od pustej listy, a stare biegi w notatkach telefonu zostają, jak są. Dodała Factory.

**Czy warto to budować.** Biegaczka biega cztery razy w tygodniu i dziś liczy sumę ręcznie; Strava i arkusz jej nie wystarczyły („chce zegarka i konta”, arkusz „za mały” na telefonie). Aplikacja to jeden ekran, bez kont, bazy i płatnych usług. Dodała Factory.
- Wykonalność: niskie — jedna strona z prostymi obliczeniami i zapisem w przeglądarce telefonu, bez usługi, klucza ani sprzętu.

**Czego nie zbuduję.**
- Kont i logowania: „Bez kont i bez logowania.” — poza pierwszą wersją z woli człowieka.

**Czego nie wiem.**
- nic

**Granice.** Biegi są tylko biegaczki; nikt inny ich nie ogląda.

**Kogo dotyczy.** Jedna biegaczka na swoim telefonie. Problem u użytkownika: tak — „co niedzielę sumuję tydzień na kalkulatorze, często się mylę”. Gdzie zmiana nie działa: plik — nie działa, bo biegi zostają w przeglądarce telefonu; baza lokalna — nie działa, bo aplikacja jest bez bazy; baza w usłudze zewnętrznej — nie działa, bo aplikacja jest bez bazy; komputer właściciela — nie działa, bo biegaczka wpisuje biegi na telefonie; serwer — działa; hosting — działa; sklep — nie działa, bo aplikacja nie idzie do sklepu z aplikacjami; strona — działa; terminal — nie działa, bo biegaczka nie używa terminala; rozszerzenie przeglądarki — nie działa, bo to nie jest rozszerzenie przeglądarki; nowa — działa; przejęta — nie działa, bo to nowa aplikacja, a nie przejęty projekt; laboratorium — nie działa, bo to aplikacja człowieka, a nie laboratorium.

**Ograniczenia.**
- Biegi zostają w przeglądarce jednego telefonu (bez kont nie ma gdzie ich trzymać poza nim): na innym telefonie albo komputerze ich nie będzie, a po wyczyszczeniu danych przeglądarki znikną. Odpada ten, kto chce widzieć te same biegi na dwóch urządzeniach. Dodała Factory.

**W czym zbuduję i co zainstaluję.** Jedna strona w zwykłym HTML, CSS i JavaScript, bez frameworka i bez biblioteki wyglądu (jeden prosty ekran): ciemne tło i duże liczby jak w Stravie, układ na wąski ekran telefonu. Biegi zapisują się w przeglądarce telefonu, a tydzień liczy się od poniedziałku do niedzieli. Testy w Playwright, w dwóch szerokościach (telefon i komputer); zainstaluję: Node.js (bieżąca wersja LTS) i przeglądarkę Chromium dla Playwright (bez administratora). Dodała Factory.

**Potrzebne zgody.**
- prywatne repo na GitHubie i wysyłka kodu na końcu startu
- domyślne zabezpieczenia projektu
