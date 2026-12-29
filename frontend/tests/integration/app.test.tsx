import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/App';
import { appConfig, portalNavigationOrder } from '@/config/appConfig';
import { supabase } from '@/services/supabase';

describe('application routes and portal navigation', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('renders the landing page, branded switcher and footer without Supabase credentials', async () => {
    render(<App />);

    expect(
      await screen.findByText(
        /Local commerce across Kenya/i,
        {},
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: 'Shop smarter. Discover local businesses.',
      }),
    ).toBeInTheDocument();
    expect(supabase).toBeNull();

    const links = within(
      screen.getByRole('navigation', { name: 'Switch application portal' }),
    ).getAllByRole('link');
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Admin',
      'Rider',
      'Vendor',
      'Customer',
    ]);
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument();
  });

  it('navigates to the customer layout and highlights the selected portal', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', {
      name: 'Shop smarter. Discover local businesses.',
    });

    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Switch application portal' }),
      ).getByRole('link', { name: 'Customer' }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Shop smarter. Discover local businesses.',
      }),
    ).toBeVisible();
    const portalNav = screen.getByRole('navigation', {
      name: 'Switch application portal',
    });
    expect(
      within(portalNav).getByRole('link', { name: 'Customer' }),
    ).toHaveAttribute('aria-current', 'page');
    expect(
      await screen.findByRole(
        'navigation',
        { name: 'Customer navigation' },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });

  it('fails closed for protected portals while keeping the selected portal visible', async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole('heading', {
      name: 'Shop smarter. Discover local businesses.',
    });

    const toggle = screen.getByRole('button', {
      name: 'Open portal navigation',
    });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.click(
      within(
        screen.getByRole('navigation', { name: 'Switch application portal' }),
      ).getByRole('link', { name: /^Admin$/ }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Authentication required' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Admin navigation' }),
    ).not.toBeInTheDocument();
    expect(
      within(
        screen.getByRole('navigation', { name: 'Switch application portal' }),
      ).getByRole('link', { name: 'Admin' }),
    ).toHaveAttribute('aria-current', 'page');
  });

  it('supports nested direct routes, route titles and the branded not-found page', async () => {
    window.history.replaceState({}, '', '/customer/search');
    const { unmount } = render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Search' }),
    ).toBeVisible();
    await waitFor(() => expect(document.title).toBe('Search | SokoLink'));
    expect(
      screen
        .getAllByRole('link', { name: 'Search' })
        .some((link) => link.getAttribute('aria-current') === 'page'),
    ).toBe(true);

    unmount();
    window.history.replaceState({}, '', '/not-a-route');
    render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Page not found' }),
    ).toBeVisible();
  });

  it('renders public authentication routes for every portal', async () => {
    window.history.replaceState({}, '', '/customer/login');
    const { unmount } = render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Welcome back to SokoLink' }),
    ).toBeVisible();
    unmount();

    for (const [portal, heading] of [
      ['vendor', 'Manage your business'],
      ['rider', 'Access your delivery account'],
      ['admin', 'Administrator sign in'],
    ] as const) {
      window.history.replaceState({}, '', `/${portal}/login`);
      const view = render(<App />);
      expect(
        await screen.findByRole('heading', { name: heading }),
      ).toBeVisible();
      view.unmount();
    }
  });

  it('renders registration and recovery routes without admin registration', async () => {
    window.history.replaceState({}, '', '/customer/register');
    const { unmount } = render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Create customer account' }),
    ).toBeVisible();
    unmount();

    window.history.replaceState({}, '', '/auth/forgot-password');
    const recovery = render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Forgot password' }),
    ).toBeVisible();
    recovery.unmount();

    window.history.replaceState({}, '', '/admin/register');
    render(<App />);
    expect(
      await screen.findByRole('heading', { name: 'Page not found' }),
    ).toBeVisible();
  });

  it('exposes the Kenya defaults and four portal navigation order', () => {
    expect(appConfig).toMatchObject({
      name: 'SokoLink',
      country: 'Kenya',
      countryCode: 'KE',
      currency: 'KES',
      timezone: 'Africa/Nairobi',
      defaultLanguage: 'en',
      supportedLanguages: ['en', 'sw'],
    });
    expect(portalNavigationOrder).toEqual([
      'admin',
      'rider',
      'vendor',
      'customer',
    ]);
  });
});
