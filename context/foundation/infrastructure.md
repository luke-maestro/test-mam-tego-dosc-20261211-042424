---
project: dziennik-biegow
researched_at: 2026-12-11
recommended_platform: Cloudflare Workers (statyczne pliki, „Workers static assets”)
---

## Recommendation

**Run on Cloudflare Workers jako hosting plików statycznych (Workers static assets).**

Aplikacja to kilka plików HTML, CSS i JavaScript bez serwera, bazy i kont, więc wystarcza hosting samych plików, a biegi zostają w przeglądarce telefonu. Cloudflare Workers daje to, czego kryteria wymagają od hostingu: wersję produkcyjną wysyłaną bez włączenia (`wrangler versions upload`), osobny adres podglądu każdej wersji, ochronę podglądu przez Cloudflare Access i cofnięcie jednym poleceniem. Wybrany zamiast Cloudflare Pages (propozycja z kroku technologii, nic nie wiązała), bo dokumentacja Cloudflare opisuje Workers jako szerszy zestaw funkcji (stopniowe wdrożenia, logi), a wysłanie wersji bez włączenia i cofnięcie są tam osobnymi poleceniami. Netlify i Vercel też mają podglądy i ochronę podglądów w planie darmowym, więc byłyby drugim wyborem; serwer Factory daje adres tylko w prywatnej sieci Tailscale, więc nie jest adresem dla biegaczki na jej telefonie.

**Cost:** 0 zł miesięcznie w skali tej aplikacji. Żądania do plików statycznych są w Cloudflare bezpłatne i bez limitu, plan darmowy daje 20 000 plików na wersję i 3 000 minut budowania miesięcznie (źródła niżej). Potrzebne konto: jedno darmowe konto Cloudflare (zakłada człowiek przy pierwszym „Wdrażamy”, nie przed szkieletem); konto GitHub już jest. Do szkieletu i testów nie trzeba żadnego konta: strona i testy uruchamiają się lokalnie.

## Hosting criteria

- **Podgląd gałęzi i kto go otworzy**: Workers daje adres podglądu każdej wysłanej wersji (`<nazwa>-dziennik-biegow.<subdomena>.workers.dev`, alias nadawany przez `wrangler versions upload --preview-alias <nazwa>`; w planie darmowym do 100 podglądów na Worker, wymagany Wrangler 4.135.0 lub nowszy). Podgląd otwiera właściciel konta Cloudflare po zalogowaniu przez Access; biegaczka otwiera tylko adres produkcji na telefonie. Status: dokumentacja nie podaje etykiety GA ani beta, sprawdzone 2026-12-11. · source: https://developers.cloudflare.com/workers/previews/ i https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/
- **Ochrona podglądu**: adresy podglądu są domyślnie publiczne; ochronę włącza się w Workers & Pages → „Protect all Workers” → „Previews only” (Cloudflare Access, polityka „Cloudflare account” albo „Email domain”). Wymaga włączonego Zero Trust na koncie; czy plan darmowy to obejmuje, nie wynika ze stron, które odczytałem (niesprawdzone). Najgorszy przypadek: podgląd jest publiczny, ale zawiera tylko pustą aplikację bez żadnych danych biegaczki, bo jej biegi leżą w jej przeglądarce. · source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- **Ochrona produkcji**: produkcja jest publicznym adresem (`workers.dev`), bez logowania, bo aplikacja nie ma kont („Bez kont i bez logowania”), a dane nie leżą po stronie serwera; kto otworzy adres, zobaczy pustą aplikację na swoim urządzeniu. Cloudflare Access da się nałożyć także na produkcję („All traffic”), ale właścicielka wpisuje biegi na telefonie bez konta, więc nie włączamy tego. · source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/
- **Wersja produkcyjna zbudowana bez włączenia**: tak. `wrangler versions upload` tworzy wersję, która nie jest wdrożona; `wrangler versions deploy` włącza ją osobnym krokiem, a `wrangler rollback` wraca do poprzedniej. W Workers Builds produkcyjna gałąź tworzy wersję i wdraża ją tylko, gdy polecenie wdrożenia jest ustawione; można je zmienić na samo wysłanie wersji. · source: https://developers.cloudflare.com/workers/wrangler/commands/workers/ i https://developers.cloudflare.com/workers/ci-cd/builds/
- **Osobna baza podglądu**: nie dotyczy, aplikacja nie ma bazy. Biegi leżą w pamięci przeglądarki przypisanej do adresu, a podgląd ma inny adres niż produkcja, więc wpisy z podglądu nigdy nie trafiają do prawdziwych biegów biegaczki. · source: https://developers.cloudflare.com/workers/previews/
- **Darmowy zapas, gdy właściciel odmówi płatnego planu**: cała aplikacja mieści się w planie darmowym: pliki statyczne bez opłat i bez limitu żądań, 20 000 plików na wersję (aplikacja ma kilka), 3 000 minut budowania miesięcznie przy jednym budowaniu naraz. Limit 100 000 żądań dziennie dotyczy kodu Worker, którego ta aplikacja nie ma. · source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations i https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
- **Tryb lokalny (preferowany)**: szkielet nie potrzebuje hostingu ani konta; strona otwiera się jako plik albo przez tymczasowy serwer plików i przechodzi testy Playwright lokalnie. Hosting wchodzi dopiero przy pierwszym „Wdrażamy”. · source: context/foundation/tech-stack.md

