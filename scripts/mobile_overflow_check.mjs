import { chromium } from 'playwright';

const URL = 'http://127.0.0.1:4173/';
const VIEWPORT = { width: 390, height: 844 };

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: VIEWPORT });

  await page.goto(URL, { waitUntil: 'networkidle' });

  const metrics = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    docScrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    maxScrollableX: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
  }));

  await page.evaluate(() => {
    window.scrollTo(0, 0);
    window.scrollTo(400, 0);
  });

  const scrolledX = await page.evaluate(() => window.scrollX);

  await browser.close();

  const hasHorizontalScroll = metrics.maxScrollableX > 1 || scrolledX > 0;

  if (hasHorizontalScroll) {
    console.error(
      `Horizontal overflow detected at ${VIEWPORT.width}x${VIEWPORT.height}: ` +
      `viewport=${metrics.innerWidth}, document=${metrics.docScrollWidth}, body=${metrics.bodyScrollWidth}, ` +
      `maxScrollableX=${metrics.maxScrollableX}, scrollX=${scrolledX}`,
    );
    process.exitCode = 1;
    return;
  }

  console.log(
    `No horizontal overflow at ${VIEWPORT.width}x${VIEWPORT.height}: ` +
    `viewport=${metrics.innerWidth}, document=${metrics.docScrollWidth}, body=${metrics.bodyScrollWidth}, ` +
    `maxScrollableX=${metrics.maxScrollableX}, scrollX=${scrolledX}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
