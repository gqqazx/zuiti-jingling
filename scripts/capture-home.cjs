const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  await page.goto("http://localhost:3000/", {
    waitUntil: "networkidle",
  });
  await page.waitForTimeout(1200);
  await page.evaluate(async () => {
    const step = 520;
    const max = document.documentElement.scrollHeight;
    for (let y = 0; y <= max; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 45));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await page.screenshot({
    path: "home-preview.png",
    fullPage: true,
  });
  await browser.close();
})();
