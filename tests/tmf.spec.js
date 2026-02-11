import { test, expect } from '@playwright/test';

// Optional: Start tracing before each test
// test.beforeEach(async ({ context }) => {
//   await context.tracing.start({
//     screenshots: true,
//     snapshots: true,
//   });
// });

// Optional: Stop tracing and export after each test
// test.afterEach(async ({ context }) => {
//   await context.tracing.stop({ path: 'tmf_tracing.zip' });
// });

test('test', async ({ page }) => {
  /*await page.goto('https://www.tatamutualfund.com/');
  await page.getByRole('button', { name: 'Invest', exact: true }).click();
  await page.getByRole('link', { name: 'Explore all funds Explore all' }).click();
  await page.getByRole('link', { name: 'Explore Explore' }).click();
  await page.getByRole('textbox', { name: 'Search "Funds"' }).click();
  await page.getByRole('textbox', { name: 'Search "Funds"' }).fill('gol');
  await page.locator('button').filter({ hasText: 'Tata Gold Exchange Traded Fund' }).click();
  await page.locator('#NAV').getByRole('button', { name: '3 Y' }).click();
  await page.locator('#NAV').getByRole('button', { name: '5 Y' }).click();
  await page.getByRole('link', { name: 'Mutual Funds' }).click();
  await page.getByRole('button', { name: 'Regular' }).click();
  await page.getByRole('button', { name: 'Direct' }).click();
  await page.getByRole('button', { name: 'Tools and Services' }).click();
  await page.getByRole('link', { name: 'All Calculators All' }).click();

  await page.getByRole('button', { name: 'Connect' }).click();
  await page.getByRole('link', { name: 'About us About us' }).click();
  await page.getByRole('main').getByRole('link', { name: 'Code of Conduct' }).click();
*/
await page.goto('https://www.tatamutualfund.com/');

  // ✅ Validation 1: Homepage loaded
//   await expect(page).toHaveTitle(/Tata Mutual Fund/i);
await expect(page).toHaveTitle(/Mutual Fund Investment to Fuel India's Growth - Tata Mutual Fund/i);

  // Click on Invest button
  await page.getByRole('button', { name: 'Invest', exact: true }).click();

  // ✅ Validation 2: Check if "Explore all funds" link is visible
  const exploreLink = page.getByRole('link', { name: 'Explore all funds Explore all' });
  await expect(exploreLink).toBeVisible();
  await exploreLink.click();

  // Click on Explore Explore
  await page.getByRole('link', { name: 'Explore Explore' }).click();

  // Fill the search box
  const searchBox = page.getByRole('textbox', { name: 'Search "Funds"' });
  await expect(searchBox).toBeVisible();
  await searchBox.click();
  await searchBox.fill('gol');

  // ✅ Validation 3: Check the fund button appears
  const fundButton = page.locator('button').filter({ hasText: 'Tata Gold Exchange Traded Fund' });
  await expect(fundButton).toBeVisible();
  await fundButton.click();

  // Click on NAV buttons
  await page.locator('#NAV').getByRole('button', { name: '3 Y' }).click();
  await page.locator('#NAV').getByRole('button', { name: '5 Y' }).click();

  // Click on Mutual Funds link and validate
  await page.getByRole('link', { name: 'Mutual Funds' }).click();
//   await expect(page.getByRole('heading', { name: /Mutual Funds/i })).toBeVisible();

  // Toggle Regular / Direct
  await page.getByRole('button', { name: 'Regular' }).click

});
