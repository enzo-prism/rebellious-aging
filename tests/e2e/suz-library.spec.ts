import { expect, test } from '@playwright/test';

test('the latest story and featured video are above the wall on mobile, with no year mismatch', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.setFixedTime(new Date('2028-01-01T15:00:00Z'));
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('© 2028 Rebellious Aging');
  const fresh = page.locator('[data-section="whats_new"]');
  await expect(fresh.getByRole('heading', { name: 'What’s new with Suz' })).toBeVisible();
  await expect(fresh.locator('a[href^="/blog/"]')).toHaveAttribute('href', await page.locator('a[aria-label^="Read the latest blog post"]').getAttribute('href') ?? '');
  expect(await fresh.evaluate(e => e.getBoundingClientRect().top)).toBeLessThan(1624);
  expect(errors).toEqual([]);
});

test('the video page displays timed text, transcript, caption download and companion story', async ({ page }) => {
  await page.route('https://www.youtube-nocookie.com/**', route => route.fulfill({ contentType: 'text/html', body: 'Player' }));
  await page.route('https://www.youtube.com/iframe_api', route => route.fulfill({ contentType: 'application/javascript', body: `
    window.YT = { PlayerState: { PLAYING: 1, ENDED: 0 }, Player: class {
      constructor(frame, options) {
        options.events.onStateChange({data: 1, target: { getCurrentTime: () => 6 }});
      }
      destroy() {}
    }};
    window.onYouTubeIframeAPIReady();
  ` }));
  await page.goto('/video-series/give-it-a-tuesday');
  await expect(page.locator('main iframe')).toHaveAttribute('src', /tcvkSPqW9Gs/);
  await expect(page.locator('main p.bg-gray-900')).toContainText('who the heck');
  await page.getByRole('button', { name: 'Hide captions below video' }).click();
  await expect(page.locator('main p.bg-gray-900')).toHaveCount(0);
  await page.locator('main summary').click();
  await expect(page.locator('main details')).toContainText('I have the boots');
  await expect(page.locator('main a[download]')).toHaveAttribute('href', '/captions/give-it-a-tuesday.vtt');
  await expect(page.locator('main a[href="/blog/this-time-next-year"]')).toBeVisible();
});

test('all three recipe illustrations are labeled and retain their authors', async ({ page }) => {
  for (const [slug, author] of [['super-salad','Ann Esselstyn'], ['3-2-1-salad-dressing','Jane and Ann Esselstyn'], ['lo-mein-noodle-sauce','Rip Esselstyn']]) {
    await page.goto('/recipes/' + slug);
    await expect(page.locator('main figcaption')).toHaveText('AI-generated recipe illustration');
    await expect.poll(() => page.locator('main figure img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByText('By ' + author, { exact: true })).toBeVisible();
  }
});
