import { expect, test } from '@playwright/test';

test('reading supports zoom and shows story content with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/our-story');
  await expect(page.getByRole('heading', { name: 'About Rebellious Aging', exact: true })).toBeVisible();
  const reading = await page.locator('body').evaluate((body) => ({
    touchAction: getComputedStyle(body).touchAction,
    hiddenContent: Array.from(document.querySelectorAll('main .animate-on-scroll, main .animate-slide-left, main .animate-slide-right')).filter((element) => getComputedStyle(element).opacity === '0').length,
    moving: document.getAnimations().filter((animation) => animation.playState === 'running' && animation.effect?.getTiming().iterations === Infinity).length,
  }));
  expect(reading.touchAction).toContain('pinch-zoom');
  expect(reading.hiddenContent).toBe(0);
  expect(reading.moving).toBe(0);
});

test('share dialog fits a short viewport and has an accessible close target', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 480 });
  await page.goto('/blog');
  await page.getByRole('button', { name: 'Share page', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height).toBeLessThanOrEqual(480);
  const close = dialog.getByRole('button', { name: 'Close', exact: true }).last();
  // Wait for the opening transform to settle before measuring its hit area.
  await expect.poll(async () => {
    const closeBox = await close.boundingBox();
    return closeBox ? Math.min(closeBox.width, closeBox.height) : 0;
  }).toBeGreaterThanOrEqual(44);
  await close.click();
  await expect(dialog).not.toBeVisible();
});

test('contact offers direct email and a form fallback before an embed loads', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('link', { name: 'suz@rebelwithsuz.com', exact: true }).first()).toHaveAttribute('href', 'mailto:suz@rebelwithsuz.com');
  await expect(page.getByRole('link', { name: 'Open the contact form in a new tab' })).toHaveAttribute('href', 'https://fxuqp40sseh.typeform.com/to/DbY1YJrs');
  await expect(page.getByRole('link', { name: /Join the Facebook group/ }).first()).toBeVisible();
});

test('printed articles retain their page heading while site chrome is hidden', async ({ page }) => {
  await page.goto('/blog');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('main h1')).toBeVisible();
  await expect(page.locator('header:has(+ #main-content)')).toBeHidden();
  await expect(page.locator('#main-content + footer')).toBeHidden();
});

test('the story portrait loads from the site and matches the share image', async ({ page }) => {
  await page.goto('/our-story');
  const portrait = page.locator('#suz img').first();
  await portrait.scrollIntoViewIfNeeded();
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const src = await portrait.getAttribute('src');
  expect(src).toMatch(/^\//);
  const preview = await page.locator('meta[property="og:image"]').first().getAttribute('content');
  expect(new URL(preview!).pathname).toBe(src);
});

test('narrow screens fit long headlines, community handles and Facebook labels', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const [path, selector] of [
    ['/blog/wfpb-lifestyle-book-recommendations', 'main h1'],
    ['/', 'section[aria-labelledby="home-wall-of-love-heading"] figure'],
    ['/welcome-letter', 'main a[href*="facebook.com"] span'],
    ['/events', 'main a[href*="facebook.com"] span'],
  ]) {
    await page.goto(path);
    const elements = page.locator(selector);
    await expect(elements.first()).toBeVisible();
    const overflow = await elements.evaluateAll((nodes) => nodes
      .filter((node) => node.clientWidth > 0)
      .filter((node) => node.scrollWidth > node.clientWidth + 1 || node.getBoundingClientRect().right > innerWidth - 16)
      .map((node) => node.textContent));
    expect(overflow, path).toEqual([]);
  }
});

test('gallery controls stay below the image and select the requested photo', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/pillars/style');
  const gallery = page.getByRole('region', { name: 'Gallery' });
  const next = gallery.getByRole('button', { name: 'Next slide' });
  await expect(next).toBeEnabled();
  const image = await gallery.getByRole('img').first().boundingBox();
  expect((await next.boundingBox())!.y).toBeGreaterThan(image!.y + image!.height);
  await next.click();
  await expect(gallery.getByRole('status')).toHaveText('2 of 3');
  const last = gallery.getByRole('button', { name: 'Go to gallery image 3' });
  expect((await last.boundingBox())!.width).toBeGreaterThanOrEqual(44);
  await last.click();
  await expect(last).toHaveAttribute('aria-pressed', 'true');
  await expect(gallery.getByRole('status')).toHaveText('3 of 3');
});