## Operational Story

- **Preview deploys**: jeden workflow GitHub Actions uruchamiany wysłaniem gałęzi głównej wysyła wersję poleceniem `npx wrangler versions upload --preview-alias podglad`, a otwiera ją tylko właściciel konta Cloudflare przez Access. Integracji Cloudflare z repo (Workers Builds, podglądy innych gałęzi) nie łączymy: wymagania wersji próbnej Factory dopuszczają tylko workflow od gałęzi głównej. Podgląd innej gałęzi człowiek może wysłać ręcznie tym samym poleceniem z własnym aliasem.
- **Secrets**: token API Cloudflare (uprawnienie edycji Workers) i identyfikator konta; token leży w sekretach repo GitHub i w pliku poza repo, który czyta tylko krok wdrożenia; aplikacja sama nie ma żadnych sekretów. Rotacja: nowy token w Cloudflare, `gh secret set` z wejścia, unieważnienie starego.
- **Rollback**: `npx wrangler rollback` wraca do poprzedniej wersji w kilkanaście sekund i od razu tworzy nowe wdrożenie. Aplikacja nie ma migracji ani danych po stronie serwera, więc cofnięcie nie ma skutków dla biegów (leżą w przeglądarce, a format zapisu zmienia się tylko kodem strony).
- **Approval**: człowiek: założenie konta Cloudflare, utworzenie i zapis tokenu, włączenie Access dla podglądów, pierwsze włączenie produkcji. Agent bez pytania: wysłanie wersji na podgląd, odczyt logów, cofnięcie do poprzedniej wersji, gdy kontrola po wdrożeniu nie przechodzi.
- **Logs**: `npx wrangler deployments list` (10 ostatnich wdrożeń), `npx wrangler versions list`; logi budowania w Actions; `npx wrangler tail` nie dotyczy, bo aplikacja nie ma kodu po stronie serwera (strona statyczna), a wersje podglądu nie wystawiają logów przez `wrangler tail`.

## Wdrożenie

Pola wybranego hostingu w kształcie `## Wdrożenie` z `CLAUDE.md` aplikacji (zapisze je sesja główna razem ze zgodą człowieka; ten krok niczego tam nie zmienia):

- hosting: Cloudflare Workers, pliki statyczne (konto Cloudflare, plan darmowy)
- workflow: `.github/workflows/wdrozenie.yml` (uruchamiany wysłaniem gałęzi głównej)
- krok wdrożenia: `Wdrożenie` (wysyła wersję poleceniem `npx wrangler versions upload`, a po kontroli włącza ją poleceniem `npx wrangler versions deploy`)
- narzędzia z sekretami: `npx wrangler`
- sekret: `gh secret set CLOUDFLARE_API_TOKEN < cloudflare-token`
- cofnięcie: `npx wrangler rollback --yes`
- adres: `https://dziennik-biegow.<subdomena-konta>.workers.dev` (subdomenę nadaje Cloudflare przy pierwszym wdrożeniu)
- punkt zdrowia: ten sam adres, strona główna odpowiada 200 (aplikacja nie ma ustawień, więc nie ma kodu 503 z brakującymi nazwami)
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak

