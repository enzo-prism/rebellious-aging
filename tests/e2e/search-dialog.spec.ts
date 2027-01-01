import { expect, test } from '@playwright/test';

test.describe('Command palette', () => {
  test('opens from keyboard and supports query input', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('footer')).toContainText(/© \d{4} Rebellious Aging/);

    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+K' : 'Control+K');
    await expect(page.locator('[role=\"dialog\"]')).toBeVisible();
    await expect(page.getByPlaceholder('Search recipes, blog posts, speaking events, nutrition...')).toBeVisible();

    await page.getByPlaceholder('Search recipes, blog posts, speaking events, nutrition...').fill('recipes');
    await expect(page.getByRole('dialog').getByRole('option').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
});


test('typing and keyboard navigation work while the palette index is loading', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  let releaseIndex!: () => void;
  const gate = new Promise<void>((resolve) => { releaseIndex = resolve; });
  await page.route('**/search-index.json*', async (route) => {
    await gate;
    await route.fulfill({ json: [{
      id: 'slow-recipe', type: 'recipe', title: 'Everyday Recipes',
      path: '/recipes', summary: 'Simple recipes for everyday meals.',
    }] });
  });
  await page.goto('/');
  // The shortcut listener is attached during hydration, after the initial HTML loads.
  await expect(page.locator('footer')).toContainText(/© \d{4} Rebellious Aging/);
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+K' : 'Control+K');
  const dialog = page.getByRole('dialog', { name: 'Search Rebellious Aging' });
  await expect(dialog.getByRole('status')).toContainText('Loading search');
  await dialog.getByRole('combobox').fill('recipes');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  expect(errors).toEqual([]);
  await expect(dialog.getByRole('combobox')).toHaveValue('recipes');
  releaseIndex();
  const result = dialog.getByRole('option', { name: /Everyday Recipes/ });
  await expect(result).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/recipes\/?$/);
  expect(errors).toEqual([]);
});

test('new searches keep the highlighted result in view on short screens', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 320 });
  await page.goto('/blog');
  await page.getByRole('button', { name: 'Open search' }).click();
  const dialog = page.getByRole('dialog', { name: 'Search Rebellious Aging' });
  const input = dialog.getByRole('combobox');
  const first = dialog.getByRole('option').first();
  await expect(first).toBeVisible();

  await input.fill('plant');
  await expect(first).toContainText(/plant/i);
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await expect(first).toBeInViewport({ ratio: 1 });
  await input.press('ArrowDown');
  await expect(dialog.getByRole('option').nth(1)).toBeInViewport({ ratio: 1 });

  await dialog.getByRole('button', { name: 'Recipes', exact: true }).click();
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await input.press('ArrowDown');
  await dialog.getByRole('button', { name: 'All', exact: true }).click();
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await expect(first).toBeInViewport({ ratio: 1 });

  await page.setViewportSize({ width: 390, height: 844 });
  await input.fill('style');
  await expect(first).toContainText(/style/i);
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await expect(first).toBeInViewport({ ratio: 1 });
  await dialog.getByRole('button', { name: 'Close search' }).click();
  await expect(dialog).toBeHidden();
});
