#!/usr/bin/env node
// Uruchomienie lokalne: sprawdza wymagania komputera, a potem otwiera stronę public/index.html
// w przeglądarce, tak jak używa jej właścicielka. Aplikacja nie ma serwera, bazy ani kontenerów,
// więc nie ma lokalnych usług do uruchomienia ani zmiennych środowiska do ustawienia
// (w CLAUDE.md nie ma sekcji ## Dostępy).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const katalog = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const strona = path.join(katalog, 'public', 'index.html');

function wersja(program, argumenty = ['--version']) {
  const wynik = spawnSync(program, argumenty, { encoding: 'utf8' });
  return wynik.status === 0 ? (wynik.stdout || wynik.stderr).trim().split('\n')[0] : null;
}

// Wymagania z „## Wymagania komputera” w context/foundation/start.md.
const wymagania = [
  ['git', ['--version'], 'repo i zabezpieczenia projektu', 'zainstaluj git'],
  ['python3', ['--version'], 'zabezpieczenia projektu', 'zainstaluj python3'],
  ['gitleaks', ['version'], 'skan sekretów w poleceniu sprawdzającym', 'zainstaluj gitleaks (np. brew install gitleaks)'],
];
let brakuje = false;
for (const [program, argumenty, po_co, naprawa] of wymagania) {
  const v = wersja(program, argumenty);
  if (v) {
    console.log(`ok: ${program} (${v})`);
  } else {
    brakuje = true;
    console.error(`BRAK: ${program} (${po_co}). ${naprawa}.`);
  }
}

// Node.js w wersji z mise.toml (ta sama główna wersja).
const mise = existsSync(path.join(katalog, 'mise.toml')) ? readFileSync(path.join(katalog, 'mise.toml'), 'utf8') : '';
const oczekiwana = /node\s*=\s*"(\d+)\./.exec(mise)?.[1];
const dzis = process.versions.node.split('.')[0];
if (oczekiwana && oczekiwana !== dzis) {
  brakuje = true;
  console.error(`BRAK: Node.js ${oczekiwana}.x (jest ${process.versions.node}). Uruchom: mise install`);
} else {
  console.log(`ok: Node.js ${process.versions.node}`);
}

if (brakuje) {
  console.error('Brakuje wymagań komputera (powyżej), więc strona nie została otwarta.');
  process.exit(1);
}
if (!existsSync(strona)) {
  console.error(`Nie ma strony ${strona}.`);
  process.exit(1);
}

const adres = pathToFileURL(strona).href;
const otwieracze = {
  linux: ['xdg-open', [adres]],
  darwin: ['open', [adres]],
  win32: ['cmd', ['/c', 'start', '""', adres]],
};
const [program, argumenty] = otwieracze[process.platform] ?? otwieracze.linux;
const wynik = spawnSync(program, argumenty, { stdio: 'ignore' });
if (wynik.error || wynik.status !== 0) {
  console.log(`Nie udało się otworzyć przeglądarki. Otwórz tę stronę ręcznie: ${adres}`);
} else {
  console.log(`Otwarto stronę: ${adres}`);
}
