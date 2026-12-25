import { expect, test, type Page } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

/*
 * Seasonal layer (Christmas 2026). `?season=christmas` forces it on for the
 * tab and `?season=off` opts out, so these pass on any date. See AGENTS.md
 * "Seasonal layer".
 */

const seasonOf = (page: Page) => page.evaluate(() => document.documentElement.getAttribute('data-ra-season'));

test.describe('Seasonal layer', () => {
  test('previews on the homepage without shifting layout or widening the page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/?season=christmas&phase=advent');
    expect(await seasonOf(page)).toBe('christmas');

    await expect(page.locator('.ra-when-advent')).toBeVisible();
    await expect(page.locator('.ra-when-advent')).toContainText('Age boldly, celebrate loudly.');
    await expect(page.locator('.ra-when-newyear')).toBeHidden();
    await expect(page.getByRole('heading', { name: /Joy is a practice/ })).toBeAttached();
    await expect(page.locator('link[rel~="icon"]').first()).toHaveAttribute('href', /\/seasonal\/christmas-2026\/icon\.svg$/);

    // The wrap-up plays from first paint; give it time to finish.
    await page.waitForTimeout(4_500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    const cls = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
              if (!entry.hadRecentInput) total += entry.value;
            }
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => resolve(total), 300);
        }),
    );
    expect(cls).toBeLessThan(0.1);
  });

  test('decorations are hidden from assistive tech and pass axe', async ({ page }) => {
    await page.goto('/?season=christmas');
    await page.locator('#ra-joy-title').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2_500);

    for (const selector of ['.ra-wrapup', '.ra-wreath', '.ra-lights', '.ra-logo-hat', '.ra-strand', '.ra-baubles', '.ra-snow']) {
      await expect(page.locator(selector).first()).toHaveAttribute('aria-hidden', 'true');
    }

    const results = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('?season=off opts out and is remembered; ?season=auto resets', async ({ page }) => {
    await page.goto('/?season=off');
    expect(await seasonOf(page)).toBeNull();
    await expect(page.locator('.ra-marquee')).toBeHidden();
    await expect(page.locator('.ra-strand')).toBeHidden();
    await expect(page.locator('#ra-joy-title')).toBeHidden();

    await page.goto('/');
    expect(await seasonOf(page)).toBeNull();

    await page.goto('/?season=christmas');
    expect(await seasonOf(page)).toBe('christmas');
    await page.goto('/?season=auto');
    expect(await page.evaluate(() => window.localStorage.getItem('ra-season'))).toBeNull();
  });

  test('reduced motion shows everything at rest', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/?season=christmas');
    const animations = await page.evaluate(() =>
      document.getAnimations().filter((animation) => {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        return target instanceof Element && target.closest('.ra-wrapup, .ra-wreath, .ra-greet-row, .ra-joy, .ra-lights, .ra-strand, .ra-snow');
      }).length,
    );
    expect(animations).toBe(0);
    await expect(page.locator('.ra-bow')).toHaveCSS('opacity', '1');
    await expect(page.locator('.ra-pause')).toBeHidden();
    await context.close();
  });

  test('the pause control stops the loops and is remembered', async ({ page }) => {
    await page.goto('/?season=christmas');
    const pause = page.getByRole('button', { name: 'Pause holiday animations' });
    await expect(pause).toBeVisible();
    await expect(pause).toHaveAttribute('aria-pressed', 'false');
    // Let the one-off reveal finish (it is under 5s and not a loop).
    await page.waitForTimeout(3_500);
    await pause.click();
    await expect(pause).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => document.documentElement.hasAttribute('data-ra-paused'))).toBe(true);
    expect(await page.evaluate(() => window.localStorage.getItem('ra-season-paused'))).toBe('1');
    const running = () =>
      page.evaluate(() =>
        document.getAnimations().filter((a) => {
          const target = (a.effect as KeyframeEffect | null)?.target;
          return a.playState === 'running' && target instanceof Element && target.closest('.ra-strand, .ra-marquee, .ra-baubles, .ra-snow');
        }).length,
      );
    await page.waitForTimeout(400);
    expect(await running()).toBe(0);

    await page.reload();
    await expect(page.getByRole('button', { name: 'Pause holiday animations' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Pause holiday animations' }).click();
    expect(await page.evaluate(() => window.localStorage.getItem('ra-season-paused'))).toBeNull();
  });

  test('phase and daypart previews change the greeting and the lights', async ({ page }) => {
    await page.goto('/?season=christmas&phase=newyear&daypart=night');
    await expect(page.locator('.ra-when-newyear')).toBeVisible();
    await expect(page.locator('.ra-when-newyear')).toContainText('Happy New Year!');
    await expect(page.locator('.ra-when-advent')).toBeHidden();
    await expect(page.locator('footer')).toContainText('Happy New Year from Suz');
    await expect(page.locator('.ra-tile-glow-a').first()).toHaveCSS('opacity', /^(1|0\.\d+)$/);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ra-lvl').trim())).toBe('1');
    // (Number() because browsers may serialise 0.55 as ".55".)

    await page.goto('/?season=christmas&phase=eve&daypart=day');
    await expect(page.locator('.ra-when-eve')).toBeVisible();
    await expect(page.locator('.ra-when-eve')).toContainText('Celebrate loudly, rebels!');
    expect(Number(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ra-lvl').trim()))).toBe(0.55);
  });

  test('baubles and the strand react to a tap without covering controls', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?season=christmas');
    await page.waitForTimeout(3_000);
    const bauble = page.locator('.ra-hang-coral .ra-bauble-art');
    await bauble.click({ force: true });
    await expect(page.locator('.ra-hang-coral .ra-bauble')).toHaveAttribute('data-swing', /a|b/);
    const overlaps = await page.evaluate(() => {
      const art = [...document.querySelectorAll('.ra-bauble-art, .ra-tile')].map((e) => e.getBoundingClientRect());
      const controls = [...document.querySelectorAll('a, button, input')].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
      return art.filter((a) => controls.some((c) => a.left < c.right - 1 && a.right > c.left + 1 && a.top < c.bottom - 1 && a.bottom > c.top + 1)).length;
    });
    expect(overlaps).toBe(0);
  });

  test('the 404 page gets the gift', async ({ page }) => {
    await page.goto('/this-page-does-not-exist?season=christmas');
    await expect(page.locator('.ra-gift')).toBeVisible();
    await expect(page.locator('.ra-gift')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
  });
});
