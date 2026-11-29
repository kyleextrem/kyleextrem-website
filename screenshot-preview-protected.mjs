import { chromium } from '@playwright/test';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get preview URL and OIDC token from environment
const previewUrl = process.argv[2] || 'http://localhost:3000';
const oidcToken = process.env.VERCEL_OIDC_TOKEN;

if (!oidcToken) {
  console.error('Error: VERCEL_OIDC_TOKEN not found in environment');
  process.exit(1);
}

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

  for (const { name: widthName, width, height } of widths) {
    console.log(`\nTaking screenshots at ${width}px width:`);
    const context = await browser.newContext({
      viewport: { width, height },
      extraHTTPHeaders: {
        'x-vercel-trusted-oidc-idp-token': oidcToken,
      },
    });
    const page = await context.newPage();

    for (const { name, path } of pages) {
      await page.goto(`${previewUrl}${path}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
      await page.waitForTimeout(1000); // Wait for rendering
      await page.screenshot({
        path: `/opt/cursor/artifacts/${name}-${widthName}.png`,
        fullPage: true,
      });
      console.log(`  ✓ ${name}`);
    }

    await context.close();
  }

  await browser.close();
  console.log('\nDone!');
})();
