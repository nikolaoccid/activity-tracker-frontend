#!/usr/bin/env node
// End-to-end smoke run against a real backend, driven through the UI with Playwright (Chromium).
//
//   BACKEND_URL=http://127.0.0.1:3000 E2E_EMAIL=... E2E_PASSWORD=... npm run e2e
//
// Builds the app (VITE_API_URL=/api, demo login on), serves it with an /api proxy to BACKEND_URL, then:
//  - logs in with the DEMO button, walks every main screen on a desktop and a phone viewport,
//  - runs the attendance flow (enroll a user on an activity) and checks statistics move,
//  - fails on console errors, uncaught exceptions, failed or 4xx/5xx requests and serious axe-core violations.
// The year chooser must fit its screen without scrolling. Screenshots go to e2e/out/<viewport>-<screen>.png (git-ignored); copy the ones you want into docs/screenshots.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { serveDist } from './serve.mjs';

const root = new URL('..', import.meta.url).pathname;
const out = `${root}e2e/out/`;
const dist = `${out}dist`;
const backend = process.env.BACKEND_URL ?? 'http://127.0.0.1:3000';
const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;
const port = Number(process.env.E2E_PORT ?? 4173);
if (!email || !password) {
  console.error('Set E2E_EMAIL and E2E_PASSWORD (the seeded demo user).');
  process.exit(2);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

if (!process.env.E2E_SKIP_BUILD) {
  execFileSync('npx', ['vite', 'build', '--outDir', dist, '--emptyOutDir'], {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      VITE_API_URL: '/api',
      VITE_I18N_DEFAULT_LOCALE: 'en',
      VITE_HIDE_LANGUAGE_PICKER: 'false',
      VITE_DEMO_MODE: 'true',
      VITE_DEMO_EMAIL: email,
      VITE_DEMO_PASSWORD: password,
    },
  });
}

const server = await serveDist({ dist, port, backend });
const base = `http://127.0.0.1:${port}`;
const axeSource = readFileSync(`${root}node_modules/axe-core/axe.min.js`, 'utf8');

const problems = [];
const notes = [];
const problem = (where, what) => problems.push(`${where}: ${what}`);

async function newSession(browser, viewport, label) {
  const context = await browser.newContext({ viewport, isMobile: label === 'mobile' });
  const page = await context.newPage();
  // screenshots end up in the README and on the landing page: keep the floating language switch out of them
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = '[title="Change language"] { visibility: hidden; }';
      document.head.appendChild(style);
    });
  });
  page.on(
    'console',
    (msg) =>
      msg.type() === 'error' && !/status of 401/.test(msg.text()) && problem(label, `console error: ${msg.text()}`),
  );
  page.on('pageerror', (error) => problem(label, `uncaught: ${error.message}`));
  page.on(
    'requestfailed',
    (req) =>
      req.failure()?.errorText !== 'net::ERR_ABORTED' && problem(label, `request failed: ${req.method()} ${req.url()}`),
  );
  page.on('response', (res) => {
    const url = new URL(res.url());
    const expectedAnonymousProbe = res.status() === 401 && url.pathname.endsWith('/users/me');
    if (res.status() >= 400 && !expectedAnonymousProbe)
      problem(label, `HTTP ${res.status()} ${res.request().method()} ${url.pathname}`);
  });
  return { context, page };
}

async function login(page) {
  await page.goto(`${base}/login`);
  await page.getByRole('button', { name: 'DEMO' }).click();
  await page.waitForURL('**/school-year');
}

