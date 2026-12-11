import { defineConfig } from '@playwright/test';

// Testy otwierają stronę jako plik (public/index.html), więc nie potrzeba serwera.
// Dwie rozdzielczości: komputer 1280×800 i telefon 390×844, tylko Chromium.
export default defineConfig({
  testDir: './testy',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    browserName: 'chromium',
  },
  projects: [
    { name: 'komputer', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'telefon', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
