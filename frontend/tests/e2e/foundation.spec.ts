import { expect, test } from 'playwright/test';

test('renders the foundation, ordered portal switcher and implemented footer links', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByText(/Local commerce across Kenya/i)).toBeVisible();
  await expect(page.locator('.portal-switcher .nav-link')).toHaveText([
    'Admin',
    'Rider',
    'Vendor',
    'Customer',
  ]);
  await expect(
    page
      .getByRole('navigation', { name: 'Customer support' })
      .getByRole('link', {
        name: 'Help Centre',
      }),
  ).toHaveAttribute('href', '/help');
});

test('fails closed on all protected portal routes without verified authorization', async ({
  page,
}) => {
  for (const portal of ['admin', 'rider', 'vendor']) {
    await page.goto(`/${portal}`);
    await expect(
      page.getByRole('heading', { name: 'Authentication required' }),
    ).toBeVisible();
    await expect(
      page.locator(`.portal-switcher a[href="/${portal}"]`),
    ).toHaveAttribute('aria-current', 'page');
  }

  await expect(
    page.getByRole('navigation', { name: 'Admin navigation' }),
  ).toHaveCount(0);
  await expect(page.getByText(/private platform records/i)).toHaveCount(0);
});

test('supports mobile portal switching and customer offcanvas navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const portalMenuButton = page.locator(
    'button[aria-controls="portal-navigation-links"]',
  );
  await portalMenuButton.click();
  await expect(portalMenuButton).toHaveAttribute('aria-expanded', 'true');
  await page
    .getByRole('navigation', { name: 'Switch application portal' })
    .getByRole('link', { name: 'Admin', exact: true })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Authentication required' }),
  ).toBeVisible();
  await expect(
    page.locator('.portal-switcher a[href="/admin"]'),
  ).toHaveAttribute('aria-current', 'page');

  await page.getByRole('button', { name: 'Open portal navigation' }).click();
  await page.getByRole('link', { name: 'Customer', exact: true }).click();
  await expect(
    page.getByRole('heading', {
      name: 'Shop smarter. Discover local businesses.',
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: 'Primary customer navigation' }),
  ).toBeVisible();

  const customerMenuButton = page.getByRole('button', {
    name: 'Open customer navigation',
  });
  await customerMenuButton.click();
  const customerDialog = page.getByRole('dialog', {
    name: 'Customer navigation',
  });
  await expect(customerDialog).toBeVisible();
  await expect(
    customerDialog.getByRole('link', { name: 'Categories' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(customerDialog).toBeHidden();
  await expect(customerMenuButton).toBeFocused();

  await customerMenuButton.click();
  await customerDialog.getByRole('link', { name: 'Categories' }).click();
  await expect(page.getByRole('heading', { name: 'Categories' })).toBeVisible();
  await expect(page.locator('html')).toHaveJSProperty('scrollWidth', 390);
});

test('supports nested direct URLs, refresh and route-specific titles', async ({
  page,
}) => {
  await page.goto('/customer/search');
  await expect(
    page.getByRole('heading', { name: 'Search', exact: true }),
  ).toBeVisible();
  await expect(page).toHaveTitle('Search | SokoLink');
  await expect(
    page.locator('.customer-desktop-navigation a[href="/customer/search"]'),
  ).toHaveAttribute('aria-current', 'page');

  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Search', exact: true }),
  ).toBeVisible();
  await expect(page).toHaveTitle('Search | SokoLink');

  await page.goto('/admin/applications/verification');
  await expect(page).toHaveURL(/\/auth-required$/);
  await expect(
    page.getByRole('heading', { name: 'Authentication required' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Authentication required' }),
  ).toBeVisible();
  await expect(
    page.locator('.portal-switcher a[href="/admin"]'),
  ).toHaveAttribute('aria-current', 'page');
  await expect(
    page.getByRole('navigation', { name: 'Admin navigation' }),
  ).toHaveCount(0);
});

test('shows access, approval, error and not-found pages', async ({ page }) => {
  await page.goto('/403');
  await expect(
    page.getByRole('heading', { name: 'Access denied' }),
  ).toBeVisible();

  await page.goto('/approval-pending');
  await expect(
    page.getByRole('heading', { name: 'Approval pending' }),
  ).toBeVisible();

  await page.goto('/404');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();

  await page.goto('/unrecognized-route');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
});

test('renders authentication interfaces and switches portals without granting access', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto('/customer/login');
  await expect(
    page.getByRole('heading', { name: 'Welcome back to SokoLink' }),
  ).toBeVisible();
  await expect(
    page.getByRole('list', { name: 'Password requirements' }),
  ).toHaveCount(0);
  await expect(
    page.locator('.auth-layout-header .portal-switcher .navbar-nav'),
  ).toHaveCSS('flex-direction', 'row');
  await expect(
    page.locator('.portal-switcher a[href="/customer/login"]'),
  ).toHaveAttribute('aria-current', 'page');

  await page.getByRole('link', { name: 'Admin', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Administrator sign in' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Create Admin Account' }),
  ).toHaveCount(0);

  await page.goto('/customer/register');
  await expect(
    page.getByRole('heading', { name: 'Create customer account' }),
  ).toBeVisible();

  await page.goto('/vendor/register');
  await expect(
    page.getByRole('heading', { name: 'Apply to become a vendor' }),
  ).toBeVisible();

  await page.goto('/rider/register');
  await expect(
    page.getByRole('heading', { name: 'Apply to become a rider' }),
  ).toBeVisible();

  await page.goto('/admin/register');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
});

