import { resolve } from 'path';
import { mkdirSync } from 'fs';

const screenshotFolder = resolve('./screenshots');
mkdirSync(screenshotFolder, { recursive: true });

export async function takeScreenshot(page, name) {
  try {
    if (!page.isClosed()) {
      await page.screenshot({
        path: `${screenshotFolder}/${name}.png`,
        fullPage: true,
      });
      console.log(`📸 Screenshot saved: ${name}.png`);
    } else {
      console.log(`⚠️ Cannot take screenshot, page already closed (${name})`);
    }
  } catch (err) {
    console.log(`❌ Screenshot failed for ${name}: ${err.message}`);
  }
}
