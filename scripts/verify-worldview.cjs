const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');

const origin = process.env.TECHAI8_WORLDVIEW_ORIGIN || 'http://127.0.0.1:8788';
const prototype = process.env.TECHAI8_DESIGN_ORIGIN || 'http://127.0.0.1:8787/ai-first/?page=prompt';
const chrome = process.env.TECHAI8_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const routes = ['/', '/ai-discovery/', '/video/northern-lights/', '/stories/northern-lights/', '/discover/', '/developers/', '/methodology/', '/creator-studio/', '/creator-privacy/'];
const widths = [360, 390, 768, 1024, 1440, 1920];
const legacy = [
  '/en/', '/zh-hant/', '/ja/', '/about/', '/zh-hant/about/', '/ja/about/',
  '/news/openai-gpt4-turbo-update/', '/zh-hant/guides/ai-productivity-workflow/', '/ja/reviews/apple-vision-pro-review/',
  '/channel3/', '/channel3/privacy/', '/sitemap.xml', '/en/sitemap.xml', '/zh-hant/sitemap.xml', '/ja/sitemap.xml',
];

async function verifyPrompt(page, url) {
  const requests = [];
  const capture = (request) => requests.push(request.url());
  page.on('request', capture);
  const { origin: pageOrigin } = new URL(url);
  await page.goto(url);
  const request = page.getByLabel('What kind of video would you like right now?');
  const create = page.getByRole('button', { name: 'Create Prompt', exact: true });
  const copy = page.getByRole('button', { name: 'Copy Prompt' });
  const clear = page.getByRole('button', { name: 'Start Again' });
  const output = page.getByLabel('Edit your prompt');
  const options = page.locator('details.preferences > summary');
  const scene = page.getByLabel('Scene', { exact: true });
  assert.equal(await page.getByLabel('Prompt language').count(), 0);
  await request.waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.ok(requests.every(url => url.startsWith(`${pageOrigin}/`)), 'Prompt made an external request');
  requests.length = 0;

  assert.equal(await copy.isDisabled(), true);
  await create.click();
  assert.equal(await request.evaluate(element => element === document.activeElement), true);
  assert.match(await page.locator('[data-input-status]').textContent(), /at least one preference/);

  await request.fill('Calm rain while I read');
  await create.focus();
  await page.keyboard.press('Enter');
  assert.equal(await output.evaluate(element => element === document.activeElement), true);
  assert.match(await output.inputValue(), /Calm rain while I read/);
  assert.match(await output.inputValue(), /Search only the public TECHAI8 WORLDVIEW collection/);
  assert.match(await output.inputValue(), /ask me for the direct Video Passport URL/);
  assert.match(await output.inputValue(), /return zero matches/i);

  await clear.click();
  await options.click();
  await scene.selectOption('scene.study_work');
  await create.click();
  assert.match(await output.inputValue(), /Study & Work \(scene.study_work\)/);
  assert.match(await output.inputValue(), /Duration: No preference specified/);

  await request.fill('需要安静的自然背景');
  await page.getByLabel('Sound preference').selectOption('nature');
  await page.getByLabel('Visual movement').selectOption('minimal');
  await page.getByLabel('Duration').fill('45–90 minutes');
  await page.getByLabel('Viewing device').selectOption('large-screen');
  await page.getByLabel('Other preferences').fill('No flashing lights');
  await page.getByRole('radio', { name: 'Compare across the open web' }).check();
  await create.click();
  const combined = await output.inputValue();
  for (const phrase of ['需要安静的自然背景', 'Study & Work (scene.study_work)', 'Nature sounds', 'Minimal movement', '45–90 minutes', 'TV / Large screen', 'No flashing lights', 'no preference for WORLDVIEW']) assert.ok(combined.includes(phrase), phrase);
  assert.match(combined, /^Help me find a slow video to watch/);

  await request.fill('ゆっくりした自然映像');
  await create.click();
  assert.match(await output.inputValue(), /What I want: ゆっくりした自然映像/);

  await output.fill('My edited prompt');
  await copy.click();
  await page.getByRole('status').filter({ hasText: 'Prompt copied' }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'My edited prompt');

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new DOMException('Denied', 'NotAllowedError'); } },
    });
  });
  await copy.click();
  await page.getByRole('status').filter({ hasText: 'Clipboard unavailable' }).waitFor();
  assert.equal(await output.evaluate(element => element.value.slice(element.selectionStart, element.selectionEnd)), 'My edited prompt');
  await clear.focus();
  await page.keyboard.press('Space');
  assert.equal(await output.inputValue(), '');
  assert.equal(await request.inputValue(), '');
  assert.equal(await scene.inputValue(), '');
  assert.equal(await copy.isDisabled(), true);
  assert.equal(await page.getByRole('radio', { name: 'Find within WORLDVIEW' }).isChecked(), true);
  assert.deepEqual(requests, [], 'Prompt interaction made a request');
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
  assert.deepEqual(await page.context().cookies(), []);
  page.off('request', capture);
}