test('supports customer location and category navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/customer/location');
  await expect(
    page.getByRole('heading', { name: 'Select or change your location' }),
  ).toBeVisible();

  await page
    .getByRole('combobox', { name: /County/ })
    .selectOption('county-ke-034');
  await expect(
    page.getByRole('combobox', { name: /Town or service centre/ }),
  ).toBeEnabled();
  await page
    .getByRole('combobox', { name: /Town or service centre/ })
    .selectOption('town-ke-034-ongata-rongai');
  await expect(
    page.getByRole('button', { name: 'Use this location' }),
  ).toBeEnabled();

  await page.goto('/customer/categories');
  await expect(
    page.getByRole('heading', { name: 'Product categories' }),
  ).toBeVisible();
  await page
    .getByRole('searchbox', { name: 'Search categories' })
    .fill('Mobile');
  await expect(page.getByRole('link', { name: /Mobile phones/ })).toBeVisible();
});

test('returns home from every authentication surface and serves public pages', async ({
  page,
}) => {
  test.setTimeout(180_000);
  const authRoutes = [
    '/customer/login',
    '/customer/register',
    '/vendor/login',
    '/vendor/register',
    '/rider/login',
    '/rider/register',
    '/admin/login',
    '/auth/forgot-password',
    '/auth/reset-password',
    '/auth/verify-email',
    '/auth/verify-phone',
    '/auth/mfa',
    '/auth/session-expired',
    '/auth/callback',
  ];

  for (const route of authRoutes) {
    await page.goto(route);
    await expect(
      page.getByRole('link', { name: 'SokoLink', exact: true }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Home', exact: true }).first(),
    ).toBeVisible();
  }

  await page.goto('/customer/login');
  await page.getByRole('link', { name: 'Home', exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole('heading', {
      name: 'Shop smarter. Discover local businesses.',
      exact: true,
    }),
  ).toBeVisible();

  const publicRoutes = [
    '/about',
    '/how-it-works',
    '/mission',
    '/help',
    '/faq',
    '/contact',
    '/delivery-information',
    '/locations',
    '/partners/vendors',
    '/legal/privacy',
  ];
  for (const route of publicRoutes) {
    await page.goto(route);
    await expect(page.locator('#main-content')).toBeVisible();
  }

  await page.goto('/help');
  await page.getByPlaceholder('Search a topic').fill('GPS');
  await page.getByText('Are GPS coordinates stored?', { exact: true }).click();
  await expect(page.getByText(/coordinates are stored/)).toBeVisible();
  await page.getByPlaceholder('Search a topic').fill('nothing-can-match-this');
  await expect(page.getByRole('status')).toContainText('No help articles');
});
