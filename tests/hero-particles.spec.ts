import { test, expect } from '@playwright/test';

test('hero particles respond to the pointer, settle, and release offscreen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
  await page.goto('/');
  const word = page.locator('.hero-developer');
  await expect(word).toHaveAttribute('data-particles', 'ready');
  await expect.poll(() => word.evaluate(el => el.getAnimations().every(a => a.playState === 'finished'))).toBe(true);
  const canvas = word.locator('canvas');
  const initial = await canvas.evaluate(el => (el as HTMLCanvasElement).toDataURL());
  const point = await canvas.evaluate(el => {
    const canvas = el as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    const pixels = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let y = Math.floor(canvas.height / 3); y < canvas.height; y++) {
      for (let x = Math.floor(canvas.width * .7); x < canvas.width; x++) {
        if (pixels[(y * canvas.width + x) * 4 + 3] > 128) return { x: rect.left + x * rect.width / canvas.width, y: rect.top + y * rect.height / canvas.height };
      }
    }
    throw new Error('No rendered letter particles found');
  });
  await page.mouse.move(point.x, point.y);
  await expect.poll(() => canvas.evaluate(el => (el as HTMLCanvasElement).toDataURL())).not.toBe(initial);
  await page.mouse.move(0, 0);
  await expect.poll(() => canvas.evaluate(el => (el as HTMLCanvasElement).toDataURL())).toBe(initial);
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(word).not.toHaveAttribute('data-particles', 'ready');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(word).toHaveAttribute('data-particles', 'ready');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(word).not.toHaveAttribute('data-particles', 'ready');
  await expect(word.locator('.hero-word-text')).toHaveCSS('opacity', '1');
});

test('touch devices retain static hero lettering without particle initialization', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
  await page.goto('/');
  await expect(page.locator('.hero-backend')).not.toHaveAttribute('data-particles', 'ready');
  await expect(page.locator('.hero-developer .hero-word-text')).toHaveCSS('opacity', '1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await context.close();
});
