import { test, expect } from '@playwright/test';
import { runShellDemo } from '../lib/shell-demo';

test('browser command subset handles quoted pipes, UTF-8, and invalid syntax', () => {
  expect(runShellDemo('echo hello | wc -c')).toBe('6\n');
  expect(runShellDemo('echo "a|b" | wc -c')).toBe('4\n');
  expect(runShellDemo("echo -n 'é' | wc -c")).toBe('2\n');
  expect(runShellDemo('echo "" | wc -l')).toBe('1\n');
  expect(runShellDemo('cat notes.txt | wc -l')).toBe('3\n');
  expect(runShellDemo('pwd')).toBe('/demo/minishell\n');
  expect(runShellDemo('ls')).toContain('README.txt');
  expect(runShellDemo('cat missing')).toContain('file not found');
  expect(runShellDemo('cat constructor')).toContain('file not found');
  expect(runShellDemo('echo "oops')).toContain('unclosed quote');
  expect(runShellDemo('echo hi |')).toContain('expected a command');
  expect(runShellDemo('echo hi > file')).toContain('not supported');
  expect(runShellDemo('rm file')).toContain('command not supported');
});

for (const width of [320, 1440]) {
  test(`interactive shell accepts keyboard input at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('portfolio:intro-seen', 'true'));
    await page.goto('/');
    const input = page.getByRole('textbox', { name: 'Shell command' });
    const log = page.getByRole('log', { name: 'Shell output' });
    await input.fill('echo "hello visitor" | wc -w');
    await input.press('Enter');
    await expect(log.locator('.shell-output').last()).toHaveText('2');
    await input.fill('echo "<script>alert(1)</script>"');
    await input.press('Enter');
    await expect(log.locator('.shell-output').last()).toHaveText('<script>alert(1)</script>');
    await input.fill('help');
    await page.getByRole('button', { name: 'Run', exact: true }).click();
    await expect(log.locator('.shell-output').last()).toContainText('virtual workspace');
    await input.fill('clear');
    await input.press('Enter');
    await expect(log.locator('.shell-entry')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
