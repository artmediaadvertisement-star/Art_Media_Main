import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import test from 'node:test';
import { join } from 'node:path';
import { makeResumePdf } from './resume-fixture.mjs';

const playwright = process.env.PLAYWRIGHT_MODULE;
if (!playwright) throw new Error('Set PLAYWRIGHT_MODULE to the Playwright module path.');
const { chromium } = await import(pathToFileURL(playwright).href);

test('responsive routes, short-screen menu and touch content', async () => {
  const browser = await chromium.launch();
  const routes = ['/', '/about', '/services', '/portfolio', '/awards-recognition', '/sponsored-events', '/csr', '/careers', '/blog', '/contact', '/privacy-policy', '/cookies-policy'];
  const sizes = [
    { width: 320, height: 568, hasTouch: true },
    { width: 390, height: 844, hasTouch: true },
    { width: 768, height: 1024, hasTouch: true },
    { width: 1024, height: 768, hasTouch: true },
    { width: 844, height: 390, hasTouch: true },
    { width: 1440, height: 900, hasTouch: false },
  ];
  try {
    await Promise.all(sizes.map(async ({width, height, hasTouch}) => {
      const page = await browser.newPage({viewport: {width, height}, hasTouch, isMobile: hasTouch, reducedMotion: 'reduce'});
      await page.addInitScript(() => localStorage.setItem('artmedia_cookie_consent_v2', 'essential'));
      for (const route of routes) {
        const response = await page.goto('http://localhost:3000' + route, {waitUntil: 'domcontentloaded'});
        assert.ok(response?.ok(), route + ' HTTP error');
        await page.getByRole('heading', {level: 1}).first().waitFor();
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), route + ' horizontal overflow at ' + width);
        if (route === '/') {
          const mobile = page.getByRole('button', {name: 'Open navigation menu'});
          if (hasTouch) {
            await mobile.click();
            const nav = page.getByRole('navigation', {name: 'Mobile navigation'});
            await nav.getByRole('link', {name: 'Contact Us', exact: true}).scrollIntoViewIfNeeded();
            assert.ok(await nav.getByRole('link', {name: 'Contact Us', exact: true}).isVisible());
            await page.getByRole('button', {name: 'Close navigation menu'}).click();
            const radial = page.locator('.responsive-radial');
            await radial.locator('[data-radial-hub]').tap();
            await radial.locator('[data-radial-iris][data-open="true"]').waitFor();
            await radial.getByRole('button', {name: 'Return to circle'}).tap();
            await radial.locator('[data-radial-iris][data-open="false"]').waitFor();
            const question = page.locator('#faq .faq-touch-toggle').first();
            await question.tap();
            assert.equal(await question.getAttribute('aria-expanded'), 'true');
            const answer = page.locator('#faq [data-revealed="true"] .faq-card-answer');
            await answer.waitFor({ state: 'visible' });
            await question.tap();
            assert.equal(await question.getAttribute('aria-expanded'), 'false');
          } else {
            await page.getByRole('navigation', {name: 'Main navigation'}).waitFor();
            assert.equal(await page.locator('#faq .faq-touch-toggle').first().isVisible(), false);
            assert.ok(await page.locator('.responsive-radial').isVisible());
          }
          if (process.env.REVIEW_SCREENSHOTS) await page.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'responsive-' + width + 'x' + height + '.png')});
        }
      }
      await page.close();
    }));
  } finally { await browser.close(); }
});

test('resume PDF auto-fills editable details without a link', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    await page.addInitScript(()=>localStorage.setItem('artmedia_cookie_consent_v2','essential'));
    await page.goto('http://localhost:3000/careers');
    const form=page.locator('#apply form');
    await form.locator('input[type=file]').setInputFiles({name:'qa-resume.pdf',mimeType:'application/pdf',buffer:makeResumePdf()});
    await form.getByText(/Auto-filled 4 fields/).waitFor({timeout:20000});
    await form.getByRole('button',{name:'Continue',exact:true}).click();
    assert.equal(await form.getByLabel('Full name').inputValue(),'Asha Mehta');
    assert.equal(await form.getByLabel('Email').inputValue(),'resume-qa@example.invalid');
    assert.match(await form.getByLabel('Phone').inputValue(),/98765 43210/);
    assert.match(await form.getByLabel('Qualification').inputValue(),/B.Tech/i);
    assert.equal(await form.getByRole('button',{name:'Share Link',exact:true}).count(),0);
  } finally { await browser.close(); }
});

