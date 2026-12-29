import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthenticationRequiredPage } from '@/pages/public/AccessPages';
import { PortalRouteGuard } from '@/routes/PortalRouteGuard';
import { AuthorizationProvider } from '@/routes/AuthorizationProvider';

describe('protected dashboard layout foundation', () => {
  it('renders navigation and breadcrumbs only after approved portal access', () => {
    render(
      <AuthorizationProvider
        state={{
          status: 'authenticated',
          subjectId: 'test-subject',
          roles: ['vendor'],
          approvalStatus: 'approved',
        }}
      >
        <MemoryRouter initialEntries={['/vendor/products']}>
          <Routes>
            <Route
              path="/vendor"
              element={<PortalRouteGuard portal="vendor" />}
            >
              <Route element={<DashboardLayout portal="vendor" />}>
                <Route
                  path="products"
                  element={<div>Products route content</div>}
                />
              </Route>
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthorizationProvider>,
    );

    expect(screen.getByText('Products route content')).toBeVisible();
    expect(
      screen.getByRole('navigation', { name: 'Vendor navigation' }),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(
      screen.getByRole('navigation', { name: 'Breadcrumb' }),
    ).toHaveTextContent('Vendor');
  });

  it('supports collapsible desktop navigation and keyboard-operable mobile navigation', async () => {
    const user = userEvent.setup();
    render(
      <AuthorizationProvider
        state={{
          status: 'authenticated',
          subjectId: 'test-subject',
          roles: ['vendor'],
          approvalStatus: 'approved',
        }}
      >
        <MemoryRouter initialEntries={['/vendor/products']}>
          <Routes>
            <Route
              path="/vendor"
              element={<PortalRouteGuard portal="vendor" />}
            >
              <Route element={<DashboardLayout portal="vendor" />}>
                <Route path="products" element={<div>Products route</div>} />
              </Route>
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthorizationProvider>,
    );

    const collapseButton = screen.getByRole('button', {
      name: 'Collapse Vendor navigation',
    });
    await user.click(collapseButton);
    expect(collapseButton).toHaveAttribute('aria-expanded', 'false');

    const openButton = screen.getByRole('button', {
      name: 'Open Vendor navigation',
    });
    await user.click(openButton);
    expect(
      screen.getByRole('dialog', { name: 'Vendor navigation' }),
    ).toBeVisible();
    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: 'Vendor navigation' }),
    ).not.toBeInTheDocument();
    expect(openButton).toHaveFocus();
  });

  it('does not render protected navigation for unavailable authorization', () => {
    render(
      <AuthorizationProvider state={{ status: 'unavailable' }}>
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route path="/admin" element={<PortalRouteGuard portal="admin" />}>
              <Route element={<DashboardLayout portal="admin" />}>
                <Route index element={<div>Private admin page</div>} />
              </Route>
            </Route>
            <Route
              path="/auth-required"
              element={<AuthenticationRequiredPage />}
            />
          </Routes>
        </MemoryRouter>
      </AuthorizationProvider>,
    );

    expect(
      screen.getByRole('heading', { name: 'Authentication required' }),
    ).toBeVisible();
    expect(screen.queryByText('Private admin page')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Admin navigation' }),
    ).not.toBeInTheDocument();
  });
});
