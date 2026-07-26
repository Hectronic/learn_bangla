const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8085/tests.html');
  await page.waitForTimeout(1000);
  const types = await page.evaluate(() => {
    return {
      switchTab: typeof switchTab,
      initApp: typeof initApp
    };
  });
  console.log(types);
  await browser.close();
})();