test('desktop services, mobile navigation and gallery controls', async () => {
  const browser = await chromium.launch();
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await desktop.goto('http://localhost:3000/');
    await desktop.getByRole('button', { name: 'Essential Only' }).click();
    if (process.env.REVIEW_SCREENSHOTS) await desktop.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'homepage-desktop.png')});
    await desktop.getByRole('button', { name: 'Our Solutions' }).focus();
    await desktop.keyboard.press('Enter');
    await desktop.getByRole('link', { name: /All services/ }).first().click();
    await desktop.waitForURL('**/services');
    await desktop.getByRole('heading', { level: 1 }).waitFor();
    await desktop.goto('http://localhost:3000/portfolio');
    await desktop.getByRole('button', { name: /Transit Media.*View Gallery/i }).click();
    await desktop.getByRole('heading', { name: 'Transit Media', exact: true }).waitFor();
    await desktop.getByRole('button', { name: /Hero Bus Fleet Branding/ }).click();
    const gallery = desktop.getByRole('dialog', { name: 'Hero Bus Fleet Branding' });
    await gallery.getByRole('button', { name: 'Close preview' }).waitFor();
    await desktop.keyboard.press('Escape');
    await gallery.waitFor({ state: 'hidden' });

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto('http://localhost:3000/');
    await mobile.getByRole('button', { name: 'Essential Only' }).click();
    await mobile.getByRole('button', { name: 'Open navigation menu' }).click();
    const nav = mobile.getByRole('navigation', { name: 'Mobile navigation' });
    assert.equal(await nav.getByRole('link', { name: 'Projects', exact: true }).getAttribute('href'), '/portfolio');
    assert.equal(await nav.getByRole('link', { name: 'Blogs', exact: true }).getAttribute('href'), '/blog');
    await nav.getByRole('link', { name: 'Contact Us', exact: true }).click();
    await mobile.getByRole('heading', { name: 'Plan a campaign', exact: true }).waitFor();
    const booking = mobile.locator('#book');
    assert.equal(await booking.getByRole('link', { name: /Campaign consultation/ }).getAttribute('href'),
      'https://cal.com/artmedia-ci/consultation');
    assert.equal(await booking.getByRole('link', { name: /Partnership meeting/ }).getAttribute('href'),
      'https://cal.com/team/artmedia-ci/partnerships');
    if (process.env.REVIEW_SCREENSHOTS) await mobile.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'contact-mobile.png'), fullPage: true});
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

    const campaignForm = mobile.locator('form').filter({
      has: mobile.getByRole('navigation', { name: 'Form progress' }),
    });
    await campaignForm.getByRole('button', { name: /OOH & DOOH/ }).click();
    await campaignForm.getByRole('button', { name: 'Continue' }).click();
    await campaignForm.getByLabel('Campaign brief').fill('Isolated browser test. No email delivery is configured.');
    await campaignForm.getByRole('button', { name: 'Continue' }).click();
    await campaignForm.getByLabel('Full name').fill('Browser verification');
    await campaignForm.getByLabel('Email').fill('artmedia-browser@example.invalid');
    await campaignForm.getByRole('button', { name: 'Send campaign brief' }).click();
    await mobile.getByRole('heading', { name: 'Campaign brief received' }).waitFor();
    const campaignReceipt = mobile.getByRole('status').filter({ hasText: 'Reference number' });
    assert.match(await campaignReceipt.innerText(), /[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/i);

    await mobile.goto('http://localhost:3000/careers');
    await mobile.getByRole('heading', { level: 1 }).waitFor();
    const footer = mobile.getByRole('contentinfo');
    assert.equal(await footer.getByRole('link', { name: 'Projects', exact: true }).getAttribute('href'), '/portfolio');
    assert.equal(await footer.getByRole('link', { name: 'Careers', exact: true }).getAttribute('href'), '/careers');
    assert.equal(await footer.getByRole('link', { name: 'Privacy Policy', exact: true }).getAttribute('href'), '/privacy-policy');
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    const application = mobile.locator('#apply');
    await application.locator('input[type=file]').setInputFiles({name:'qa.pdf',mimeType:'application/pdf',buffer:makeResumePdf()});
    await application.getByText(/Auto-filled 4 fields/).waitFor();
    await application.getByRole('button', { name: 'Continue', exact: true }).click();
    await application.getByLabel('Full name').waitFor();

    const consentPage = await browser.newPage({ reducedMotion: 'reduce' });
    const pageViews = [];
    await consentPage.route('**/api/views', async route => {
      if (route.request().method() === 'POST') pageViews.push(route.request().postDataJSON().path);
      await route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': 'http://localhost:3000', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' } });
    });
    await consentPage.goto('http://localhost:3000/cookies-policy');
    await consentPage.getByRole('button', { name: 'Accept All' }).waitFor();
    assert.deepEqual(pageViews, []);
    const event = consentPage.waitForRequest(request => request.url().endsWith('/api/views') && request.method() === 'POST');
    await consentPage.getByRole('button', { name: 'Accept All' }).click();
    assert.deepEqual((await event).postDataJSON(), { path: '/cookies-policy' });
    await consentPage.getByRole('button', { name: 'Essential only' }).click();
    await consentPage.goto('http://localhost:3000/about');
    await consentPage.getByRole('heading', { level: 1 }).waitFor();
    assert.deepEqual(pageViews, ['/cookies-policy']);
  } finally {
    await browser.close();
  }
});

