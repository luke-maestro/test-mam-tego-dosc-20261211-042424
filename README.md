# Dziennik biegów

Jedna strona na telefon: wpisujesz datę, dystans i czas biegu, a aplikacja pokazuje tempo na kilometr i sumę kilometrów tygodnia (od poniedziałku do niedzieli). Bez kont i bez logowania; biegi zostają w przeglądarce telefonu.

Strona to zwykły HTML, CSS i JavaScript w `public/index.html`, bez frameworka i bez kroku budowania. Dziś jest tam zaakceptowany prototyp (zmyślone dane, które znikają po odświeżeniu); kolejne kawałki roadmapy zamieniają go w gotową aplikację.

## Uruchomienie lokalne

```
npm start
```

Polecenie sprawdza wymagania komputera (git, python3, gitleaks, Node.js w wersji z `mise.toml`) i otwiera stronę w przeglądarce. Gdy przeglądarki nie da się otworzyć, wypisuje adres pliku do otwarcia ręcznie. Aplikacja nie ma lokalnych usług ani zmiennych środowiska.

Node.js instaluje `mise install` (wersja w `mise.toml`).

## Testy

```
npm ci
npm test
```

Testy Playwright (Chromium) sprawdzają stronę w dwóch rozdzielczościach: komputera 1280×800 i telefonu 390×844. Polecenie sprawdzające projektu, razem ze skanem sekretów, to `npm ci && npm run verify`.

Testy z lokalnymi usługami (dziś ich nie ma) uruchamia `npm run test:uslugi`.
