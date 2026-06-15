import { test, chromium } from '@playwright/test';

test("Brokenlinks without API", async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.amazon.in', { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#nav-logo-sprites");

  const links = page.locator('a:visible');
  const count = await links.count();
  console.log("Total links: ", count);

  for (let i = 0; i < count; i++) {
    const href = await links.nth(i).getAttribute('href');

    if (href && href.startsWith('https')) {
      try {
        // Navigate to the link directly
        const response = await page.goto(href, { waitUntil: "domcontentloaded" });
        const status = response?.status();

        if (!status || status >= 400) {
          console.log("❌ Broken link:", href, "Status:", status);
        } else {
          console.log("✅ Valid link:", href, "Status:", status);
        }
      } catch (error) {
        console.log("⚠️ Error visiting:", href, "Message:", error.message);
      }
    }
  }

  await browser.close();
});
