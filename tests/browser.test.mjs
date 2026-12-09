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
    await desktop.goto('http://127.0.0.1:3001/');
    await desktop.getByRole('button', { name: 'Essential Only' }).click();
    if (process.env.REVIEW_SCREENSHOTS) await desktop.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'homepage-desktop.png')});
    await desktop.getByRole('button', { name: 'Our Solutions' }).focus();
    await desktop.keyboard.press('Enter');
    await desktop.getByRole('link', { name: /All services/ }).first().click();
    await desktop.getByRole('heading', { name: 'Advertising services', exact: true }).waitFor();
    await desktop.goto('http://127.0.0.1:3001/portfolio');
    await desktop.getByRole('button', { name: 'View gallery' }).click();
    const gallery = desktop.getByRole('dialog', { name: 'Placement gallery' });
    await gallery.getByRole('button', { name: 'Next', exact: true }).click();
    assert.match(await gallery.locator('[aria-live]').innerText(), /2\//);
    await desktop.keyboard.press('Escape');
    await gallery.waitFor({ state: 'hidden' });

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await mobile.goto('http://127.0.0.1:3001/');
    await mobile.getByRole('button', { name: 'Essential Only' }).click();
    await mobile.getByRole('button', { name: 'Open navigation menu' }).click();
    const nav = mobile.getByRole('navigation', { name: 'Mobile navigation' });
    await nav.getByRole('link', { name: 'Contact', exact: true }).click();
    await mobile.getByRole('heading', { name: 'Plan a campaign', exact: true }).waitFor();
    if (process.env.REVIEW_SCREENSHOTS) await mobile.screenshot({path: join(process.env.REVIEW_SCREENSHOTS, 'contact-mobile.png'), fullPage: true});
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  } finally {
    await browser.close();
  }
});
