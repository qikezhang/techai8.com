const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const sharp = require('sharp');

const base = process.env.TECHAI8_PREVIEW || 'http://127.0.0.1:8787/';
const widths = [360, 390, 768, 1024, 1440, 1920];
const screens = {
  home: '', passport: '?page=passport', 'passport-northern': '?page=passport&work=northern',
  discover: '?page=discover', 'hidden-gems': '?page=gems', stories: '?page=stories',
  'creator-story': '?page=story', 'creator-profile': '?page=profile', vip: '?page=vip',
  'studio-overview': '?page=studio', 'studio-channel-verification': '?page=studio&stage=channel',
  'studio-submit-locked': '?page=studio&stage=submit', 'studio-submit': '?page=studio&stage=submit&verified=sample',
  'studio-preliminary': '?page=studio&stage=review&mode=free', 'studio-metadata-only': '?page=studio&stage=review&mode=basic',
  'studio-quota-exhausted': '?page=studio&stage=submit&quota=exhausted&verified=sample', 'studio-coupon': '?page=studio&stage=checkout&coupon=sample',
  'coupon-admin': '?page=coupons',
  'studio-proposed-match': '?page=studio&stage=match', 'studio-no-match': '?page=studio&stage=match&match=none',
  'studio-checkout': '?page=studio&stage=checkout', 'studio-production': '?page=studio&stage=production',
  'studio-interview': '?page=studio&stage=interview', 'studio-fact-review': '?page=studio&stage=facts',
  'studio-delivery': '?page=studio&stage=delivery', 'creator-referral': '?page=referral',
  contributor: '?page=contribute', 'contributor-consent': '?page=contribute&task=experience',
  'contributor-status': '?page=contribute&task=submitted', agent: '?page=agent', trust: '?page=trust',
  'brand-directions': '?page=brand',
};

function height(width) {
  return width <= 390 ? 844 : width <= 1024 ? 900 : 960;
}

async function open(page, query = '', width = 1440) {
  await page.setViewportSize({ width, height: height(width) });
  await page.goto(new URL(query, base).href);
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
}

