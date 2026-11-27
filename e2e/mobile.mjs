#!/usr/bin/env node
// Mobile layout audit: every route, every viewport, touch emulation, against the real backend.
//
//   E2E_EMAIL=... E2E_PASSWORD=... BACKEND_URL=http://127.0.0.1:3010 npm run e2e:mobile
//
// Per screen and viewport it checks: no horizontal page scroll, nothing wider than the viewport, no clipped text,
// no text under 12px, inputs at 16px or more (iOS zoom), tap targets of 44px or more, sheets that scroll
// vertically only. Screenshots go to e2e/out/mobile/<viewport>/ (git-ignored); problems fail the run.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { chromium, devices } from 'playwright-core';
import { serveDist } from './serve.mjs';

const root = new URL('..', import.meta.url).pathname;
const out = `${root}e2e/out/mobile/`;
const dist = `${root}e2e/out/mobile-dist`;
const backend = process.env.BACKEND_URL ?? 'http://127.0.0.1:3010';
const { E2E_EMAIL: email, E2E_PASSWORD: password } = process.env;
if (!email || !password) {
  console.error('Set E2E_EMAIL and E2E_PASSWORD.');
  process.exit(2);
}
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
if (!process.env.E2E_SKIP_BUILD) {
  execFileSync('npx', ['vite', 'build', '--outDir', dist, '--emptyOutDir'], {
    cwd: root,
    stdio: 'ignore',
    env: {
      ...process.env,
      VITE_API_URL: '/api',
      VITE_DEMO_MODE: 'true',
      VITE_DEMO_EMAIL: email,
      VITE_DEMO_PASSWORD: password,
    },
  });
}
const port = 4192;
const server = await serveDist({ dist, port, backend });
const base = `http://127.0.0.1:${port}`;

const touch = (width, height, extra = {}) => ({
  viewport: { width, height },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
  ...extra,
});
const VIEWPORTS = {
  w320: touch(320, 640),
  w360: touch(360, 740),
  w390: touch(390, 844),
  w430: touch(430, 932),
  w768: touch(768, 1024),
  iphone13: { ...devices['iPhone 13'] },
};
const only = process.env.E2E_VIEWPORTS?.split(',');

const problems = [];
const report = (where, what) => problems.push(`${where}: ${what}`);

/** Runs inside the page. Returns human-readable layout problems for what is currently visible. */
function audit() {
  const found = [];
  const vw = document.documentElement.clientWidth;
  const label = (el) =>
    `${el.tagName.toLowerCase()}${
      el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''
    }[${(el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 24)}]`;
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const scrollableAncestor = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth) return true;
    }
    return false;
  };
  const fixedAncestor = (el) => {
    for (let p = el; p; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true;
    return false;
  };
  if (document.documentElement.scrollWidth > vw + 1)
    found.push(`page scrolls sideways (${document.documentElement.scrollWidth} > ${vw})`);
  const seen = new Set();
  const add = (kind, el, extra = '') => {
    const key = kind + label(el);
    if (!seen.has(key)) seen.add(key), found.push(`${kind}: ${label(el)} ${extra}`.trim());
  };
  // With a sheet open only the sheet counts: the page behind it is covered and not reachable.
  const scope = document.querySelector('[role=dialog]') ?? document.body;
  for (const el of scope.querySelectorAll('*')) {
    if (!visible(el) || el.closest('svg') || el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    if ((r.right > vw + 1 || r.left < -1) && !scrollableAncestor(el) && !fixedAncestor(el))
      add('outside viewport', el, `${Math.round(r.left)}..${Math.round(r.right)}`);
    const clipBox = el.closest('[data-sheet-body]')?.getBoundingClientRect();
    if (clipBox && !scrollableAncestor(el) && (r.right > clipBox.right + 1 || r.left < clipBox.left - 1))
      add('clipped by the sheet', el, `${Math.round(r.left)}..${Math.round(r.right)}`);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      if (parseFloat(s.fontSize) < 12) add('tiny text', el, s.fontSize);
      if (
        el.scrollWidth > el.clientWidth + 1 &&
        s.overflowX !== 'visible' &&
        s.overflowX !== 'auto' &&
        s.overflowX !== 'scroll'
      )
        add('clipped text', el);
    }
    if (
      el.matches('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select, textarea') &&
      parseFloat(s.fontSize) < 16
    )
      add('input font < 16px', el, s.fontSize);
    if (
      el.matches('button, a[href], input:not([type=hidden]), select, textarea, [role=button]') &&
      !el.closest('[hidden]')
    ) {
      const inline = el.matches('a') && getComputedStyle(el).display === 'inline';
      if (!inline && (r.height < 43.5 || r.width < 43.5))
        add('small tap target', el, `${Math.round(r.width)}x${Math.round(r.height)}`);
    }
  }
  const body = document.querySelector('[data-sheet-body]');
  if (body && body.scrollWidth > body.clientWidth + 1)
    found.push(`sheet body scrolls sideways (${body.scrollWidth} > ${body.clientWidth})`);
  return found;
}

