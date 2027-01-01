import { expect, test } from '@playwright/test';

const routeMatrix = [
  '/',
  '/our-story',
  '/retirement',
  '/welcome-letter',
  '/starter-kit',
  '/nutrition',
  '/video-series',
  '/video-series/plant-based-living',
  '/recipes',
  '/guides',
  '/blog',
  '/contact',
  '/live-loud-hat',
  '/facebook-group',
  '/team',
  '/pillars/health',
  '/pillars/style',
  '/pillars/confidence',
  '/pillars/gratitude',
  '/pillars/health/nutrition-guide',
  '/pillars/health/resource-guide',
  '/search',
];

const dynamicChecks = [
  { path: '/video-series/give-it-a-tuesday', found: true },
  { path: '/blog/a-little-rebellion-on-purpose', found: true },
  { path: '/blog/5-classy-ways-to-rebel-against-aging', found: true },
  { path: '/blog/just-because-we-can-create-it-should-we-eat-it', found: true },
  { path: '/blog/this-time-next-year', found: true },
  { path: '/blog/what-i-am-taking-with-me', found: true },
  { path: '/blog/give-your-dream-a-january', found: true },
  { path: '/blog/why-does-my-no-need-a-footnote', found: true },
  { path: '/blog/how-eating-plants-uncomplicated-my-life', found: true },
  { path: '/blog/am-i-listening-or-just-waiting-for-my-turn', found: true },
  { path: '/blog/weekending-confusion', found: true },
  { path: '/blog/the-power-of-keeping-quiet', found: true },
  { path: '/blog/is-this-worth-sharing', found: true },
  { path: '/blog/a-boundary-is-not-an-argument', found: true },
  { path: '/blog/are-your-boundaries-protecting-your-peace-or-protecting-your-fear', found: true },
  { path: '/blog/enough-according-to-whom', found: true },
  { path: '/blog/birthing-your-authentic-self', found: true },
  { path: '/blog/failure-is-an-experience-not-an-identity', found: true },
  { path: '/blog/the-fence-has-a-gate', found: true },
  { path: '/blog/rebellious-guide-what-is-on-your-plate', found: true },
  { path: '/blog/balancing-act-why-practicing-balance-helps-you-stay-balanced', found: true },
  { path: '/blog/the-secret-strength-of-rest-days-why-pausing-makes-you-powerful', found: true },
  { path: '/recipes/orange-mango-bean-salad', found: true },
  { path: '/blog/ultra-processed-trap-eat-whole-live-whole', found: true },
  { path: '/blog/is-being-ferociously-independent-a-good-thing', found: true },
  { path: '/blog/the-gift-i-almost-forgot-to-accept', found: true },
  { path: '/blog/the-day-my-ankles-stole-the-show', found: true },
  { path: '/blog/curiosity-is-the-courage-to-let-your-life-surprise-you', found: true },
  { path: '/blog/the-power-of-the-pivot', found: true },
  { path: '/blog/looking-back', found: true },
  { path: '/blog/and-just-like-that', found: true },
  { path: '/blog/the-signature-that-started-talking', found: true },
  { path: '/blog/nobody-applauds-the-roots', found: true },
  { path: '/blog/become-her-first', found: true },
  { path: '/blog/awareness-is-the-work', found: true },
  { path: '/blog/the-front-is-marketing-the-back-is-information', found: true },
  { path: '/blog/the-ship-hasnt-sailed', found: true },
  { path: '/blog/keep-the-truth-change-the-route', found: true },
  { path: '/blog/when-the-door-cracks-open', found: true },
  { path: '/blog/the-stories-we-tell-ourselves', found: true },
  { path: '/blog/you-are-still-holding-the-pen', found: true },
  { path: '/blog/a-marker-beside-the-road', found: true },
  { path: '/recipes/kale-and-red-cabbage-salad-with-apples-and-dried-cherries', found: true },
  { path: '/recipes/big-bean-barley-and-sweet-potato-soup', found: true },
  { path: '/guides/esselstyn-plant-based-jumpstart', found: true },
  { path: '/guides/campbell-whole-food-plant-based-guide', found: true },
  { path: '/guides/suz-plant-based-starter', found: true },
  { path: '/speaking-events/eat-for-the-earth-santa-cruz', found: true },
];

test.describe('Public route matrix', () => {
  test('welcomes women of all ages on the homepage and in shared links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const title = 'Rebellious Aging | Age Boldly, Live Loudly';
    await expect(page).toHaveTitle(title);
    await expect(page.locator('.ra-hero')).toContainText('women of all ages');
    for (const [attribute, prefix] of [['property', 'og'], ['name', 'twitter']]) {
      await expect(page.locator(`meta[${attribute}="${prefix}:title"]`)).toHaveAttribute('content', title);
      await expect(page.locator(`meta[${attribute}="${prefix}:description"]`)).toHaveAttribute('content', /women of all ages/);
    }
  });

  for (const path of routeMatrix) {
    test(`renders ${path} successfully`, async ({ page }) => {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading').first()).toBeVisible();
      expect((await page.title()).trim().length).toBeGreaterThan(0);
      await expect(page.getByRole('button', { name: /share page/i })).toBeVisible();
    });
  }

  for (const { path } of dynamicChecks) {
    test(`handles dynamic/edge route ${path}`, async ({ page }) => {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('main')).toBeVisible();
      await expect(page.getByRole('button', { name: /share page/i })).toBeVisible();
    });
  }

  test('renders legacy not-found route', async ({ page }) => {
    const response = await page.goto('/404', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(404);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.getByText(/Not Found/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /share page/i })).toHaveCount(0);
  });

  test('redirects legacy longevity route to the health pillar', async ({ page }) => {
    await page.goto('/pillars/longevity', { waitUntil: 'domcontentloaded' });
    await page.waitForURL('**/pillars/health');
    await expect(page).toHaveURL(/\/pillars\/health$/);
    await expect(page.getByRole('heading').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /share page/i })).toBeVisible();
  });

  test('returns 404 for unknown static routes', async ({ page }) => {
    const missing = ['/does-not-exist', '/totally-missing-route'];
    for (const path of missing) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(404);
      await expect(page.locator('main')).toBeVisible();
      await expect(page.getByRole('button', { name: /share page/i })).toHaveCount(0);
    }
  });
});
