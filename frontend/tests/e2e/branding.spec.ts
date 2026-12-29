import { expect, test } from 'playwright/test';

test('loads Alan Sans locally and renders the branded navigation and favicon', async ({
  page,
}) => {
  const failedRequests: string[] = [];
  page.on('requestfailed', (request) => {
    failedRequests.push(request.url());
  });

  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      name: 'Shop smarter. Discover local businesses.',
      exact: true,
    }),
  ).toBeVisible();
  const font = await page.evaluate(async () => {
    const loadedFaces = await document.fonts.load(
      '400 16px "Alan Sans Variable"',
    );
    const bodyFontFamily = getComputedStyle(document.body).fontFamily;
    const navigationFontFamily = getComputedStyle(
      document.querySelector('.navbar-brand')!,
    ).fontFamily;
    return {
      loadedAlanSans: loadedFaces.some(
        (face) =>
          face.family.includes('Alan Sans Variable') &&
          face.status === 'loaded',
      ),
      loadedWeightRange: loadedFaces[0]?.weight,
      loadedStyle: loadedFaces[0]?.style,
      loadedDisplay: loadedFaces[0]?.display,
      bodyFontFamily,
      navigationFontFamily,
    };
  });

  expect(font.loadedAlanSans).toBe(true);
  expect(font.loadedWeightRange).toBe('300 900');
  expect(font.loadedStyle).toBe('normal');
  expect(font.loadedDisplay).toBe('swap');
  expect(font.bodyFontFamily).toContain('Alan Sans Variable');
  expect(font.navigationFontFamily).toContain('Alan Sans Variable');
  await expect(page).toHaveTitle('Home | SokoLink');
  await expect(
    page.getByRole('link', { name: 'SokoLink', exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Local commerce across Kenya/i)).toBeVisible();

  const iconFontFamily = await page
    .locator('.portal-switcher .bi-person')
    .evaluate((icon) => getComputedStyle(icon, '::before').fontFamily);
  expect(iconFontFamily.toLowerCase()).toContain('bootstrap-icons');

  const logoNaturalWidth = await page
    .locator('.navbar-brand img')
    .evaluate((image) => (image as HTMLImageElement).naturalWidth);
  expect(logoNaturalWidth).toBeGreaterThan(0);

  const faviconResponse = await page.request.get('/favicon.svg');
  expect(faviconResponse.ok()).toBe(true);
  expect(await faviconResponse.text()).toContain('#16A34A');
  expect(failedRequests).toEqual([]);
  const externalResources = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .map((resource) => new URL(resource.name))
      .filter(
        (resource) =>
          resource.protocol === 'http:' || resource.protocol === 'https:',
      )
      .filter((resource) => resource.origin !== window.location.origin)
      .map((resource) => resource.href),
  );
  expect(externalResources).toEqual([]);
});

test('keeps the portal switcher ordered and right-aligned on desktop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  const links = page.locator('.portal-switcher .nav-link');
  await expect(links).toHaveText(['Admin', 'Rider', 'Vendor', 'Customer']);
  const linkPositions = await Promise.all(
    [0, 1, 2, 3].map(async (index) => {
      const box = await links.nth(index).boundingBox();
      if (!box) {
        throw new Error(`Portal link ${index} has no visible bounding box`);
      }
      return { left: box.x, right: box.x + box.width };
    }),
  );

  expect(
    linkPositions.every(
      (position, index) =>
        index === 0 || position.left > linkPositions[index - 1]!.left,
    ),
  ).toBe(true);
  expect(linkPositions[0]!.left).toBeGreaterThan(640);
  expect(linkPositions[3]!.right).toBeLessThanOrEqual(1280);
});

test('keeps public and protected route shells within supported viewport widths', async ({
  page,
}) => {
  test.setTimeout(180_000);
  const viewportWidths = [360, 390, 576, 768, 1024, 1280, 1440, 1920];
  const failedRequests: string[] = [];
  const browserErrors: string[] = [];
  let initialHomeLoaded = false;
  page.on('requestfailed', (request) => failedRequests.push(request.url()));
  page.on('pageerror', (error) => browserErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      browserErrors.push(message.text());
    }
  });

  await page.goto('/');
  await page.evaluate(async () => {
    await Promise.all([
      document.fonts.load('400 16px "Alan Sans Variable"'),
      document.fonts.load('16px "bootstrap-icons"'),
    ]);
    await document.fonts.ready;
  });

  for (const width of viewportWidths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/customer', '/vendor', '/rider', '/admin']) {
      if (route === '/' && !initialHomeLoaded) {
        initialHomeLoaded = true;
      } else {
        await page.goto(route);
      }
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => resolve()),
          ),
      );

      if (route === '/') {
        await expect(
          page.getByRole('heading', {
            name: 'Shop smarter. Discover local businesses.',
            exact: true,
          }),
        ).toBeVisible();
      } else if (route === '/customer') {
        await expect(
          page.getByRole('heading', {
            name: 'Shop smarter. Discover local businesses.',
            exact: true,
          }),
        ).toBeVisible();
      } else if (route !== '/') {
        await expect(
          page.getByRole('heading', {
            name: 'Authentication required',
          }),
        ).toBeVisible();
        await expect(
          page.locator(`.portal-switcher .nav-link[href="${route}"]`),
        ).toHaveAttribute('aria-current', 'page');
      }

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: window.innerWidth,
      }));
      expect(
        dimensions.documentWidth,
        `document width ${dimensions.documentWidth}px exceeded viewport ${dimensions.viewportWidth}px on ${route} at ${width}px`,
      ).toBeLessThanOrEqual(dimensions.viewportWidth);
    }
  }

  expect(failedRequests).toEqual([]);
  expect(browserErrors).toEqual([]);
});

