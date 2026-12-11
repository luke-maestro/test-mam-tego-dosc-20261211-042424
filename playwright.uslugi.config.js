import { defineConfig } from '@playwright/test';

// Testy z lokalnymi usługami (npm run test:uslugi). Adresy usług biorą z zmiennych środowiska
// z sekcji „## Usługi testów” w CLAUDE.md.
export default defineConfig({
  testDir: './testy-uslugi',
  reporter: [['list']],
  use: { browserName: 'chromium' },
});
