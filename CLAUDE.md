Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /tmp/przebieg-rozmowy-vt2lfkyz/grupa-1/kopia/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /tmp/przebieg-rozmowy-vt2lfkyz/grupa-1/kopia/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Wygląd

brak (jeden prosty ekran: sam CSS strony, ciemne tło #121212, duże liczby, akcent #fc4c02; nie dodawaj biblioteki wyglądu)

## Uruchomienie lokalne

`npm start`

Sprawdza wymagania komputera (git, python3, gitleaks, Node.js w wersji z `mise.toml`) i otwiera stronę `public/index.html` w przeglądarce, tak jak używa jej właścicielka. Aplikacja nie ma lokalnych usług ani zmiennych środowiska, a biegi zapisują się w przeglądarce. Gdy przeglądarki nie da się otworzyć, polecenie wypisuje adres pliku do otwarcia ręcznie.

## Testy w CI

Testy z usługami lokalnymi (dziś ich nie ma, folder testy-uslugi/ powstanie z kawałkiem, który doda usługę) uruchamia osobne polecenie, a nie polecenie sprawdzające:

`npm ci && npm run test:uslugi`

## Usługi testów

Brak: aplikacja nie ma lokalnych usług. Obraz usługi dopisuje tu kawałek roadmapy, który ją doda, osobną linią z nazwą, obrazem z tagiem w odwrotnych apostrofach i zmienną środowiska.

## Verify

Run `npm ci && npm run verify` before every commit that changes a file outside `context/`; a commit of only files in `context/` runs no check. When the command installs the dependencies and the commit does not change the lock file of the dependencies, run only its part without the install. It runs lint, typecheck, tests and a secret scan of the git history and exits non-zero if anything fails.

Last passing run (2026-12-11):

```
4 passed (1.6s)
4:35AM INF no leaks found
```
