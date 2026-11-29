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
    await page.goto('/?season=christmas');
    expect(await seasonOf(page)).toBe('christmas');

    await expect(page.getByText('Merry Christmas! Age boldly, celebrate loudly.')).toBeVisible();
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

    for (const selector of ['.ra-wrapup', '.ra-wreath', '.ra-lights', '.ra-logo-hat']) {
      await expect(page.locator(selector).first()).toHaveAttribute('aria-hidden', 'true');
    }

    const results = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(results.violations).toEqual([]);
  });

  test('?season=off opts out and is remembered; ?season=auto resets', async ({ page }) => {
    await page.goto('/?season=off');
    expect(await seasonOf(page)).toBeNull();
    await expect(page.getByText('Merry Christmas! Age boldly, celebrate loudly.')).toBeHidden();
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
        return target instanceof Element && target.closest('.ra-wrapup, .ra-wreath, .ra-greeting, .ra-joy, .ra-lights');
      }).length,
    );
    expect(animations).toBe(0);
    await expect(page.locator('.ra-bow')).toHaveCSS('opacity', '1');
    await context.close();
  });

  test('the 404 page gets the gift', async ({ page }) => {
    await page.goto('/this-page-does-not-exist?season=christmas');
    await expect(page.locator('.ra-gift')).toBeVisible();
    await expect(page.locator('.ra-gift')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
  });
});
