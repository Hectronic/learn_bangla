const { chromium } = require('playwright');
(async () => {
  const { exec } = require('child_process');
  const server = exec('npx http-server -p 8085');
  await new Promise(r => setTimeout(r, 2000));
  
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('http://localhost:8085/tests.html');
  await page.waitForTimeout(3000); 
  
  const fails = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.error-log')).map(e => e.innerHTML);
  });
  console.log("ERRORS:", fails);
  
  await browser.close();
  server.kill();
  process.exit(0);
})();
