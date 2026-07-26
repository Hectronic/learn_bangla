const { chromium } = require('playwright');
(async () => {
  const { exec } = require('child_process');
  const server = exec('npx http-server -p 8088');
  await new Promise(r => setTimeout(r, 2000));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error));
  await page.goto('http://127.0.0.1:8088/tests.html');
  await page.waitForTimeout(3000); 
  await browser.close();
  server.kill();
  process.exit(0);
})();