/** Runs in the page: contrast of a control's text against what is really behind it, plus visibility. */
function controlStates(selector) {
  const parse = (c) => (c.match(/[\d.]+/g) ?? []).map(Number);
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const backdrop = (el) => {
    for (let p = el; p; p = p.parentElement) {
      const [r, g, b, a = 1] = parse(getComputedStyle(p).backgroundColor);
      if (a > 0.5) return [r, g, b];
    }
    return [255, 255, 255];
  };
  return [...document.querySelectorAll(selector)]
    .filter((el) => el.getClientRects().length > 0 && (el.innerText || '').trim())
    .map((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const fill = s.webkitTextFillColor && s.webkitTextFillColor !== 'currentcolor' ? s.webkitTextFillColor : s.color;
      const [a, b] = [lum(parse(fill).slice(0, 3)), lum(backdrop(el))];
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      return {
        name: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30),
        ratio: Math.round(ratio * 10) / 10,
        visible:
          r.width > 8 && r.height > 8 && s.visibility === 'visible' && Number(s.opacity) > 0.9 && s.display !== 'none',
        box: [Math.round(r.left), Math.round(r.right), Math.round(r.height)],
      };
    });
}

async function checkControls(page, where, selector) {
  for (const state of await page.evaluate(controlStates, selector)) {
    if (!state.visible) report(where, `control not visible: ${state.name} ${state.box}`);
    else if (state.ratio < 4.5) report(where, `control text contrast ${state.ratio}: ${state.name}`);
    if (state.box[0] < -1 || state.box[1] > page.viewportSize().width + 1)
      report(where, `control outside viewport: ${state.name} ${state.box}`);
  }
}

