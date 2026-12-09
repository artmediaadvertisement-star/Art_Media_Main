import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import test from 'node:test';
import { join } from 'node:path';

const playwright = process.env.PLAYWRIGHT_MODULE;
if (!playwright) throw new Error('Set PLAYWRIGHT_MODULE to the Playwright module path.');
const { chromium } = await import(pathToFileURL(playwright).href);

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
    await desktop.getByRole('heading', { name: 'Advertising services', exact: true }).waitFor();
    await desktop.goto('http://localhost:3000/portfolio');
    await desktop.getByRole('button', { name: 'View gallery' }).click();
    const gallery = desktop.getByRole('dialog', { name: 'Placement gallery' });
    await gallery.getByRole('button', { name: 'Next', exact: true }).click();
    assert.match(await gallery.locator('[aria-live]').innerText(), /2\//);
    await desktop.keyboard.press('Escape');
    await gallery.waitFor({ state: 'hidden' });

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto('http://localhost:3000/');
    await mobile.getByRole('button', { name: 'Essential Only' }).click();
    const hero = mobile.locator('#top');
    const video = hero.locator('video');
    const heroVideo = await video.boundingBox();
    const title = await hero.getByRole('heading', {level: 1}).boundingBox();
    const navbar = await mobile.getByRole('banner').boundingBox();
    assert.ok(heroVideo && title && navbar);
    assert.ok(heroVideo.y >= navbar.y + navbar.height - 1, 'mobile header must not cover the video');
    assert.ok(heroVideo.y + heroVideo.height <= title.y, 'headline must sit below the mobile video');
    assert.ok(Math.abs(heroVideo.width / heroVideo.height - 1920 / 820) < 0.05, 'show the video at its original aspect ratio');
    assert.equal(await video.evaluate(element => getComputedStyle(element).objectFit), 'contain');
    assert.equal(await video.getAttribute('poster'), '/media/hero-poster.jpg');
    await hero.getByRole('button', { name: /background video/ }).waitFor();
    if (process.env.REVIEW_SCREENSHOTS) await mobile.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'homepage-mobile.png')});
    await mobile.getByRole('button', { name: 'Open navigation menu' }).click();
    const nav = mobile.getByRole('navigation', { name: 'Mobile navigation' });
    await nav.getByRole('link', { name: 'Contact', exact: true }).click();
    await mobile.getByRole('heading', { name: 'Plan a campaign', exact: true }).waitFor();
    const booking = mobile.locator('#book');
    assert.equal(await booking.getByRole('link', { name: /Campaign consultation/ }).getAttribute('href'),
      'https://cal.com/artmedia-ci/consultation');
    assert.equal(await booking.getByRole('link', { name: /Partnership meeting/ }).getAttribute('href'),
      'https://cal.com/team/artmedia-ci/partnerships');
    if (process.env.REVIEW_SCREENSHOTS) await mobile.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'contact-mobile.png'), fullPage: true});
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

    const browserReceipt = mobile.locator('form').filter({ has: mobile.getByRole('button', { name: 'Send campaign brief' }) });
    await browserReceipt.getByLabel('Full name').fill('Browser verification');
    await browserReceipt.getByLabel('Email').fill('artmedia-browser@example.invalid');
    await browserReceipt.getByLabel('Campaign brief').fill('Isolated browser test. No email delivery is configured.');
    await browserReceipt.getByRole('button', { name: 'Send campaign brief' }).click();
    await mobile.getByRole('heading', { name: 'Inquiry received' }).waitFor();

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