async function shot(page, label, name, { axe = true, fits = false } = {}) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1800); // let chart animations finish
  await page.screenshot({ path: `${out}${label}-${name}.png`, fullPage: true });
  // a page wider than the viewport means something is clipped or needs sideways scrolling
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) problem(`${label}/${name}`, `horizontal overflow of ${overflow}px`);
  // a short page (the year chooser) must not scroll when its content fits the screen
  const spill = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  if (fits && spill > 1) problem(`${label}/${name}`, `scrolls ${spill}px although the content fits`);
  if (!axe) return;
  await page.evaluate(axeSource);
  const result = await page.evaluate(() => window.axe.run(document, { resultTypes: ['violations'] }));
  for (const v of result.violations) {
    const where = v.nodes
      .slice(0, 3)
      .map((n) => `${n.target.join(' ')} [${(n.any[0]?.message ?? n.failureSummary ?? '').slice(0, 140)}]`)
      .join(' | ');
    const line = `${v.id} (${v.impact}) on ${v.nodes.length} node(s): ${v.help} ${where}`;
    if (v.impact === 'critical' || v.impact === 'serious') problem(`${label}/${name}`, `a11y ${line}`);
    else notes.push(`${label}/${name}: a11y ${line}`);
  }
}

async function walk(page, label) {
  await page.goto(base);
  await shot(page, label, '01-landing');
  // the FAQ shows its questions (not answers twice) and nothing on the landing page says "child"
  await page.getByText('What is Activity Tracker?', { exact: true }).waitFor();
  // landing screenshots carry a content hash in their URL: cached for long, fresh after every redeploy that changes them
  const images = await page.locator('main img').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('src')));
  const unhashed = images.filter((src) => !/\/assets\/[\w-]+-[0-9a-f]{8}\.png$/.test(src ?? ''));
  if (images.length === 0 || unhashed.length > 0)
    problem(`${label}/01-landing`, `landing images without a content hash: ${unhashed.join(', ') || 'none found'}`);
  const wording = await page.locator('main').innerText();
  if (/\bchild(ren)?\b/i.test(wording)) problem(`${label}/01-landing`, 'the landing page still says "child"');
  await page.goto(`${base}/login`);
  await shot(page, label, '02-login');
  // the disabled Log in button (empty fields) must stay readable: its text against its own background
  const contrast = await page.getByRole('button', { name: 'Log in' }).evaluate((button) => {
    const channels = (value) =>
      value
        .match(/\d+(\.\d+)?/g)
        .slice(0, 3)
        .map(Number);
    const luminance = ([r, g, b]) =>
      [r, g, b]
        .map((c) => c / 255)
        .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
        .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
    const style = getComputedStyle(button);
    const [a, b] = [luminance(channels(style.color)), luminance(channels(style.backgroundColor))].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
  });
  if (contrast < 3)
    problem(`${label}/02-login`, `the disabled Log in text is hard to read (contrast ${contrast.toFixed(1)})`);
  // the login has no global border-box: a field wider than the viewport minus its card padding means it pokes out
  const viewportWidth = page.viewportSize().width;
  for (const locator of [
    page.getByRole('button', { name: 'DEMO' }),
    page.getByPlaceholder('Email'),
    page.getByPlaceholder('Password'),
  ]) {
    const box = await locator.boundingBox();
    if (!box || box.x < 16 || box.x + box.width > viewportWidth - 16)
      problem(`${label}/02-login`, `a login control pokes out of its card (x ${box?.x}, width ${box?.width})`);
  }
  await login(page);
  await page
    .getByRole('link', { name: /\d{4} \/ \d{4}/ })
    .first()
    .waitFor();
  await shot(page, label, '02b-choose-year', { fits: true });
  await page
    .getByRole('link', { name: /\d{4} \/ \d{4}/ })
    .first()
    .click();
  await page.waitForURL('**/dashboard');
  const year = new URL(page.url()).pathname.split('/')[1];
  await page
    .getByText(/Total project associates|Estimated project value/)
    .first()
    .waitFor();
  await shot(page, label, '03-dashboard');
  // the demo shows the floating language switch, so the menu has no Settings entry (it would repeat the switch)
  if (label === 'desktop' && (await page.getByRole('link', { name: 'Settings', exact: true }).count()) > 0)
    problem(`${label}/03-dashboard`, 'the menu offers Settings next to the language switch');
  if (label === 'mobile') {
    const menu = page.getByRole('button', { name: 'Menu' });
    await menu.click();
    await page.screenshot({ path: `${out}mobile-03b-menu-open.png` });
    await menu.click();
  }
  for (const tab of ['Users statistics', 'Associates statistics']) {
    await page.getByText(tab, { exact: true }).first().click();
    await shot(page, label, `03-dashboard-${tab.split(' ')[0].toLowerCase()}`);
  }

  await page.goto(`${base}/${year}/users`);
  await page.getByRole('table').waitFor();
  await shot(page, label, '04-users');
  if (label === 'mobile') {
    // stacked toolbar: filter, search and both buttons have the same width
    const widths = await Promise.all(
      [
        page.locator('#user-select'),
        page.getByPlaceholder('Search'),
        page.getByRole('button', { name: 'Re-enrol returning users' }),
        page.getByRole('button', { name: /^Add user/ }),
      ].map(async (control) => Math.round((await control.boundingBox())?.width ?? 0)),
    );
    if (Math.max(...widths) - Math.min(...widths) > 1)
      problem(`${label}/04-users`, `toolbar controls differ in width: ${widths.join(', ')}`);
  }
  await page.getByRole('table').getByRole('link').first().click();
  await page.getByRole('heading', { name: /^Activities/ }).waitFor();
  await shot(page, label, '05-user-page');
  // the landing page uses this one: the screen's top, above the Details card
  await page.screenshot({ path: `${out}${label}-05-user-page-top.png` });
  await page.getByRole('button', { name: 'Edit details' }).click();
  await page.getByRole('button', { name: 'Confirm' }).waitFor();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}${label}-05c-edit-user.png` });
  await page.getByRole('button', { name: 'Close' }).first().click();

  await page.goto(`${base}/${year}/project-associates`);
  await page.getByRole('table').waitFor();
  await shot(page, label, '06-associates');
  await page.getByRole('table').getByRole('link').first().click();
  await page.getByRole('heading', { name: /^Activities/ }).waitFor();
  await shot(page, label, '07-associate-profile');
  for (const [button, sheet] of [
    ['Edit details', 'Confirm'],
    ['Add activity', 'Confirm'],
  ]) {
    await page.getByRole('button', { name: button }).click();
    await page.getByRole('button', { name: sheet }).waitFor();
    await page.getByRole('button', { name: 'Close' }).first().click();
    await page.getByRole('heading', { name: /^Activities/ }).waitFor();
  }

  await page.goto(`${base}/${year}/categories`);
  await page.getByRole('table').waitFor();
  await shot(page, label, '08-categories');
  await page.goto(`${base}/${year}/school-years`);
  await page.getByRole('table').waitFor();
  await shot(page, label, '09-school-years');
  await page.goto(`${base}/${year}/settings`);
  await shot(page, label, '10-settings');
  await page.goto(`${base}/${year}/statistics`);
  await page.getByText('Users statistics').first().waitFor();
  await shot(page, label, '11-statistics-legacy');
  // the estimated project value and its euro sign stay on one line
  const value = await page
    .getByText(/^\d+\s*€$/)
    .first()
    .boundingBox();
  if (!value || value.height > 70)
    problem(`${label}/11-statistics-legacy`, `the project value wraps (height ${value?.height})`);
  return year;
}

// A tab opened before a deploy asks for files the new release no longer has: the app must reload itself, not show an error.
async function staleRelease(browser) {
  // no error listeners here: the 404 below is the point of the test
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(`${base}/login`);
  await page.getByRole('button', { name: 'DEMO' }).waitFor();
  let dropped = false;
  await page.route(/\/assets\/.*\.js$/, (route) => {
    if (dropped) return route.continue();
    dropped = true;
    return route.fulfill({ status: 404, body: 'gone' });
  });
  await page.getByRole('button', { name: 'DEMO' }).click();
  await page
    .getByRole('link', { name: /\d{4} \/ \d{4}/ })
    .first()
    .waitFor();
  if (!dropped) problem('stale', 'the test did not drop a chunk');
  await context.close();
}

// Re-enrolment: returning children from last year are enrolled in one go, with a shared activity.
async function reenrolment(page, year, label) {
  await page.goto(`${base}/${Number(year) - 1}/users/reenrol`);
  await page.getByText('There is no previous school year to re-enrol from.').waitFor();
  await page.goto(`${base}/${year}/users/reenrol`);
  await page.getByRole('heading', { name: 'Who is coming back?' }).waitFor();
  await page.waitForLoadState('networkidle');
  const boxes = page.getByRole('checkbox');
  if ((await boxes.count()) === 0) {
    notes.push('re-enrolment: nobody left to re-enrol on the demo data');
    return;
  }
  await boxes.first().check();
  await page.screenshot({ path: `${out}${label}-14-reenrol-children.png`, fullPage: true });
  await page.getByRole('button', { name: /^Next \(1\)/ }).click();
  await page.getByRole('heading', { name: 'Add activities?' }).waitFor();
  await page
    .getByRole('checkbox')
    .nth((await boxes.count()) - 1)
    .check()
    .catch(() => undefined);
  await page.screenshot({ path: `${out}${label}-14-reenrol.png`, fullPage: true });
  await page.getByRole('button', { name: /^Enrol selected \(1\)/ }).click();
  await page.waitForURL(`${base}/${year}/users`);
  notes.push('re-enrolment: one returning child enrolled');
}

async function createChild(page, year, name) {
  await page.goto(`${base}/${year}/users/new`);
  await page.getByRole('heading', { name: 'Who is the user?' }).waitFor();
  await page.getByLabel('Guardian name').fill('Wizard');
  await page.getByLabel('Guardian surname').fill('Guardian');
  await page.getByLabel('Phone number').fill('091 000 0000');
  await page.getByLabel(/personal identification number/i).fill(String(Date.now()).slice(-11));
  await page.getByLabel(/^First name/).fill(name);
  await page.getByLabel(/^Last name/).fill('Child');
  await page.getByLabel('Gender').selectOption('female');
  await page.getByLabel('Date of birth').fill('2015-05-05');
  await page.getByLabel('Address').fill('Test street 1');
  await page.getByLabel('City').fill('Split');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('heading', { name: 'Enrol on the school year' }).waitFor();
  return new URL(page.url()).pathname.split('/')[3];
}

// Enrolling a child without any activity is a normal outcome: "Enrol and finish" ends on the child's page.
async function enrolOnly(page, year, label) {
  const id = await createChild(page, year, 'EnrolOnly');
  await page.goto(`${base}/${year}/users/${id}`);
  await page.getByRole('heading', { name: 'EnrolOnly Child' }).first().waitFor();
  await page
    .getByText(/^Not enrolled in/)
    .first()
    .waitFor();
  await page.screenshot({ path: `${out}${label}-15-user-not-enrolled.png`, fullPage: true });
  await page.getByRole('button', { name: /^Enrol in/ }).click();
  await page.getByRole('heading', { name: 'Enrol on the school year' }).waitFor();
  await page.getByLabel('User source system').selectOption({ index: 1 });
  await page.getByLabel('Enrollment basis').selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Enrol and finish' }).click();
  await page.getByText('No activities yet').waitFor();
  await page.screenshot({ path: `${out}${label}-16-user-enrolled-no-activities.png`, fullPage: true });
}

// The enrolment wizard: a new child goes through all four steps; statistics must move and the page must show the result.
async function enrolmentWizard(page, year, label) {
  const readTotal = async () => {
    await page.goto(`${base}/${year}/dashboard`);
    await page.getByText('Total activities').first().waitFor();
    return page.locator('body').innerText();
  };
  const before = await readTotal();
  const footerTops = [];
  const step = async (name) => {
    const bar = await page
      .getByRole('button', { name: /^(Back|Cancel)$/ })
      .first()
      .boundingBox();
    if (bar) footerTops.push(Math.round(bar.y));
    await page.screenshot({ path: `${out}${label}-12-wizard-${name}.png`, fullPage: true });
    await page.screenshot({ path: `${out}${label}-12-wizard-${name}-viewport.png` });
  };

  await page.goto(`${base}/${year}/users/new`);
  await page.getByRole('heading', { name: 'Who is the user?' }).waitFor();
  await page.getByLabel('Guardian name').fill('Wizard');
  await page.getByLabel('Guardian surname').fill('Guardian');
  await page.getByLabel('Phone number').fill('091 000 0000');
  await page.getByLabel(/personal identification number/i).fill(String(Date.now()).slice(-11));
  await page.getByLabel(/^First name/).fill('Walkthrough');
  await page.getByLabel(/^Last name/).fill('Child');
  await page.getByLabel('Gender').selectOption('female');
  await page.getByLabel('Date of birth').fill('2015-05-05');
  await page.getByLabel('Address').fill('Test street 1');
  await page.getByLabel('City').fill('Split');
  await step('1-details');
  if ((await page.getByTitle('Change language').count()) > 0)
    problem(`${label}/wizard`, 'the language switch floats over the step flow');
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('heading', { name: 'Enrol on the school year' }).waitFor();
  await page.getByLabel('User source system').selectOption({ index: 1 });
  await page.getByLabel('Enrollment basis').selectOption({ index: 1 });
  await step('2-enroll');
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('heading', { name: 'Choose activities' }).waitFor();
  await page.getByRole('checkbox').first().check();
  await step('3-activities');
  // the progress stays pinned near the top while the long list scrolls
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(300);
  const progress = await page.getByRole('list', { name: 'Activities' }).first().boundingBox();
  if (!progress || progress.y < -1 || progress.y > 200)
    problem(`${label}/wizard`, 'the step progress scrolled out of view');
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.getByRole('heading', { name: 'When and for how much?' }).waitFor();
  await step('3b-details');
  await page.getByRole('button', { name: /^Add 1 and continue/ }).click();

  await page.getByRole('heading', { name: 'Equipment requests' }).waitFor();
  await page.getByLabel('Title').fill('Football boots');
  await page.getByLabel('Description').fill('Size 36');
  await page.getByLabel('Price per unit').fill('45');
  await page.getByLabel('Store').fill('Sport shop');
  await page.getByRole('button', { name: 'Add request' }).click();
  await page.getByText('Requests added').waitFor();
  await step('4-requests');
  // the step buttons stay where the thumb expects them on every step
  if (Math.max(...footerTops) - Math.min(...footerTops) > 1)
    problem(`${label}/wizard`, `the footer buttons move between steps: ${footerTops.join(', ')}`);
  await page.getByRole('button', { name: 'Finish' }).click();

  await page.getByRole('heading', { name: 'Walkthrough Child' }).first().waitFor();
  await page.getByText('Football boots').waitFor();
  await page.screenshot({ path: `${out}${label}-13-user-page-after-wizard.png`, fullPage: true });
  const after = await readTotal();
  notes.push(`statistics changed after the wizard: ${before !== after}`);
}

// Some browsers and extensions make window.scrollTo return a value; an effect that returned it crashed the activities step.
async function scrollToReturnsValue(browser, year) {
  const { context, page } = await newSession(browser, { width: 1280, height: 900 }, 'patched-scroll');
  await page.addInitScript(() => {
    const original = window.scrollTo.bind(window);
    window.scrollTo = (...args) => {
      original(...args);
      return Promise.resolve();
    };
  });
  await login(page);
  await createChild(page, year, 'PatchedScroll');
  await page.getByLabel('User source system').selectOption({ index: 1 });
  await page.getByLabel('Enrollment basis').selectOption({ index: 1 });
  await page.getByRole('button', { name: 'Next: activities' }).click();
  await page.getByRole('heading', { name: 'Choose activities' }).waitFor();
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.waitForTimeout(800);
  if ((await page.getByText('Something went wrong').count()) > 0)
    problem('patched-scroll/wizard', 'the page crashed when scrollTo returns a value');
  await context.close();
}

// Landscape phone: the side menu is shorter than the screen and must end with rounded corners.
async function landscapePhone(browser) {
  const { context, page } = await newSession(browser, { width: 844, height: 390 }, 'landscape');
  await login(page);
  await page
    .getByRole('link', { name: /\d{4} \/ \d{4}/ })
    .first()
    .click();
  await page.waitForURL('**/dashboard');
  const radius = await page
    .getByRole('navigation', { name: 'Main navigation' })
    .evaluate((nav) => getComputedStyle(nav).borderBottomRightRadius);
  await page.screenshot({ path: `${out}landscape-03-dashboard.png` });
  if (parseInt(radius) < 8) problem('landscape/dashboard', `the menu ends square (radius ${radius})`);
  await context.close();
}

// Tablet width: stat cards sit two to a row, and the category table keeps its first column while it scrolls sideways.
async function tabletDashboard(browser) {
  const { context, page } = await newSession(browser, { width: 820, height: 1100 }, 'tablet');
  await login(page);
  await page
    .getByRole('link', { name: /\d{4} \/ \d{4}/ })
    .first()
    .click();
  await page.getByText('Estimated project value').first().waitFor();
  const [first, second] = await Promise.all(
    ['Estimated project value', 'Real project costs'].map((text) =>
      page.getByText(text, { exact: true }).first().boundingBox(),
    ),
  );
  if (!first || !second || Math.abs(first.y - second.y) > 2 || first.x === second.x)
    problem('tablet/dashboard', 'the stat cards are not two to a row');
  await page.screenshot({ path: `${out}tablet-03-dashboard.png`, fullPage: true });
  await page.getByText('Associates statistics', { exact: true }).first().click();
  await page.locator('th:visible').filter({ hasText: 'Associates in category' }).first().waitFor();
  const frozen = await page.evaluate(() => {
    const table = [...document.querySelectorAll('table')].find((t) => t.offsetParent !== null && t.querySelector('th'));
    const box = table?.parentElement;
    if (!table || !box) return 'no table';
    box.scrollLeft = box.scrollWidth;
    const cell = table.querySelector('tbody td:first-of-type');
    const visible = cell.getBoundingClientRect().left - box.getBoundingClientRect().left;
    return box.scrollWidth > box.clientWidth
      ? visible < 4
        ? 'ok'
        : `first column scrolled away (${Math.round(visible)})`
      : 'no overflow';
  });
  if (!['ok', 'no overflow'].includes(frozen)) problem('tablet/dashboard', frozen);
  notes.push(`tablet dashboard: category table first column: ${frozen}`);
  await page.screenshot({ path: `${out}tablet-03-dashboard-scrolled.png` });
  await context.close();
}

const browser = await chromium.launch();
try {
  const desktop = await newSession(browser, { width: 1440, height: 900 }, 'desktop');
  desktop.page.setDefaultTimeout(15000);
  const year = await walk(desktop.page, 'desktop');
  await enrolmentWizard(desktop.page, year, 'desktop');
  await enrolOnly(desktop.page, year, 'desktop');
  await reenrolment(desktop.page, year, 'desktop');
  await desktop.page.goto(`${base}/logout`);
  await desktop.page.waitForURL(`${base}/`);
  await desktop.page.goto(`${base}/${year}/users`);
  const landingLink = desktop.page.getByRole('link', { name: /Try for free|Admin portal/ });
  await landingLink.waitFor().catch(() => problem('desktop', 'signed-out user was not sent back to the landing page'));

  await staleRelease(browser);
  await tabletDashboard(browser);
  await landscapePhone(browser);
  await scrollToReturnsValue(browser, year);

  const phone = await newSession(browser, { width: 390, height: 844 }, 'mobile');
  const phoneYear = await walk(phone.page, 'mobile');
  await enrolmentWizard(phone.page, phoneYear, 'mobile');
} catch (error) {
  problem('run', String(error).split('\n').slice(0, 4).join(' '));
} finally {
  await browser.close();
  server.close();
}

notes.forEach((n) => console.log(`note  ${n}`));
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  [...new Set(problems)].forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}
console.log(`\nsmoke ok: screenshots in ${out}`);