test('keeps navbar and footer logos top-left and linked to the homepage', async ({
  page,
}) => {
  test.setTimeout(180_000);
  const viewportWidths = [360, 390, 576, 768, 1024, 1280, 1440, 1920];
  const routes = [
    '/',
    '/customer/location',
    '/customer/login',
    '/vendor/login',
    '/rider/login',
    '/admin/login',
  ];

  for (const width of viewportWidths) {
    await page.setViewportSize({ width, height: 900 });

    for (const route of routes) {
      await page.goto(route);

      const navbarLogo = page.locator('.brand-logo-link--navbar').first();
      await expect(navbarLogo).toBeVisible();
      const navbarBox = await navbarLogo.boundingBox();
      if (!navbarBox) throw new Error(`Navbar logo has no box on ${route}`);
      expect(navbarBox.x).toBeGreaterThanOrEqual(0);
      expect(navbarBox.x).toBeLessThan(width * 0.25);

      await navbarLogo.click();
      await expect(page).toHaveURL(/\/$/);

      await page.goto(route);
      const footerLogo = page.getByRole('link', { name: 'SokoLink home' });
      await footerLogo.scrollIntoViewIfNeeded();
      await expect(footerLogo).toBeVisible();
      const footerBox = await footerLogo.boundingBox();
      if (!footerBox) throw new Error(`Footer logo has no box on ${route}`);
      expect(footerBox.x).toBeGreaterThanOrEqual(0);
      expect(footerBox.x).toBeLessThan(width * 0.25);

      await footerLogo.click();
      await expect(page).toHaveURL(/\/$/);
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const mobileLogo = page.locator('.brand-logo-link--navbar').first();
  const mobileMenu = page.locator('.navbar-toggler');
  await expect(mobileLogo).toBeVisible();
  await expect(mobileMenu).toBeVisible();
  const logoBox = await mobileLogo.boundingBox();
  const menuBox = await mobileMenu.boundingBox();
  if (!logoBox || !menuBox) throw new Error('Mobile logo or menu has no box');
  expect(menuBox.x).toBeGreaterThan(logoBox.x);
  expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(390);
});

test('provides visible keyboard focus and accessible interactive colors', async ({
  page,
}) => {
  await page.goto('/vendor');
  await expect(
    page.getByRole('heading', { name: 'Authentication required' }),
  ).toBeVisible();
  await page.keyboard.press('Tab');

  const focusedElement = await page.evaluate(() => {
    const element = document.activeElement;
    const style = element ? getComputedStyle(element) : null;
    return {
      isSkipLink: element?.classList.contains('skip-link') ?? false,
      outlineStyle: style?.outlineStyle,
      outlineWidth: style?.outlineWidth,
      outlineColor: style?.outlineColor,
    };
  });

  expect(focusedElement.isSkipLink).toBe(true);
  expect(focusedElement.outlineStyle).toBe('solid');
  expect(focusedElement.outlineWidth).toBe('3px');
  expect(focusedElement.outlineColor).toBe('rgb(21, 128, 61)');

  const contrast = await page.evaluate(() => {
    const parse = (value: string) => {
      if (value.startsWith('#')) {
        const hex = value.slice(1);
        if (hex.length !== 6) {
          throw new Error(`Expected a six-digit hex color, received ${value}`);
        }
        return [0, 2, 4].map(
          (offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255,
        );
      }

      const match = value.match(/\d+/g);
      if (!match || match.length < 3) {
        throw new Error(`Expected an RGB color, received ${value}`);
      }
      return match.slice(0, 3).map((channel) => Number(channel) / 255);
    };
    const luminance = (value: string) => {
      const channels = parse(value).map((channel) =>
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4,
      );
      return (
        0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!
      );
    };
    const ratio = (foreground: string, background: string) => {
      const foregroundLuminance = luminance(foreground);
      const backgroundLuminance = luminance(background);
      return (
        (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
        (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
      );
    };

    const rootStyles = getComputedStyle(document.documentElement);
    const primaryAction = rootStyles
      .getPropertyValue('--sl-primary-hover')
      .trim();
    const primaryBrand = rootStyles.getPropertyValue('--sl-primary').trim();
    const background = rootStyles.getPropertyValue('--sl-surface').trim();
    const backLink = document.querySelector<HTMLAnchorElement>(
      '.access-panel a.btn-outline-primary',
    );
    const linkStyle = backLink ? getComputedStyle(backLink) : null;
    const panel = document.querySelector<HTMLElement>('.access-panel');
    const panelBackground = panel
      ? getComputedStyle(panel).backgroundColor
      : '';

    return {
      actionOnWhite: ratio(primaryAction, background),
      brandNonTextOnWhite: ratio(primaryBrand, background),
      backLink: linkStyle ? ratio(linkStyle.color, panelBackground) : 0,
      statusRatios: [
        'pending',
        'under-review',
        'approved',
        'rejected',
        'low-stock',
      ].map((status) => {
        const fixture = document.createElement('span');
        fixture.className = `status-badge status-${status}`;
        fixture.textContent = status;
        document.body.append(fixture);
        const style = getComputedStyle(fixture);
        const statusRatio = ratio(style.color, style.backgroundColor);
        fixture.remove();
        return statusRatio;
      }),
    };
  });

  expect(contrast.actionOnWhite).toBeGreaterThanOrEqual(4.5);
  expect(contrast.brandNonTextOnWhite).toBeGreaterThanOrEqual(3);
  expect(contrast.backLink).toBeGreaterThanOrEqual(4.5);
  expect(contrast.statusRatios.every((value) => value >= 4.5)).toBe(true);
});
