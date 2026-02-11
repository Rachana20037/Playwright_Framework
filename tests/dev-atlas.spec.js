import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { getTestData } from '../utils/readExcel.js';
import { takeScreenshot } from '../utils/screenshot.js';

// ⏱ Increase test timeout
test.setTimeout(90000);

// Read Excel data
const testData = getTestData('./data/login.xlsx', 'Sheet1');


test.describe.serial('Data-driven login tests', () => {

  for (const data of testData) {
    test(`Login test for user: ${data.username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      try {
        // Step 1: Navigate & login
        await loginPage.goToLogin();
        await loginPage.login(data.username, data.password);

        // Step 2: Verify Dashboard or Error
        const isDashboardVisible = await loginPage.verifyDashboard();

        if (isDashboardVisible) {
          console.log(`✅ Login successful for ${data.username}`);
          await takeScreenshot(page, `${data.username}-valid`);
        } else {
          console.log(`❌ Login failed for ${data.username}`);
          await takeScreenshot(page, `${data.username}-invalid`);
        }

      } catch (error) {
        console.error(`⚠️ Error for ${data.username}: ${error.message}`);
        await takeScreenshot(page, `${data.username}-error`);
      }
    });
  }
});


/* =========================take screenshort for the valid and invalid data==============
import { test, expect } from '@playwright/test';
import { getTestData } from '../utils/readExcel.js';
import { resolve } from 'path';
import { mkdirSync } from 'fs';  // ✅ Correct

// Read Excel data
const testData = getTestData('C:/Users/RachanaJaiswar/OneDrive - Applied Cloud Computing/Desktop/Playwright_VS/data/login.xlsx','Sheet1');

// Ensure screenshot folder exists
const screenshotFolder = resolve('./screenshots');
mkdirSync(screenshotFolder, { recursive: true });

// Run tests sequentially (no parallel)
test.describe.serial('Data-driven login tests', () => {
  for (const data of testData) {
    test(`Login test for user: ${data.username}`, async ({ page }, testInfo) => {
      let screenshotName = `${data.username}-`;

      try {
        // Navigate and perform actions
        await page.goto('https://developerportal.acc.ltd/');
        await page.getByRole('link', { name: 'Explore all APIs' }).click();
        await page.getByRole('button', { name: 'Skip' }).click();
        await page.getByRole('tab', { name: 'Paypal Payment Gateway Mock' }).click();
        await page.getByRole('tab', { name: 'AI Agents' }).click();
        await page.getByRole('banner').getByRole('link', { name: 'Home' }).click();
        await page.getByRole('link', { name: 'Signup', exact: true }).click();
        await page.getByRole('button').filter({ hasText: /^$/ }).click();
        await page.getByRole('link', { name: 'Explore APIs' }).click();
        await page.getByRole('link', { name: 'FAQs' }).click();
        await page.getByRole('link', { name: 'FAQs' }).click();
        await page.getByRole('link', { name: 'Contact Us' }).click();
        await page.getByRole('link', { name: 'Login' }).click();

        // Fill username and password
        await page.getByRole('textbox', { name: 'Username or Email' }).fill(data.username);
        await page.getByRole('textbox', { name: 'Password' }).fill(data.password);
        await page.getByRole('button', { name: 'Login' }).click();

        // Validate login success
        await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();

        // Successful login screenshot
        screenshotName += 'valid.png';
      } catch (error) {
        // Failed login screenshot
        screenshotName += 'invalid.png';
        throw error; // re-throw to mark the test as failed
      } finally {
        // Take screenshot in both cases
        await page.screenshot({ path: `${screenshotFolder}/${screenshotName}`, fullPage: true });
      }

      // Continue post-login steps if login was successful
      try {
        await page.getByRole('link', { name: 'Applications' }).click();
        await page.getByRole('link', { name: 'Logs' }).click();
        await page.getByRole('link', { name: 'FAQs' }).click();
        await page.getByRole('link', { name: 'Contact Us' }).click();
        await page.getByRole('button', { name: 'AS' }).click();
        await page.getByRole('menuitem', { name: 'Sign out' }).click();
        await page.getByRole('button', { name: 'Sign out' }).click();
        await page.getByRole('heading', { name: 'Login' }).click();
      } catch (err) {
        // If post-login steps fail, we already captured screenshot in finally
      }
    });
  }
});


/*  ==============================================RUN FOR MUTIPLE DATA========================
import { test, expect } from '@playwright/test';
import { getTestData } from '../utils/readExcel.js';

// Read Excel data
const testData = getTestData(
  'C:/Users/RachanaJaiswar/OneDrive - Applied Cloud Computing/Desktop/Playwright_VS/data/login.xlsx',
  'Sheet1'
);

// Create a separate test for each row in Excel
test.describe('Data-driven login tests', () => {
  testData.forEach((data) => {
    test(`Login test for user: ${data.username}`, async ({ page }) => {
      // Navigate and perform actions
      await page.goto('https://developerportal.acc.ltd/');
      await page.getByRole('link', { name: 'Explore all APIs' }).click();
      await page.getByRole('button', { name: 'Skip' }).click();
      await page.getByRole('tab', { name: 'Paypal Payment Gateway Mock' }).click();
      await page.getByRole('tab', { name: 'AI Agents' }).click();
      await page.getByRole('banner').getByRole('link', { name: 'Home' }).click();
      await page.getByRole('link', { name: 'Signup', exact: true }).click();
      await page.getByRole('button').filter({ hasText: /^$/ }).click();
      await page.getByRole('link', { name: 'Explore APIs' }).click();
      await page.getByRole('link', { name: 'FAQs' }).click();
      await page.getByRole('link', { name: 'FAQs' }).click();
      await page.getByRole('link', { name: 'Contact Us' }).click();
      await page.getByRole('link', { name: 'Login' }).click();

      // Fill username and password from Excel
      await page.getByRole('textbox', { name: 'Username or Email' }).click();
      await page.getByRole('textbox', { name: 'Username or Email' }).fill(data.username);
      await page.getByRole('textbox', { name: 'Username or Email' }).press('Tab');
      await page.getByRole('textbox', { name: 'Password' }).fill(data.password);

      // Login and follow rest of steps
      await page.getByRole('button', { name: 'Login' }).click();
      await page.getByRole('link', { name: 'Dashboard' }).click();
      await page.getByRole('link', { name: 'Applications' }).click();
      await page.getByRole('link', { name: 'Logs' }).click();
      await page.getByRole('link', { name: 'FAQs' }).click();
      await page.getByRole('link', { name: 'Contact Us' }).click();
      await page.getByRole('button', { name: 'AS' }).click();
      await page.getByRole('menuitem', { name: 'Sign out' }).click();
      await page.getByRole('button', { name: 'Sign out' }).click();
      await page.getByRole('heading', { name: 'Login' }).click();
    });
  });
});

/*
//======================== take only 1 data from in excel====================================
for (const data of testData) {
  test(`Login test for user: ${data.username}`, async ({ page }) => {
    // Navigate and perform actions (same as before)
    await page.goto('https://developerportal.acc.ltd/');
      // Fill username and password from Excel
    await page.getByRole('textbox', { name: 'Username or Email' }).click();
    await page.getByRole('textbox', { name: 'Username or Email' }).fill(data.username);
    await page.getByRole('textbox', { name: 'Username or Email' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill(data.password);

    // Login and follow rest of steps
    await page.getByRole('button', { name: 'Login' }).click();
    
  });
}


==================================================================================


import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://developerportal.acc.ltd/');
  await page.getByRole('link', { name: 'Explore all APIs' }).click();
  await page.getByRole('button', { name: 'Skip' }).click();
  await page.getByRole('tab', { name: 'Paypal Payment Gateway Mock' }).click();
  await page.getByRole('tab', { name: 'AI Agents' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Signup', exact: true }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).click();
  await page.getByRole('link', { name: 'Explore APIs' }).click();
  await page.getByRole('link', { name: 'FAQs' }).click();
  await page.getByRole('link', { name: 'FAQs' }).click();
  await page.getByRole('link', { name: 'Contact Us' }).click();
  await page.getByRole('link', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Username or Email' }).click();
  await page.getByRole('textbox', { name: 'Username or Email' }).fill('atlas.support@acc.ltd');
  await page.getByRole('textbox', { name: 'Username or Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Atlas@123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Dashboard' }).click();
  await page.getByRole('link', { name: 'Applications' }).click();
  await page.getByRole('link', { name: 'Logs' }).click();
  await page.getByRole('link', { name: 'FAQs' }).click();
  await page.getByRole('link', { name: 'Contact Us' }).click();
  await page.getByRole('button', { name: 'AS' }).click();
  await page.getByRole('menuitem', { name: 'Sign out' }).click();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await page.getByRole('heading', { name: 'Login' }).click();
});
*/