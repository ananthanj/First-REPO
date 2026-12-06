// Renders post.html and story.html to PNG. Usage: node render.js [scale]
const { chromium } = require('playwright');

const path = require('node:path');
const dir = __dirname;
const scale = Number(process.argv[2] || 1);
const jobs = [['post', 1080, 1350], ['story', 1080, 1920]];
(async () => {
const browser = await chromium.launch();
for (const [name, width, height] of jobs) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto('file://' + path.join(dir, `${name}.html`));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  const out = path.join(dir, 'export', `kadhastree-churidar-${name}${scale > 1 ? '@' + scale + 'x' : ''}.png`);
  await page.screenshot({ path: out });
  console.log(out);
}
await browser.close();
})();
