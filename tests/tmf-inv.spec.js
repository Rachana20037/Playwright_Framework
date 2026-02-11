import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://uat-inv.tatamfdev.com/login');
  await page.waitForTimeout(10000);
  await page.getByRole('textbox', { name: 'Enter PAN' }).click();
  await page.getByRole('textbox', { name: 'Enter PAN' }).fill('azwpj4078n');
  await page.waitForTimeout(10000);
//   await page.locator('iframe[name="a-4f658bc7uxay"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
//   await page.locator('body > div > div').first().click();
//   await page.locator('iframe[name="a-4f658bc7uxay"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
//   await page.locator('iframe[name="c-4f658bc7uxay"]').contentFrame().locator('[id="1"]').click();
//   await page.locator('iframe[name="c-4f658bc7uxay"]').contentFrame().locator('[id="5"]').click();
//   await page.locator('iframe[name="c-4f658bc7uxay"]').contentFrame().locator('[id="6"]').click();
//   await page.locator('iframe[name="c-4f658bc7uxay"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
//   await page.getByRole('button', { name: 'Proceed' }).click({
//     button: 'right'
//   });
  await page.getByRole('button', { name: 'Proceed' }).click();
//   await page.getByRole('textbox').first().click();
  await page.getByRole('heading', { name: 'Authentication Required' }).click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('8');
  await page.getByRole('textbox').nth(1).fill('6');
  await page.getByRole('textbox').nth(2).fill('3');
  await page.getByRole('textbox').nth(3).fill('6');
  await page.getByRole('textbox').nth(4).fill('5');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByText('My Portfolio as on 06 Oct').click();
});