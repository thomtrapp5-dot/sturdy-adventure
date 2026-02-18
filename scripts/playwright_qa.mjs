import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const URL = 'http://127.0.0.1:4173/';
const OUT_DIR = path.resolve('output/playwright');

async function capture(page, name) {
  await page.screenshot({
    path: path.join(OUT_DIR, `${name}.png`),
    fullPage: false,
  });
}

async function state(page) {
  return page.evaluate(() => {
    const parseTranslateX = (transform) => {
      if (!transform || transform === 'none') {
        return 0;
      }

      const match2d = transform.match(/^matrix\(([^)]+)\)$/);
      if (match2d) {
        const parts = match2d[1].split(',').map((v) => Number(v.trim()));
        return Number.isFinite(parts[4]) ? parts[4] : 0;
      }

      const match3d = transform.match(/^matrix3d\(([^)]+)\)$/);
      if (match3d) {
        const parts = match3d[1].split(',').map((v) => Number(v.trim()));
        return Number.isFinite(parts[12]) ? parts[12] : 0;
      }

      return 0;
    };

    const popupLayer = document.querySelector('#popupLayer');
    const stage = document.querySelector('#stage');
    const canvas = document.querySelector('.roadmap-canvas');

    const popupVisible = [...document.querySelectorAll('.popup-shell')].filter((el) => {
      const styles = getComputedStyle(el);
      return styles.display !== 'none' && parseFloat(styles.opacity) > 0.2;
    }).length;

    const popupRect = popupLayer?.getBoundingClientRect();

    return {
      playhead: window.__stageDebug?.playhead ?? 0,
      stageActive: Boolean(window.__stageDebug?.stageActive),
      completed: Boolean(window.__stageDebug?.completed),
      scrollY: window.scrollY,
      viewport: { width: window.innerWidth, height: window.innerHeight },
      popupVisible,
      popupLayerRect: popupRect
        ? {
          x: Math.round(popupRect.left),
          y: Math.round(popupRect.top),
          w: Math.round(popupRect.width),
          h: Math.round(popupRect.height),
        }
        : null,
      stageClasses: stage ? [...stage.classList] : [],
      roadmapCanvasX: parseTranslateX(getComputedStyle(canvas).transform),
    };
  });
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(URL, { waitUntil: 'networkidle' });

  const offsets = await page.evaluate(() => {
    const ids = ['hero', 'stage-phantom', 'roadmap', 'cta-final'];
    return ids.reduce((acc, id) => {
      const el = document.getElementById(id);
      const rect = el?.getBoundingClientRect();
      acc[id] = rect ? rect.top + window.scrollY : 0;
      return acc;
    }, {});
  });

  await capture(page, '01-load');

  await page.evaluate((y) => {
    window.scrollTo({ top: y + 120, behavior: 'auto' });
  }, offsets['stage-phantom'] || 0);
  await page.waitForTimeout(300);

  const s0 = await state(page);
  await capture(page, '02-stage-enter');

  await page.waitForTimeout(2200);
  const s1 = await state(page);
  await capture(page, '03-autoplay');

  await page.mouse.wheel(0, 2600);
  await page.waitForTimeout(450);
  const s2 = await state(page);
  await capture(page, '04-forward-wheel');

  await page.mouse.wheel(0, -1400);
  await page.waitForTimeout(450);
  const s3 = await state(page);
  await capture(page, '05-backward-wheel');

  await page.waitForTimeout(1600);
  const s4 = await state(page);
  await capture(page, '06-idle-resume');

  await page.evaluate(() => {
    window.__stageDebug?.setPlayhead?.(0.32);
  });
  await page.waitForTimeout(250);
  const sPopup = await state(page);
  await capture(page, '07-popup-coverage');

  await page.evaluate(() => {
    window.__stageDebug?.setPlayhead?.(1);
  });
  await page.waitForTimeout(260);

  await page.evaluate((y) => {
    window.scrollTo({ top: y + 160, behavior: 'auto' });
  }, offsets.roadmap || 0);
  await page.waitForTimeout(500);
  const s5 = await state(page);
  await capture(page, '08-roadmap-start');

  await page.mouse.wheel(0, 1700);
  await page.waitForTimeout(500);
  const s6 = await state(page);
  await capture(page, '09-roadmap-pan');

  const report = {
    url: URL,
    viewport: { width: 1440, height: 900 },
    states: { s0, s1, s2, s3, s4, sPopup, s5, s6 },
    checks: {
      autoplayFromIdlePass: s1.playhead > s0.playhead + 0.06,
      forwardResistancePass: s2.playhead > s1.playhead && s2.playhead - s1.playhead < 0.26,
      backwardAuthorityPass: s3.playhead < s2.playhead - 0.15,
      idleResumePass: s4.playhead > s3.playhead + 0.03,
      popupViewportPass:
        sPopup.popupVisible >= 3
        && Boolean(sPopup.popupLayerRect)
        && Math.abs((sPopup.popupLayerRect?.w ?? 0) - sPopup.viewport.width) <= 2
        && Math.abs((sPopup.popupLayerRect?.h ?? 0) - sPopup.viewport.height) <= 2,
      stageReleasePass: s5.completed === true && !s5.stageActive && s5.stageClasses.includes('stage-hidden'),
      roadmapPanPass: s6.roadmapCanvasX < s5.roadmapCanvasX - 40,
    },
  };

  await fs.writeFile(path.join(OUT_DIR, 'qa-report.json'), JSON.stringify(report, null, 2), 'utf8');

  await browser.close();

  if (Object.values(report.checks).some((value) => value === false)) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
