// Renders poster.html to entry.png with headless Chromium (Playwright).
// Usage: node render.mjs [poster.html] [entry.png]
// Defaults: ./poster.html -> ./entry.png. The page is exactly 1024x1024.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const htmlFile = resolve(process.argv[2] ?? `${here}/poster.html`);
const outFile = resolve(process.argv[3] ?? `${here}/entry.png`);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  await page.goto(`file://${htmlFile}`, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  const shot = await page.screenshot({ type: 'png' });
  writeFileSync(outFile, shot);
  console.log(`wrote ${outFile} (${shot.length} bytes)`);
} finally {
  await browser.close();
}