## Polecenia na serwerze

- brak

## Sprawy odłożone

- brak

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Adres podglądu jest publiczny, dopóki nie włączono Access (domyślnie publiczny; Access dla planu darmowego niepotwierdzony na stronach dokumentacji) | M | L | Podgląd zawiera tylko pustą aplikację bez danych; włączyć Access „Previews only” przy pierwszym „Wdrażamy” i sprawdzić, że adres podglądu bez logowania odsłania stronę logowania; gdy plan darmowy tego nie daje, zostawić podgląd publiczny, bo nie ma w nim danych |
| Produkcja ma publiczny adres bez logowania | H | L | Z woli właściciela bez kont; biegi zostają w przeglądarce telefonu i nie ma w aplikacji niczego, co dałoby się odczytać z serwera; nie dodawać do aplikacji wysyłki biegów na serwer bez nowej decyzji |
| Wersja narzędzi: podglądy wymagają Wrangler 4.135.0 lub nowszego; zgodność Wranglera z Node.js 26.15.0 (wersja z `mise.toml`) niesprawdzona | M | M | Przypiąć dokładną wersję `wrangler` w `package.json` i przy pierwszym wdrożeniu uruchomić `npx wrangler --version`; gdy nie działa z Node 26, uruchamiać wdrożenie na Node LTS wskazanym przez Wrangler |
| Pages kontra Workers: dokumentacja Cloudflare nie podaje, że Pages jest wycofywane, ale nowe funkcje (stopniowe wdrożenia, logi) idą do Workers; część poleceń i opcji ma inne nazwy w obu produktach | L | M | Szkielet używa tylko Workers z `wrangler.jsonc` (`assets.directory`); nie mieszać poleceń `wrangler pages` |
| Konfiguracja plików statycznych bez skryptu Worker: wymagany klucz `assets` i data zgodności w `wrangler.jsonc` (zmieniają się między wersjami głównymi Wranglera) | M | L | Przy pierwszym wdrożeniu sprawdzić konfigurację w dokumentacji dla przypiętej wersji; test: `npx wrangler deploy --dry-run` przed pierwszym wysłaniem |
| Limit planu darmowego: 3 000 minut budowania i 100 podglądów na Worker | L | L | Strona nie ma kroku budowania; wysyłamy gotowe pliki z workflow; stare podglądy usuwać, gdy zbliża się limit |
| Utrata biegów po wyczyszczeniu danych przeglądarki (nie hosting, ograniczenie zaakceptowane w opisie) | M | M | Opisane w „Co zbuduję” jako ograniczenie; ewentualny zapis biegów do pliku to osobna decyzja w przyszłej wersji |
| Wyciek tokenu API Cloudflare | L | H | Token tylko z uprawnieniem edycji Workers, w sekretach repo i w pliku poza repo; skan sekretów w zabezpieczeniach projektu; po wycieku unieważnić token w Cloudflare |

## Getting Started

1. Szkielet bez konta: skopiować stronę prototypu do `public/` i uruchomić testy Playwright lokalnie (otwarcie jako plik albo przez tymczasowy serwer plików); żaden krok nie dotyka hostingu.
2. Przy pierwszym „Wdrażamy” człowiek zakłada darmowe konto Cloudflare i tworzy token API z uprawnieniem edycji Workers (jedno polecenie `read -rs` zapisuje go poza repo; sesja główna poda je gotowe do wklejenia).
3. W kawałku wdrożenia: dodać `wrangler` w przypiętej wersji do `package.json` i `wrangler.jsonc` (`name: dziennik-biegow`, `assets.directory: ./public`, bieżąca `compatibility_date`), sprawdzić konfigurację w dokumentacji dla tej wersji i uruchomić `npx wrangler deploy --dry-run`.
4. Workflow od gałęzi głównej: `npx wrangler versions upload --preview-alias podglad`, kontrola adresu podglądu, potem `npx wrangler versions deploy` (100% ruchu) i sprawdzenie, że adres produkcji odpowiada 200.
5. Włączyć Cloudflare Access „Previews only” (Workers & Pages → Protect all Workers) i sprawdzić, że podgląd bez logowania pokazuje stronę logowania.