async function checkLayouts(page) {
  for (const [screen, route] of Object.entries(screens)) {
    for (const width of widths) {
      await open(page, route, width);
      assert.equal(await page.locator('h1').count(), 1, screen);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en', screen);
      assert.equal(await page.locator('[hreflang]').count(), 0, screen);
      const layout = await page.evaluate(() => ({ viewport: innerWidth, width: document.documentElement.scrollWidth }));
      assert.ok(layout.width <= layout.viewport + 1, `${screen} overflows at ${width}: ${layout.width}`);
    }
  }
  for (const name of ['home', 'passport', 'vip', 'studio-checkout', 'contributor-consent', 'agent']) {
    await open(page, screens[name], 720);
    await page.addStyleTag({ content: 'html { font-size: 200%; }' });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${name} text resize overflow`);
  }
  console.log(`Layout: ${Object.keys(screens).length * widths.length} page/viewport checks; 6 text-resize checks`);
}

async function checkInteractions(page) {
  await open(page, '', 390);
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('[data-menu]').getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-menu]').getAttribute('aria-expanded'), 'false');
  for (const label of ['Great work deserves to be understood—not judged by view counts alone.', 'No paid rankings']) {
    const locator = page.getByText(label, { exact: true }).filter({ visible: true });
    const rect = await locator.boundingBox();
    assert.ok(rect.y + rect.height < 844, `${label} leaves the first mobile screen`);
  }

  await open(page, screens.discover);
  await page.locator('[name=scene]').selectOption('scene.reading');
  await page.getByRole('button', { name: 'Apply filters' }).click();
  assert.equal(await page.locator('#discovery-count').innerText(), '1 sample work');
  await page.locator('[name=search]').fill('nothing-matches');
  await page.getByRole('button', { name: 'Apply filters' }).click();
  await page.getByText('No works match those filters').waitFor();
  await page.getByRole('button', { name: 'Clear filters', exact: true }).first().click();
  await page.getByText('2 sample works', { exact: true }).waitFor();
  await page.getByText('Preview result states').click();
  await page.getByText('Show sample load error').click();
  await page.getByText('Retry results').click();
  await page.getByText('Loading sample results…').waitFor();
  await page.getByText('2 sample works', { exact: true }).waitFor();

  await open(page, screens.passport);
  assert.equal(await page.locator('.dimensions details').count(), 8);
  const audio = page.locator('.dimensions summary').filter({ hasText: 'Audio Identity' });
  await audio.focus();
  await page.keyboard.press('Enter');
  assert.equal(await audio.locator('..').getAttribute('open'), '');
  await page.getByRole('link', { name: 'Evidence timeline', exact: true }).click();
  assert.ok(page.url().endsWith('#evidence'));
  assert.ok((await page.getByRole('link', { name: '10:00' }).getAttribute('href')).endsWith('&t=600s'));
  await page.getByRole('button', { name: 'Copy ChatGPT prompt' }).click();
  await page.getByText('Prompt copied.', { exact: true }).waitFor();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  for (const token of ['Creator Story', 'timestamped evidence', '[MY USE CASE]', 'original YouTube video', 'do not invent']) assert.ok(copied.includes(token), token);

  await open(page, screens.vip);
  assert.ok((await page.locator('.offer-grid').innerText()).includes('2 / day'));
  assert.ok((await page.locator('.offer-grid').innerText()).includes('US$3.99'));
  assert.ok((await page.locator('.offer-grid').innerText()).includes('US$10'));
  await page.getByRole('link', { name: 'Start free AI analysis' }).click();
  await page.getByText('Channel verification required', { exact: true }).waitFor();
  await page.getByText('No AI processing has started', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Verify your YouTube channel' }).click();
  await page.getByRole('heading', { name: 'Verify your YouTube channel' }).waitFor();
  await page.getByText('TECHAI8-VERIFY-7K9Q2P', { exact: true }).waitFor();
  await page.getByLabel('YouTube channel URL or @handle').fill('https://www.youtube.com/@ExampleStudio');
  await page.getByRole('button', { name: 'Simulate successful verification' }).click();
  await page.getByText('Channel control verified · Sample', { exact: true }).waitFor();
  await page.getByText('2 of 2 free AI-only analyses remaining today', { exact: false }).waitFor();
  await page.getByText('Public video preflight · Production check', { exact: true }).waitFor();
  await page.locator('#submission-form').getByRole('button', { name: 'Run free AI-only analysis' }).click();
  await page.getByText('Enter a creator or channel name.').waitFor();
  await page.getByRole('button', { name: 'Fill sample details' }).click();
  await page.getByLabel('YouTube video URL').fill('https://www.youtube.com.example.test/watch?v=S2DIbEwcqyc');
  await page.locator('#submission-form').getByRole('button', { name: 'Run free AI-only analysis' }).click();
  await page.getByText('Enter a valid YouTube video link.').waitFor();
  await page.getByLabel('YouTube video URL').fill('https://youtu.be/S2DIbEwcqyc');
  await page.getByLabel('I created this video or have permission').check();
  await page.getByLabel('I separately authorize a public AI-only catalogue listing if the video passes eligibility review.').check();
  await page.locator('#submission-form').getByRole('button', { name: 'Run free AI-only analysis' }).click();
  await page.getByRole('heading', { name: 'Your AI-only discovery record' }).waitFor();
  await page.getByText('AI-only · No human experience collected', { exact: true }).waitFor();
  await page.getByText('Public listing requested · Eligibility review pending', { exact: true }).waitFor();
  await page.getByText('1 of 2 remaining', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Submit another free video' }).click();
  await page.getByRole('button', { name: 'Fill sample details' }).click();
  await page.getByLabel('YouTube video URL').fill('https://youtu.be/8Ldj86ZIUT0');
  await page.getByLabel('I created this video or have permission').check();
  await page.locator('#submission-form').getByRole('button', { name: 'Run free AI-only analysis' }).click();
  await page.getByRole('heading', { name: 'Your AI-only discovery record' }).waitFor();
  await page.getByText('0 of 2 remaining', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Submit another free video' }).click();
  assert.equal(await page.getByRole('button', { name: 'Run free AI-only analysis' }).isDisabled(), true);
  await page.getByText('You have used both free AI-only analyses for today.', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Upgrade an existing video to VIP' }).click();
  await page.getByText('No consented profile available', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Show sample profile layout' }).click();
  await page.getByText('Proposed Match · Sample profile fields', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Commission the Full Video Story' }).click();
  await page.getByLabel('Seed creator coupon code').fill('NOT-A-COUPON');
  await page.getByRole('button', { name: 'Apply coupon' }).click();
  await page.getByText('This sample code is not valid.', { exact: false }).waitFor();
  await page.getByLabel('Seed creator coupon code').fill('SEED-TRY');
  await page.getByRole('button', { name: 'Apply coupon' }).click();
  await page.getByText('Seed coupon · SEED-TRY', { exact: true }).waitFor();
  await page.getByText('US$2.99', { exact: true }).waitFor();
  await page.getByText('Sample coupon applied.', { exact: false }).waitFor();
  await page.getByRole('button', { name: 'Remove coupon' }).click();
  await page.getByText('US$3.99', { exact: true }).last().waitFor();
  await page.getByLabel('Seed creator coupon code').fill('SEED-TRY');
  await page.getByRole('button', { name: 'Apply coupon' }).click();
  await page.getByText('US$2.99', { exact: true }).waitFor();
  await page.goto(new URL('?page=coupons', base).href);
  await page.getByRole('heading', { name: 'Seed creator coupon campaigns.' }).waitFor();
  await page.getByText('25% example · not approved for production').waitFor();
  await page.goto(new URL(screens['studio-coupon'], base).href);
  await page.getByText('Sample coupon applied.', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Preview checkout interruption' }).click();
  await page.getByText('Sample checkout interruption', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Preview post-payment workflow' }).click();
  assert.equal(await page.locator('.timeline li').count(), 10);
  await page.getByRole('link', { name: 'Answer interview questions' }).click();
  await page.getByLabel('What inspired the setting or idea?').fill('Sample inspiration.');
  await page.getByLabel('What should we notice about the visual or sound design?').fill('Sample craft notes.');
  await page.getByRole('button', { name: 'Save sample interview' }).click();
  await page.getByRole('link', { name: 'Review sample facts' }).click();
  await page.getByLabel('Factual corrections or source links').fill('Check source title.');
  await page.getByRole('button', { name: 'Save fact review' }).click();
  await page.getByText('Sample corrections saved', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Review sample facts' }).click();
  assert.equal(await page.getByLabel('Factual corrections or source links').inputValue(), 'Check source title.');
  await page.getByLabel('I confirm the draft facts').check();
  await page.getByRole('button', { name: 'Save fact review' }).click();
  await page.getByRole('link', { name: 'Preview delivery notice' }).click();
  await page.getByText('Studio notice · Sample', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Copy ChatGPT prompt' }).click();
  await page.getByText('Prompt copied.', { exact: true }).waitFor();
  await page.getByText('View completed sample timeline').click();
  await page.locator('.timeline [aria-current=step]').getByText('Published and Delivered').waitFor();
  await page.getByRole('link', { name: 'View Creator Referral' }).click();
  await page.getByText('US$3.99 available', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Pending', exact: true }).click();
  await page.getByText('Locked', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Redeemed', exact: true }).click();
  await page.getByText('Redeemed in sample', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Copy sample referral link' }).click();
  await page.getByText('Sample referral link copied.', { exact: true }).waitFor();
  await page.goto(await page.evaluate(() => navigator.clipboard.readText()));
  await page.getByText('Channel verification required', { exact: true }).waitFor();
  await page.getByRole('link', { name: 'Verify your YouTube channel' }).click();
  await page.getByLabel('YouTube channel URL or @handle').fill('https://www.youtube.com/@ReferredCreator');
  await page.getByRole('button', { name: 'Simulate successful verification' }).click();
  await page.getByText('Sample referral link opened. A signup does not qualify for a reward.').waitFor();

  await open(page, screens.contributor, 390);
  await page.getByRole('button', { name: 'Browse contributor steps' }).click();
  await page.getByRole('link', { name: 'Consent & response' }).click();
  await page.getByLabel('I agree to submit a sample research response.').check();
  await page.getByLabel('What stood out visually?').fill('Sample workspace test.');
  await page.getByLabel('How did the sound, rhythm or pacing').fill('Sample workspace test.');
  await page.getByLabel('Where would you use this video').fill('Sample workspace test.');
  await page.getByLabel('Ask me to confirm exact wording').check();
  await page.getByRole('button', { name: 'Submit sample experience' }).click();
  await page.getByText('Sample response received', { exact: true }).waitFor();
  assert.equal(await page.getByText('Private by default', { exact: true }).count(), 2);

  await open(page, screens.agent);
  const records = [];
  for (const language of ['English', 'Chinese', 'Japanese', 'Spanish']) {
    await page.getByRole('button', { name: `${language} example` }).click();
    const data = JSON.parse(await page.locator('#agent-json').innerText());
    assert.equal(data.content_language, 'en');
    assert.ok(data.results[0].canonical_tags.some(tag => tag.id === 'scene.reading'));
    records.push(data.results[0].id);
  }
  assert.deepEqual(Array.from(new Set(records)), ['S2DIbEwcqyc']);
  await page.getByLabel('Natural-language query').fill('a nonexistent scene');
  await page.getByRole('button', { name: 'Run sample query' }).click();
  assert.deepEqual(JSON.parse(await page.locator('#agent-json').innerText()).results, []);
  console.log('Interactions: keyboard, filtering/retry, evidence, clipboard, channel verification gate, public-video preflight, free quota, coupons, creator journey, referral, contributor consent and four-language Agent fixtures');
}

async function checkAxe(page, source) {
  const checks = ['home', 'passport', 'vip', 'studio-channel-verification', 'studio-submit-locked', 'studio-preliminary', 'studio-quota-exhausted', 'studio-coupon', 'coupon-admin', 'studio-checkout', 'studio-production', 'studio-delivery', 'contributor-consent', 'agent', 'trust', 'discover', 'brand-directions'];
  const failures = [];
  for (const screen of checks) {
    await open(page, screens[screen], 390);
    await page.addScriptTag({ path: source });
    const violations = await page.evaluate(async () => (await axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map(({ id, nodes }) => [id, nodes.map(node => node.target.join(' '))]));
    if (violations.length) failures.push([screen, violations]);
  }
  assert.deepEqual(failures, [], `Axe violations: ${JSON.stringify(failures)}`);
  console.log(`Axe: ${checks.length} mobile screens passed selected WCAG checks`);
}

async function capture(page, tasks) {
  for (const { name, route, width, full, fragment } of tasks) {
    await open(page, route, width);
    await page.evaluate(async () => {
      await Promise.all([...document.images].map(image => {
        image.loading = 'eager';
        return image.decode();
      }));
    });
    if (name.includes('studio-delivery')) await page.getByText('View completed sample timeline').click();
    if (name.includes('passport-evidence')) await page.getByRole('link', { name: 'Evidence timeline', exact: true }).click();
    if (fragment) await page.locator(fragment).scrollIntoViewIfNeeded();
    const png = await page.screenshot({ fullPage: full, animations: 'disabled' });
    await sharp(png).webp({ quality: 87 }).toFile(path.join(__dirname, 'screenshots', `${name}-${width}.webp`));
  }
}

async function run() {
  const executablePath = process.env.TECHAI8_CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'], reducedMotion: 'reduce' });
    const problems = [];
    function watch(page) {
      page.on('pageerror', error => problems.push(error.message));
      page.on('response', response => { if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`); });
      return page;
    }
    if (process.argv.includes('--capture')) {
      await fs.mkdir(path.join(__dirname, 'screenshots'), { recursive: true });
      const tasks = Object.entries(screens).flatMap(([name, route]) => [390, 1440].map(width => ({ name, route, width, full: true })));
      tasks.push(...widths.map(width => ({ name: 'home-first-screen', route: '', width, full: false })));
      tasks.push(...[390, 1440].map(width => ({ name: 'passport-evidence', route: screens.passport, width, full: false })));
      const workers = await Promise.all(Array.from({ length: 3 }, () => context.newPage().then(watch)));
      await Promise.all(workers.map((page, index) => capture(page, tasks.filter((_, i) => i % workers.length === index))));
      console.log(`Capture: ${tasks.length} WebP files`);
    } else {
      const page = watch(await context.newPage());
      await checkInteractions(page);
      if (process.env.TECHAI8_AXE) await checkAxe(page, process.env.TECHAI8_AXE);
      await checkLayouts(page);
    }
    assert.deepEqual(problems, []);
    console.log('No JavaScript or local HTTP errors.');
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
