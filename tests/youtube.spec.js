// import { test, expect, devices } from '@playwright/test';

// test.use({
//   ...devices['iPhone 14 Pro Max'],
// });

/*
test('test', async ({ page }) => {
  await page.goto('https://m.youtube.com/');
  await page.locator('ytm-search-bar-entry-point-view-model').getByRole('button', { name: 'Search YouTube' }).click();
  await page.getByRole('combobox', { name: 'Search YouTube' }).fill('vs code install');
  await page.getByRole('combobox', { name: 'Search YouTube' }).press('Enter');
  // await page.getByText('Tap to unmutevs code').press('AudioVolume');
  await page.locator('a').filter({ hasText: '2:03' }).click();
});
*/
// =============================================================
import { test, expect } from '@playwright/test';
// const { test, expect } = require('@playwright/test');

test('test', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('flo');
  await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown');
});

// npx playwright test tests --headed

   /* 
// Use 'require' instead of 'import' for CommonJS
const { test, expect } = require('@playwright/test');

test('test', async ({ page }) => {
  // Go to YouTube
  await page.goto('https://www.youtube.com/');

  // Find and interact with the search combobox
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('flo');
  await page.getByRole('combobox', { name: 'Search' }).press('ArrowDown');
});
*/