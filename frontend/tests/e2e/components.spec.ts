import { expect, test } from 'playwright/test';

test('reusable form controls support browser keyboard and mobile interactions', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/tests/e2e/fixtures/components.html');

  const pendingButton = page.getByRole('button', { name: 'Loading' });
  await expect(pendingButton).toBeDisabled();
  await expect(
    page.getByRole('heading', { name: 'Isolated component checks' }),
  ).toBeVisible();

  const password = page.getByLabel('Test password');
  await password.fill('Testpassword1');
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');

  const search = page.getByRole('combobox', { name: 'Search' });
  await search.fill('fixture');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText(
    'Selected: Fixture result',
  );

  const menuTrigger = page.getByRole('button', { name: 'Test menu' });
  await menuTrigger.focus();
  await page.keyboard.press('ArrowDown');
  await expect(
    page.getByRole('menuitem', { name: 'Fixture action' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toContainText('Menu action selected');

  const openDialog = page.getByRole('button', { name: 'Open confirmation' });
  await openDialog.click();
  const dialog = page.getByRole('dialog', { name: 'Test confirmation' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Confirm' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(openDialog).toBeFocused();
});

test('does not expose a component demonstration page in production routes', async ({
  page,
}) => {
  await page.goto('/components');
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible();
});
