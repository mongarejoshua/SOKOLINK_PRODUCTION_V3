import { expect, test } from 'playwright/test';

const viewportSizes = [
  [320, 568],
  [360, 800],
  [375, 667],
  [390, 844],
  [412, 915],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [3840, 2160],
] as const;

test('responsive audit has no horizontal overflow on major public surfaces', async ({
  page,
}) => {
  test.setTimeout(180_000);

  for (const [width, height] of viewportSizes) {
    await page.setViewportSize({ width, height });
    for (const route of [
      '/',
      '/customer/login',
      '/customer/register',
      '/customer/location',
      '/customer/categories',
      '/help',
      '/contact',
    ]) {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: window.innerWidth,
      }));
      expect(
        dimensions.documentWidth,
        `${route} overflowed at ${width}x${height}`,
      ).toBeLessThanOrEqual(dimensions.viewportWidth);
    }
  }
});

test('authentication headers keep logo left and portal controls accessible', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/customer/login');

  const logo = page.locator('.auth-layout-header .brand-logo-link');
  const portalSwitcher = page.locator('.auth-layout-header .portal-switcher');
  await expect(logo).toBeVisible();
  await expect(portalSwitcher).toBeVisible();

  const logoBox = await logo.boundingBox();
  const switcherBox = await portalSwitcher.boundingBox();
  if (!logoBox || !switcherBox) throw new Error('Auth header elements missing');

  expect(logoBox.x).toBeLessThanOrEqual(switcherBox.x);
  await expect(
    page.getByRole('link', { name: 'Home', exact: true }).first(),
  ).toBeVisible();
});

test('homepage and footer use Bootstrap responsive grids', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/');

  await expect(page.locator('.marketplace-hero .row')).toBeVisible();
  await expect(page.locator('.marketplace-category-grid')).toHaveCount(0);
  await expect(page.locator('.marketplace-home .row-cols-xl-6')).toBeVisible();
  await expect(page.locator('.site-footer .row-cols-xl-6')).toBeVisible();

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(
    dimensions.viewportWidth,
  );
});
