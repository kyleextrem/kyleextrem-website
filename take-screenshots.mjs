import { chromium } from '@playwright/test';

const pages = [
  { name: 'home', url: 'http://localhost:3000' },
  { name: 'writing', url: 'http://localhost:3000/writing' },
  { name: 'about', url: 'http://localhost:3000/about' },
];

const viewports = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];

async function takeScreenshots() {
  const browser = await chromium.launch();
  
  for (const viewport of viewports) {
    console.log(`\nTaking screenshots at ${viewport.width}px width:`);
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
    });
    const page = await context.newPage();
    
    for (const pageInfo of pages) {
      try {
        await page.goto(pageInfo.url, { waitUntil: 'networkidle' });
        await page.waitForTimeout(500);
        const path = `/opt/cursor/artifacts/${pageInfo.name}-${viewport.name}.png`;
        await page.screenshot({ path, fullPage: true });
        console.log(`  ✓ ${pageInfo.name}`);
      } catch (error) {
        console.error(`  ✗ ${pageInfo.name}: ${error.message}`);
      }
    }
    
    await context.close();
  }
  
  await browser.close();
  console.log('\nDone!');
}

takeScreenshots().catch(console.error);
