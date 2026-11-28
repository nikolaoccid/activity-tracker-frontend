// Dense layout grid: every 40px of width from 280 to 1100 at four heights, Android Chrome emulation at two pixel
// ratios, plus system text scaling (125/150/200%), forced colors and reduced motion. One page load per route, then
// the viewport is resized live, so this also proves nothing breaks while the window changes size.
import { devices } from 'playwright-core';
import { audit } from './audit.mjs';

const ANDROID_UA = devices['Pixel 7'].userAgent;
const range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
const WIDTHS = process.env.E2E_DENSE_QUICK ? [620, 880] : range(280, 1100, 40);
const HEIGHTS = [450, 700, 900, 1100];
const PASSES = [
  { tag: 'dpr2.6', dpr: 2.6, widths: WIDTHS, heights: HEIGHTS, scale: 1 },
  { tag: 'dpr3.0', dpr: 3, widths: range(280, 1080, 160), heights: [700, 900], scale: 1 },
  ...[1.25, 1.5, 2].map((scale) => ({
    tag: `text${scale * 100}`,
    dpr: 2.6,
    widths: range(280, 1080, 80),
    heights: [700, 900],
    scale,
  })),
  {
    tag: 'forced-colors',
    dpr: 2.6,
    widths: [360, 720, 1000],
    heights: [700],
    scale: 1,
    media: { forcedColors: 'active', reducedMotion: 'reduce' },
  },
];
const PUBLIC_ROUTES = ['/', '/login'];
const ROUTES = [
  '/school-year',
  '/school-year/new',
  '/2025/dashboard',
  '/2025/users',
  '/2025/users/59',
  '/2025/users/59/edit',
  '/2025/users/59/activities/new',
  '/2025/project-associates',
  '/2025/categories',
  '/2025/school-years',
  '/2025/settings',
];

/** Runs every pass; `report(where, what)` is collected by the caller. Identical findings at many sizes are folded into one line. */
export async function runDense(browser, { base, report }) {
  const folded = new Map();
  const note = (route, tag, w, h, issue) => {
    const key = `${tag} ${route}: ${issue.replace(/\d+(\.\d+)?/g, '#')}`;
    const entry = folded.get(key) ?? { first: `${w}x${h}`, example: issue, count: 0 };
    entry.count++;
    folded.set(key, entry);
  };
  // E2E_DENSE=1 runs every pass; E2E_DENSE=dpr2.6,text150 only those.
  const wanted = process.env.E2E_DENSE === '1' ? null : process.env.E2E_DENSE.split(',');
  for (const pass of PASSES) {
    if (wanted && !wanted.includes(pass.tag)) continue;
    const context = await browser.newContext({
      userAgent: ANDROID_UA,
      viewport: { width: 412, height: 892 },
      deviceScaleFactor: pass.dpr,
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    if (pass.media) await page.emulateMedia(pass.media);
    page.on('pageerror', (e) => report(`dense/${pass.tag}`, `uncaught: ${e.message}`));
    const sweep = async (route) => {
      await page.goto(`${base}${route}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(500);
      for (const h of pass.heights)
        for (const w of pass.widths) {
          await page.setViewportSize({ width: w, height: h });
          // system text size: the root font is 1.2em of the browser default
          await page.evaluate(
            (s) => (document.documentElement.style.fontSize = s === 1 ? '' : `${19.2 * s}px`),
            pass.scale,
          );
          await page.waitForTimeout(90);
          for (const issue of await page.evaluate(audit)) note(route, pass.tag, w, h, issue);
        }
    };
    for (const route of PUBLIC_ROUTES) await sweep(route);
    await page.goto(`${base}/login`);
    await page.getByRole('button', { name: 'DEMO' }).click();
    await page.waitForURL('**/school-year');
    for (const route of ROUTES) await sweep(route);
    await context.close();
  }
  for (const [key, { first, example, count }] of folded)
    report('dense', `${key} (first at ${first}, ${count} sizes, e.g. ${example})`);
}
