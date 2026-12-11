#!/usr/bin/env node
// Testy, które wymagają lokalnych usług (np. bazy): leżą w testy-uslugi/ i nie wchodzą do `npm test`
// ani do polecenia sprawdzającego. Aplikacja dziś nie ma lokalnych usług, więc folderu może nie być;
// kawałki roadmapy, które dodadzą usługę, dopiszą testy tutaj i obraz usługi w „## Usługi testów”.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const katalog = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const testy = path.join(katalog, 'testy-uslugi');
const sa = existsSync(testy) && readdirSync(testy).some((nazwa) => /\.spec\.[cm]?[jt]s$/.test(nazwa));

if (!sa) {
  console.log('Brak testów z usługami lokalnymi (testy-uslugi/ jest pusty albo go nie ma).');
  process.exit(0);
}

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const wynik = spawnSync(npx, ['playwright', 'test', '--config', 'playwright.uslugi.config.js'], {
  cwd: katalog,
  stdio: 'inherit',
});
process.exit(wynik.status ?? 1);
