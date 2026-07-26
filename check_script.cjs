const { chromium } = require('playwright');
const { exec } = require('child_process');
(async () => {
  const server = exec('npx http-server -p 8087');
  await new Promise(r => setTimeout(r, 2000));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8087/tests.html');
  await page.waitForTimeout(2000);
  const errs = await page.evaluate(() => {
     return Array.from(document.querySelectorAll('.test-card')).filter(c => c.innerHTML.includes('Fallido')).map(c => c.innerText);
  });
  console.log('FAILING TESTS:', errs);
  await browser.close();
  server.kill();
  process.exit(0);
})();
