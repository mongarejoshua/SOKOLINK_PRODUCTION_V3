import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import { PortalNavigation } from '@/components/navigation/PortalNavigation';
import { brandingConfig } from '@/config/branding';
import { getRouteHandle } from '@/routes/routeMetadata';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

export function AppLayout() {
  const { pathname } = useLocation();
  const routeHandle = getRouteHandle(pathname);
  const isCustomerPortal = routeHandle?.portal === 'customer';

  useEffect(() => {
    const pageTitle = routeHandle?.pageTitle ?? 'SokoLink';
    document.title = `${pageTitle} | ${brandingConfig.name}`;
  }, [routeHandle?.pageTitle]);

  return (
    <div
      className={`app-shell${isCustomerPortal ? ' app-shell--customer' : ''}`}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <PortalNavigation />
      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <SiteFooter />
    </div>
  );
}