async function verifyPublicRecord(page) {
  await page.goto(`${origin}/video/northern-lights/`);
  const alternate = await page.locator('link[rel=alternate][type="application/json"]').getAttribute('href');
  const jsonResponse = await page.request.get(new URL(alternate, origin).href);
  assert.ok(jsonResponse.ok());
  assert.match(jsonResponse.headers()['content-type'], /application\/json/);
  const record = await jsonResponse.json();
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), record.canonical_url);
  assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), record.title);
  assert.equal(await page.getByRole('link', { name: 'Watch on YouTube' }).getAttribute('href'), record.source_video_url);
  assert.equal(await page.locator('[data-dimension]').count(), 8);
  for (const [id, dimension] of Object.entries(record.dimensions)) {
    const section = page.locator(`[data-dimension="${id}"]`);
    assert.equal(await section.getAttribute('data-status'), dimension.status);
    assert.ok((await section.textContent()).includes(dimension.summary));
    assert.ok(dimension.limitations.every(value => value.length));
    for (const limitation of dimension.limitations) assert.ok((await section.textContent()).includes(limitation));
  }
  for (const evidence of record.evidence) {
    const section = page.locator(`#${evidence.id}`);
    assert.ok((await section.textContent()).includes(evidence.observation));
    assert.ok((await section.textContent()).includes(evidence.source.label));
    assert.equal(await section.getByRole('link', { name: evidence.source.label }).getAttribute('href'), evidence.source.url);
  }
  for (const disclosure of Object.values(record.disclosures)) assert.equal(await page.getByText(disclosure, { exact: true }).count(), 1);
  await page.getByRole('link', { name: 'Read the sample Creator Story' }).click();
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), record.creator_story.canonical_url);
  assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), record.creator_story.title);
  assert.equal(await page.getByText(record.creator_story.body, { exact: true }).count(), 1);
  await page.getByRole('link', { name: 'Read the Video Passport' }).click();
  assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), record.title);
}

async function verifyLayout(page, routesToCheck) {
  const axeFile = process.env.TECHAI8_AXE || require.resolve('axe-core/axe.min.js');
  for (const [index, url] of routesToCheck.entries()) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(url);
      assert.ok(response.ok(), url);
      if (url === prototype) await page.locator('[data-discovery-prompt]').waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('h1').count(), 1, url);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
      assert.equal(await page.locator('[hreflang]').count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${url} overflows at ${width}`);
      if ([390, 1440].includes(width)) {
        await page.addScriptTag({ path: axeFile });
        const violations = await page.evaluate(async () => {
          const result = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
          return result.violations.map(item => ({ id: item.id, targets: item.nodes.map(node => node.target) }));
        });
        assert.deepEqual(violations, [], `${url} at ${width}px`);
      }
      if (process.env.TECHAI8_SCREENSHOTS && [0, 1, 2].includes(index) && [390, 1440].includes(width)) {
        const sharp = require('sharp');
        const dir = process.env.TECHAI8_SCREENSHOTS;
        await fs.mkdir(dir, { recursive: true });
        await sharp(await page.screenshot()).webp({ quality: 87 }).toFile(path.join(dir, `${['home', 'prompt', 'passport'][index]}-${width}.webp`));
      }
    }
    await page.setViewportSize({ width: 720, height: 900 });
    await page.goto(url);
    await page.addStyleTag({ content: 'html { font-size: 200%; }' });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${url} overflows at 200% text size`);
  }
  console.log(`${routesToCheck.length * widths.length} responsive, ${routesToCheck.length * 2} WCAG A/AA axe, ${routesToCheck.length} text-size checks passed.`);
}

