import { chromium } from '@playwright/test';

const previewUrl = process.argv[2] || 'http://localhost:3000';

const pages = [
  { name: 'home', path: '/' },
  { name: 'writing', path: '/writing' },
  { name: 'about', path: '/about' },
];

const widths = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];

(async () => {
  const browser = await chromium.launch();

  // Light mode screenshots
  console.log('\n=== LIGHT MODE ===');
  for (const { name: widthName, width, height } of widths) {
    console.log(`\nTaking screenshots at ${width}px width:`);
    const context = await browser.newContext({
      viewport: { width, height },
    });
    const page = await context.newPage();

    // Ensure light mode
    await page.addInitScript(() => {
      localStorage.removeItem('theme');
      document.documentElement.removeAttribute('data-theme');
    });

    for (const { name, path } of pages) {
      await page.goto(`${previewUrl}${path}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: `/opt/cursor/artifacts/${name}-${widthName}-light.png`,
        fullPage: true,
      });
      console.log(`  ✓ ${name}`);
    }

    await context.close();
  }

  // Dark mode screenshots
  console.log('\n=== DARK MODE ===');
  for (const { name: widthName, width, height } of widths) {
    console.log(`\nTaking screenshots at ${width}px width:`);
    const context = await browser.newContext({
      viewport: { width, height },
    });
    const page = await context.newPage();

    // Set dark mode
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    });

    for (const { name, path } of pages) {
      await page.goto(`${previewUrl}${path}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: `/opt/cursor/artifacts/${name}-${widthName}-dark.png`,
        fullPage: true,
      });
      console.log(`  ✓ ${name}`);
    }

    await context.close();
  }

  await browser.close();
  console.log('\nDone!');
})();
