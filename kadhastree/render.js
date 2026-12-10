// Renders post.html and story.html to PNGs at Instagram sizes.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h] of [['post', 1080, 1350], ['story', 1080, 1920]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('file://' + path.join(__dirname, name + '.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(__dirname, `kadhastree-${name}.png`) });
    await page.close();
  }
  await browser.close();
})();
