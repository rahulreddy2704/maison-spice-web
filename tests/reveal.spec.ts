import { test, expect } from '@playwright/test';

// Real clock on purpose: a frozen clock stops GSAP's ticker, so reveals never run.
const mobile = { width: 390, height: 844 };

test('tasting course list reveals on a 390px screen', async ({ page }) => {
  await page.setViewportSize(mobile);
  await page.route('https://wa.me/**', (r) => r.fulfill({ status: 200, body: 'ok' }));
  await page.goto('/');
  const items = page.locator('#tasting ol li');
  const count = await items.count();
  expect(count).toBeGreaterThan(0);
  // Scroll the list into view the way a reader would, in steps.
  await page.evaluate(async () => {
    const el = document.querySelector('#tasting ol')!;
    const top = el.getBoundingClientRect().top + window.scrollY - 200;
    for (let y = window.scrollY; y < top; y += 200) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    window.scrollTo(0, top);
  });
  for (let i = 0; i < count; i++) {
    await expect(items.nth(i)).toHaveCSS('opacity', '1', { timeout: 5000 });
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every reveal element is visible and all copy is present', async ({ page }) => {
    await page.setViewportSize(mobile);
    await page.goto('/');
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal] *, [data-reveal-words] span')]
        .filter((el) => parseFloat(getComputedStyle(el).opacity) < 1)
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(hidden).toEqual([]);
    await expect(page.locator('#tasting ol li').first()).toBeVisible();
    await expect(page.locator('#tasting ol li')).toHaveCount(7);
    await expect(page.locator('[data-reveal-words]').first()).toContainText('We honour the recipes');
  });
});
