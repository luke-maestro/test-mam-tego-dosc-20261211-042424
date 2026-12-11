import { test, expect } from '@playwright/test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const strona = pathToFileURL(
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'index.html'),
).href;

test.beforeEach(async ({ page }) => {
  await page.goto(strona);
});

test('układ bez przewijania w poziomie, elementy widoczne i klikalne', async ({ page }) => {
  const szerokosci = await page.evaluate(() => ({
    dokument: document.documentElement.scrollWidth,
    okno: document.documentElement.clientWidth,
  }));
  expect(szerokosci.dokument).toBeLessThanOrEqual(szerokosci.okno);

  for (const pole of ['#data', '#dystans', '#czas']) {
    await expect(page.locator(pole)).toBeVisible();
    await expect(page.locator(pole)).toBeEnabled();
  }
  await expect(page.getByRole('button', { name: 'Zapisz bieg' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Zapisz bieg' })).toBeEnabled();
  await expect(page.locator('#suma')).toBeVisible();
});

test('krok 1: bieg 5,2 km w 28:36 pojawia się na liście z tempem 5:30 min/km', async ({ page }) => {
  await page.fill('#dystans', '5,2');
  await page.fill('#czas', '28:36');
  await page.getByRole('button', { name: 'Zapisz bieg' }).click();

  const wpis = page.locator('#lista li', { hasText: '5,2 km' });
  await expect(wpis).toBeVisible();
  await expect(wpis.locator('.tempo')).toContainText('5:30');
  await expect(wpis.locator('.tempo')).toContainText('min/km');
});
