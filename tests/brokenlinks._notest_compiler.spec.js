const { chromium, request } = require('playwright');

(async () => {
  // Step 1: Launch browser
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.amazon.in/', {waitUntil: 'domcontentloaded'})
  await page.waitForSelector('#nav-logo-sprites')

  // Step 2: Create API request context with headers
  const apiContext = await request.newContext({
    extraHTTPHeaders: {
      //Authorization: `Bearer YOUR_TOKEN_HERE`,   // 🔑 Add your token
      //'Content-Type': 'application/json'
    }
  });

  // Step 3: Get all links
  
  const allLinks = page.locator('a:visible');
  const count = await allLinks.count();
  console.log("Total links found:", count);

  // Step 4: Check each link
  for (let i = 0; i < count; i++) {
    const href = await allLinks.nth(i).getAttribute('href');

    if (href && href.startsWith('http')) {
      try {
        const response = await apiContext.get(href); // ✅ use apiContext
        const status = response.status();

        if (status >= 400) {
          console.log("Broken link:", href, "Status:", status);
        } else {
          console.log("Valid link:", href, "Status:", status);
        }
      } catch (error) {
        console.log("ERROR:", href, "Message:", error.message);
      }
    }
  }

  await browser.close();
})();