async function verifyConfiguredStudio(browser, studioOrigin) {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  try {
    const errors = [];
    let providerRequests = 0;
    page.on('pageerror', error => errors.push(error.message));
    // The UI fixture exercises the unauthenticated screens without an Auth request.
    await page.route('https://**/*', route => {
      if (route.request().url().startsWith('https://challenges.cloudflare.com/')) {
        return route.fulfill({ contentType: 'text/javascript',
          body: 'window.turnstile={ready:f=>f(),render:()=>1,remove:()=>{},reset:()=>{}};' });
      }
      providerRequests++;
      return route.abort();
    });
    assert.equal((await page.goto(new URL('/creator-studio/', studioOrigin).href)).status(), 200);
    await page.getByRole('heading', { name: 'Sign in', exact: true }).waitFor();
    await page.getByRole('link', { name: 'Create an account' }).click();
    await page.getByRole('heading', { name: 'Create an account' }).waitFor();
    assert.equal(await page.getByLabel('Password').getAttribute('minlength'), '12');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.addScriptTag({ path: process.env.TECHAI8_AXE || require.resolve('axe-core/axe.min.js') });
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
      return result.violations.map(({ id }) => id);
    });
    assert.deepEqual(violations, []);
    await page.getByRole('link', { name: 'Sign in', exact: true }).click();
    await page.getByRole('link', { name: 'Forgot your password?' }).click();
    await page.getByRole('button', { name: 'Send reset link' }).waitFor();
    assert.deepEqual(errors, []);
    assert.equal(providerRequests, 0);
    console.log('Configured Studio sign-in, sign-up and reset views passed at 390px, including axe.');
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: chrome });
  try {
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${response.url()}`); });
    await verifyLayout(page, [...routes.map(route => `${origin}${route}`), prototype]);
    for (const route of legacy) {
      const response = await page.request.get(`${origin}${route}`, { maxRedirects: 0 });
      assert.equal(response.status(), 200, route);
      assert.doesNotMatch(await response.text(), /pagead2\.googlesyndication|googletagmanager\.com\/gtag/);
    }
    for (const route of ['/post/welcome/', '/post/chatgpt-tips/', '/post/machine-learning-basics/', '/post/ai-image-generation-guide/', '/ja/ai-discovery/', '/zh-hant/ai-discovery/']) {
      assert.equal((await page.request.get(`${origin}${route}`)).status(), 404, route);
    }
    assert.match(await (await page.request.get(`${origin}/robots.txt`)).text(), /^Disallow: \/$/m);
    const sitemap = await (await page.request.get(`${origin}/en/sitemap.xml`)).text();
    assert.match(sitemap, /\/video\/northern-lights\//);
    await page.goto(`${origin}/`);
    await page.keyboard.press('Tab');
    assert.equal(await page.getByRole('link', { name: 'Skip to content' }).evaluate(link => link === document.activeElement), true);
    await page.keyboard.press('Enter');
    assert.match(page.url(), /#main$/);
    await page.getByRole('link', { name: 'Create My AI Discovery Prompt', exact: true }).click();
    assert.ok(page.url().endsWith('/ai-discovery/'));
    await verifyPublicRecord(page);
    await verifyPrompt(page, `${origin}/ai-discovery/`);
    await verifyPrompt(page, prototype);
    assert.deepEqual(errors, []);
    if (process.env.TECHAI8_STUDIO_FIXTURE_ORIGIN) {
      await verifyConfiguredStudio(browser, process.env.TECHAI8_STUDIO_FIXTURE_ORIGIN);
    }
    console.log(`Prompt interaction passed in Hugo and standalone review. Passport/Story parity, ${legacy.length} legacy and sitemap routes, 6 expected 404s and preview isolation passed.`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
