import { test, expect, type Page } from '@playwright/test';

// Thursday 12:00 IST (06:30 UTC). Reservation dates used below: Sat 12 Dec 2026 (tasting day), Mon 14 Dec 2026 (not).
const THU_NOON_IST = new Date('2026-12-10T06:30:00Z');

const mobile = { width: 390, height: 844 };

async function open(page: Page, at: Date = THU_NOON_IST) {
  await page.clock.setFixedTime(at);
  await page.route('https://wa.me/**', (r) => r.fulfill({ status: 200, body: 'ok' }));
  await page.goto('/');
}

// ---- Page basics ----------------------------------------------------------

test('home page loads with title and hero', async ({ page }) => {
  await open(page);
  await expect(page).toHaveTitle(/Maison Spice/);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByText('Concept site · all details illustrative').first()).toBeVisible();
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('404 page is styled and links home', async ({ page }) => {
  await page.goto('/does-not-exist');
  await expect(page.getByRole('heading', { name: 'We could not find that table.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute('href', '/');
});

// ---- Nav and mobile menu --------------------------------------------------

test.describe('mobile nav', () => {
  test.use({ viewport: mobile });

  test('mobile menu opens, Escape closes it and focus returns to the Menu button', async ({ page }) => {
    await open(page);
    const trigger = page.getByRole('button', { name: 'Menu', exact: true });
    await trigger.click();
    const overlay = page.locator('#mobile-menu');
    await expect(overlay).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Close', exact: true })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(overlay).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('focus stays inside the mobile menu while tabbing', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    const links = page.locator('#mobile-menu a, #mobile-menu button');
    const count = await links.count();
    for (let i = 0; i < count + 2; i++) await page.keyboard.press('Tab');
    await expect(page.locator('#mobile-menu')).toContainText('Reserve a table');
    const inside = await page.evaluate(() => !!document.activeElement?.closest('#mobile-menu'));
    expect(inside).toBe(true);
  });

  test('clicking a menu link closes the overlay', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.locator('#mobile-menu').getByRole('link', { name: 'Tasting' }).click();
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });
});

// ---- Open-now badge (Asia/Kolkata) ---------------------------------------

test.describe('open-now badge uses Asia/Kolkata, not the visitor zone', () => {
  test.use({ timezoneId: 'America/New_York' });

  const cases: [string, string, string][] = [
    ['2026-12-10T14:30:00Z', 'Open now · until 11 PM', '20:00 IST, dinner'],
    ['2026-12-10T06:30:00Z', 'Open now · until 3:30 PM', '12:00 IST, lunch opens'],
    ['2026-12-10T10:15:00Z', 'Opens at 7 PM', '15:45 IST, between services'],
    ['2026-12-10T10:00:00Z', 'Opens at 7 PM', '15:30 IST, lunch just closed'],
    ['2026-12-10T23:30:00Z', 'Opens at 12 PM', '05:00 IST, before lunch'],
  ];
  for (const [utc, label, note] of cases) {
    test(`${note} shows "${label}"`, async ({ page }) => {
      await open(page, new Date(utc));
      await expect(page.locator('[data-open-label]').first()).toHaveText(label);
    });
  }
});

// ---- Menu tabs and veg toggle --------------------------------------------

test('menu tabs switch panels and the veg-only switch hides non-veg dishes', async ({ page }) => {
  await open(page);
  const mains = page.getByRole('tab', { name: 'Signature mains' });
  await mains.click();
  await expect(page.locator('#panel-mains')).toBeVisible();
  await expect(page.locator('#panel-small')).toBeHidden();
  await expect(page.locator('#panel-mains li[data-veg="false"]').first()).toBeVisible();

  // The switch input is visually hidden; clicking its label toggles it.
  await page.getByText('Veg only', { exact: true }).click();
  await expect(page.getByRole('switch', { name: 'Veg only' })).toBeChecked();
  await expect(page.locator('#panel-mains li[data-veg="false"]').first()).toBeHidden();
  await expect(page.locator('#panel-mains li[data-veg="true"]').first()).toBeVisible();
});

test('menu tabs respond to arrow keys', async ({ page }) => {
  await open(page);
  await page.getByRole('tab', { name: 'Small plates' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'From the tandoor' })).toBeFocused();
  await expect(page.locator('#panel-tandoor')).toBeVisible();
});

// ---- Reservation form -----------------------------------------------------

test.describe('reservation form', () => {
  test('date input cannot start before today in Kolkata, and past dates are rejected', async ({ page }) => {
    await open(page);
    await expect(page.locator('#r-date')).toHaveAttribute('min', '2026-12-10');
    await page.locator('#r-date').fill('2026-12-01');
    await page.locator('#r-name').fill('Asha');
    await page.locator('#r-phone').fill('9876543210');
    await page.locator('input[name="time"]').first().check({ force: true });
    await page.getByRole('button', { name: 'Request this table' }).click();
    await expect(page.locator('#e-date')).toHaveText('Choose today or a later date.');
  });

  test('empty submit shows inline errors and a summary', async ({ page }) => {
    await open(page);
    await page.getByRole('button', { name: 'Request this table' }).click();
    await expect(page.locator('[data-error="form"]')).toContainText('Please check the highlighted fields.');
    await expect(page.locator('#e-date')).toBeVisible();
    await expect(page.locator('#e-name')).toHaveText('Enter your name.');
    await expect(page.locator('#e-phone')).toHaveText('Enter a 10-digit Indian mobile number.');
  });

  test('guests stepper stops at 10 and the private-dining route is always visible', async ({ page }) => {
    await open(page);
    const plus = page.locator('[data-guests="1"]');
    for (let i = 0; i < 20; i++) await plus.click({ force: true }).catch(() => {});
    await expect(page.locator('[data-guests-value]')).toHaveText('10');
    await expect(plus).toBeDisabled();
    await expect(page.getByRole('link', { name: 'More than 10 guests? Ask about private dining' })).toBeVisible();
  });

  test('tasting option is disabled on a Monday with a visible Thursday to Sunday note, and enabled on Saturday dinner', async ({ page }) => {
    await open(page);
    await page.locator('input[name="service"][value="Dinner"]').check({ force: true });
    await page.locator('#r-date').fill('2026-12-14'); // Monday
    const tasting = page.locator('[data-tasting]');
    await expect(tasting).toBeDisabled();
    await expect(page.locator('[data-tasting-note]')).toContainText('Thursday to Sunday, dinner only');

    await page.locator('#r-date').fill('2026-12-12'); // Saturday
    await expect(tasting).toBeEnabled();
  });

  test('tasting option is disabled for lunch even on a Saturday', async ({ page }) => {
    await open(page);
    await page.locator('#r-date').fill('2026-12-12');
    await page.locator('input[name="service"][value="Lunch"]').check({ force: true });
    await expect(page.locator('[data-tasting]')).toBeDisabled();
  });

  test('WhatsApp booking link carries date, time and guests', async ({ page }) => {
    await open(page);
    await page.locator('#r-date').fill('2026-12-12');
    await page.locator('input[name="service"][value="Dinner"]').check({ force: true });
    await page.locator('input[name="time"][value="19:30"]').check({ force: true });
    await page.locator('[data-guests="1"]').click();
    await page.locator('#r-name').fill('Asha Rao');
    await page.locator('#r-phone').fill('9876543210');
    await page.getByRole('button', { name: 'Request this table' }).click();

    const href = decodeURIComponent(await page.locator('[data-whatsapp-link]').getAttribute('href') ?? '');
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(href).toContain('Date: Sat 12 Dec 2026');
    expect(href).toContain('Time: 7:30 PM (Dinner)');
    expect(href).toContain('Guests: 3');
    await expect(page.locator('[data-success]')).toBeVisible();
  });
});

// ---- Gallery lightbox -----------------------------------------------------

test('gallery lightbox opens and closes with Escape', async ({ page }) => {
  await open(page);
  const lightbox = page.locator('#lightbox');
  await page.locator('#gallery button[data-open="0"]').click();
  await expect(lightbox).toHaveAttribute('open', '');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#lightbox [data-slide]:not([hidden])')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(lightbox).not.toHaveAttribute('open', '');
});

// ---- FAQ accordion --------------------------------------------------------

test('FAQ accordion opens one answer and closes it again', async ({ page }) => {
  await open(page);
  const first = page.locator('#faq details').first();
  await expect(first).not.toHaveAttribute('open', '');
  await first.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  await expect(first.locator('p')).toBeVisible();
  await first.locator('summary').click();
  await expect(first).not.toHaveAttribute('open', '');
});
