import { test, expect } from '@playwright/test';

test('all routes use system typography without font downloads', async ({ page }) => {
  const fontRequests: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'font') fontRequests.push(request.url());
  });
  await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
  for (const route of ['/', '/journey-1337/', '/resume/', '/not-a-page/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('body')).toHaveCSS('font-family', /-apple-system.*SF Pro Display.*Arial/);
    for (const heading of await page.locator('h1, h2').all()) {
      await expect(heading).toHaveCSS('font-family', /-apple-system/);
    }
    expect(await page.locator('link[as="font"]').count()).toBe(0);
  }
  expect(fontRequests).toEqual([]);
});

for (const width of [320, 390, 768, 1440]) {
  test(`project evidence and skill rows fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
    await page.goto('/');
    await expect(page.locator('.stats-process .sr-only')).toHaveText('Learn. Implement. Break. Fix.');
    await expect(page.locator('.stats-bar')).not.toContainText(/Enterprise-Level|1337|C\/C\+\+/);
    expect(await page.locator('.stats-bar').evaluate(el => Math.abs(el.getBoundingClientRect().width - innerWidth))).toBeLessThanOrEqual(1);
    await expect(page.locator('.skill-row')).toHaveCount(3);
    await expect(page.locator('.skill-row dd').first()).toHaveCSS('font-family', /SF Mono.*ui-monospace/);
    await expect(page.locator('.request-flow li')).toHaveCount(4);
    await expect(page.locator('.http-message')).toContainText('GET /index.html HTTP/1.1');
    await expect(page.locator('.shell-session')).toContainText('echo hello | wc -c');
    const image = page.locator('.render-frame img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    for (const element of await page.locator('.project-art, .skill-row, .http-message, .shell-session').all()) {
      expect(await element.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('project galleries retain keyboard controls and show uncropped screenshots', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
  await page.goto('/');
  for (const name of ['TaskFlow', 'PageTurner']) {
    const gallery = page.getByRole('figure', { name: `${name} screenshots` });
    const initial = await gallery.locator('img').getAttribute('src');
    const next = gallery.getByRole('button', { name: `Next ${name} screenshot` });
    await next.focus();
    await page.keyboard.press('Enter');
    await expect(gallery.locator('img')).not.toHaveAttribute('src', initial!);
    await expect(gallery.locator('img')).toHaveCSS('object-fit', 'contain');
    await gallery.getByRole('button', { name: `Previous ${name} screenshot` }).click();
    await expect(gallery.locator('img')).toHaveAttribute('src', initial!);
  }
});

test('quote ribbon pauses offscreen, supports pause, and respects reduced motion', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
  await page.goto('/');
  const ribbon = page.locator('.stats-process');
  const track = ribbon.locator('.process-track');
  await ribbon.scrollIntoViewIfNeeded();
  await expect(track).toHaveCSS('animation-play-state', 'running');
  await page.getByRole('button', { name: 'Pause quote animation' }).click();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await page.getByRole('button', { name: 'Play quote animation' }).click();
  await expect(track).toHaveCSS('animation-play-state', 'running');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ribbon.scrollIntoViewIfNeeded();
  await expect(track).toHaveCSS('animation-name', 'none');
  await expect(ribbon.locator('.process-copy').last()).toBeHidden();
  await expect(ribbon.locator('button')).toBeHidden();
  expect(await track.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