/** The dark bar and the page header must stay put at the top while the page scrolls. */
async function checkStickyBars(page, where) {
  const nav = page.locator('nav[aria-label]').first();
  if (!(await nav.count())) return;
  const { width } = page.viewportSize();
  if (width > 600) return; // the sidebar layout starts above 600px
  const boxes = async () => ({
    nav: await nav.boundingBox(),
    header: await page.locator('main > header, header').first().boundingBox(),
    logo: await nav.getByRole('link').first().boundingBox(),
    menu: await nav.getByRole('button', { name: 'Menu' }).boundingBox(),
  });
  for (const y of [0, 700, 100000]) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
    const b = await boxes();
    if (!b.nav || Math.abs(b.nav.y) > 1)
      report(where, `navigation bar not stuck at the top after scrolling to ${y}: y=${b.nav?.y}`);
    if (!b.header || Math.abs(b.header.y - (b.nav?.height ?? 0)) > 1.5)
      report(where, `page header not stuck under the bar after scrolling to ${y}: y=${b.header?.y}`);
    if (b.nav && b.header && b.nav.height + b.header.height > 124)
      report(where, `sticky stack too tall: ${Math.round(b.nav.height + b.header.height)}px`);
    if (y === 0 && b.logo && Math.abs(b.logo.x + b.logo.width / 2 - width / 2) > 2)
      report(where, `logo not centered: ${Math.round(b.logo.x + b.logo.width / 2)} vs ${width / 2}`);
    if (y === 0 && b.menu && (b.menu.x > 16 || b.menu.width < 43.5 || b.menu.height < 43.5))
      report(where, `menu button not at the left edge or too small: ${JSON.stringify(b.menu)}`);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  const menu = nav.getByRole('button', { name: 'Menu' });
  await menu.click();
  if ((await menu.getAttribute('aria-expanded')) !== 'true') report(where, 'menu button does not report expanded');
  const panel = await page.locator('#main-menu').boundingBox();
  const bar = await nav.boundingBox();
  if (!panel || Math.abs(panel.y - (bar.y + bar.height)) > 2)
    report(where, `menu panel not under the bar: ${panel?.y}`);
  await page.keyboard.press('Escape');
  if ((await menu.getAttribute('aria-expanded')) !== 'false') report(where, 'Escape does not close the menu');
  await menu.click();
  // a tap outside the bar (dispatched on the body so it cannot hit a link underneath)
  await page.evaluate(() => document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
  if ((await menu.getAttribute('aria-expanded')) !== 'false') report(where, 'tap outside does not close the menu');
}

async function check(page, name, dir) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${dir}/${name}.png`, fullPage: true });
  for (const issue of await page.evaluate(audit)) report(`${dir.split('/').pop()}/${name}`, issue);
  await checkControls(
    page,
    `${dir.split('/').pop()}/${name}`,
    '[role=dialog] button, [role=dialog] a, main button, main a, nav a, nav button',
  );
  if (
    !(await page.locator('[data-sheet-body]').count()) &&
    !name.startsWith('dashboard-') &&
    !['landing', 'login', 'choose-school-year', 'create-school-year', 'statistics-legacy'].includes(name)
  ) {
    await checkStickyBars(page, `${dir.split('/').pop()}/${name}`);
  }
  const sheetBody = page.locator('[data-sheet-body]');
  if (await sheetBody.count()) {
    await sheetBody.evaluate((el) => (el.scrollTop = el.scrollHeight));
    await page.screenshot({ path: `${dir}/${name}-sheet-bottom.png` });
    await sheetBody.evaluate((el) => (el.scrollTop = 0));
  }
}

const browser = await chromium.launch();
try {
  for (const [vpName, options] of Object.entries(VIEWPORTS)) {
    if (only && !only.includes(vpName)) continue;
    const dir = `${out}${vpName}`;
    mkdirSync(dir, { recursive: true });
    const context = await browser.newContext(options);
    const page = await context.newPage();
    page.on('pageerror', (e) => report(vpName, `uncaught: ${e.message}`));
    page.on(
      'response',
      (r) => r.status() >= 400 && !r.url().endsWith('/users/me') && report(vpName, `HTTP ${r.status()} ${r.url()}`),
    );
    const visit = async (name, path, prepare) => {
      await page.goto(`${base}${path}`);
      await prepare?.().catch((e) => report(`${vpName}/${name}`, `screen not ready: ${String(e).split('\n')[0]}`));
      await check(page, name, dir);
    };

    await visit('landing', '/');
    await visit('login', '/login');
    await page.getByRole('button', { name: 'DEMO' }).click();
    await page.waitForURL('**/school-year');
    await check(page, 'choose-school-year', dir);
    await visit('create-school-year', '/school-year/new');
    const y = '/2025';
    const ready = (text) => () => page.getByText(text).first().waitFor({ timeout: 8000 });
    await visit('dashboard-overview', `${y}/dashboard`, ready('Total users'));
    for (const tab of ['Users statistics', 'Associates statistics']) {
      await page.getByText(tab, { exact: true }).first().click();
      await check(page, `dashboard-${tab.split(' ')[0].toLowerCase()}`, dir);
    }
    await visit('users', `${y}/users`, () => page.getByRole('table').waitFor());
    await visit('user-new', `${y}/users/new`, ready('Guardian'));
    await visit('user-edit', `${y}/users/59/edit`, ready('Guardian'));
    await visit('user-profile', `${y}/users/59`, ready('Activities'));
    await page.getByRole('button', { name: "Child's details" }).click();
    await page.getByRole('button', { name: "Child's details" }).hover();
    await check(page, 'user-profile-child', dir);
    await page.getByRole('button', { name: "Guardian's details" }).click();
    await check(page, 'user-profile-guardian', dir);
    await visit('user-enroll', `${y}/users/59/enroll`, ready('Enrollment basis'));
    await visit('user-activity-new', `${y}/users/59/activities/new`, () =>
      page.getByRole('dialog').getByRole('row').first().waitFor(),
    );
    await visit('user-profile-activities', `${y}/users/59`, ready('Activities'));
    const activityRow = page.getByRole('dialog').locator('tbody tr td').nth(1);
    await activityRow.click();
    await page.waitForURL(/activities\/\d+/);
    await check(page, 'user-activity', dir);
    const activityUrl = new URL(page.url()).pathname;
    await visit('user-activity-edit', `${activityUrl}/edit`, ready('Status'));
    await visit('request-new', `${activityUrl}/request/new`, ready('Title'));
    await visit('associates', `${y}/project-associates`, () => page.getByRole('table').waitFor());
    await visit('associate-new', `${y}/project-associates/new`, ready('Club'));
    await visit('associate-edit', `${y}/project-associates/10/edit`, ready('Club'));
    await visit('associate-view', `${y}/project-associates/10`, ready('Activities'));
    await visit('associate-activity-new', `${y}/project-associates/10/activities/new`, ready('Activity name'));
    await visit('categories', `${y}/categories`, () => page.getByRole('table').waitFor());
    await visit('category-new', `${y}/categories/new`, ready('Category name'));
    await visit('school-years', `${y}/school-years`, () => page.getByRole('table').waitFor());
    await visit('school-year-new', `${y}/school-years/new`, ready('Confirm'));
    await visit('settings', `${y}/settings`);
    await visit('statistics-legacy', `${y}/statistics`, ready('Users statistics'));
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
writeFileSync(`${out}problems.txt`, [...new Set(problems)].join('\n'));
if (problems.length) {
  console.error(`${new Set(problems).size} problem(s), see e2e/out/mobile/problems.txt`);
  [...new Set(problems)].slice(0, 60).forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}
console.log('mobile audit ok');
