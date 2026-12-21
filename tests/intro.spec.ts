import { test, expect } from '@playwright/test';

test('intro opens the portfolio automatically after showing the logo', async ({ page }) => {
  await page.goto('/');
  const overlay = page.getByRole('dialog');
  await expect(overlay).toHaveAttribute('data-phase', 'name');
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await expect(page.locator('#main')).toHaveAttribute('inert', '');
  await expect(page.locator('.intro-name')).toHaveCSS('visibility', 'visible');
  await expect(overlay).toHaveAttribute('data-phase', 'logo');
  await expect.poll(() => page.locator('.intro-logo').evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThanOrEqual(0.99);
  await expect(overlay).toHaveCount(0);
  await expect(page.locator('#main')).not.toHaveAttribute('inert');
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await expect(page.locator('#main')).toBeFocused();
  await page.getByRole('navigation').getByRole('link', { name: 'Work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
});

test('reduced motion allows immediate keyboard dismissal', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('dialog')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('dialog')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('mobile tap reveals the portfolio', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  expect(await page.locator('.intro-overlay').boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 844 });
  await page.mouse.click(40, 180);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Close', exact: true })).toHaveAttribute('aria-expanded', 'true');
});

test('portfolio stays accessible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('.intro-overlay')).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await context.close();
});
