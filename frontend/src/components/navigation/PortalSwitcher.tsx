import { Link, useLocation } from 'react-router-dom';
import { appConfig, portalNavigationOrder } from '@/config/appConfig';

function getPortalFromPath(path: string) {
  return appConfig.portals.find(
    (portal) => path === portal.path || path.startsWith(`${portal.path}/`),
  );
}

export function PortalSwitcher({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const location = useLocation();
  const isAuthenticationRoute =
    location.pathname.endsWith('/login') ||
    location.pathname.endsWith('/register') ||
    location.pathname.startsWith('/auth/') ||
    location.pathname.endsWith('/application-status');
  const returnPath = (location.state as { from?: unknown } | null)?.from;
  const activePortal =
    (location.pathname === '/'
      ? appConfig.portals.find((portal) => portal.id === 'customer')
      : getPortalFromPath(location.pathname)) ??
    (typeof returnPath === 'string'
      ? getPortalFromPath(returnPath)
      : undefined);

  return (
    <nav className="portal-switcher" aria-label="Switch application portal">
      <ul className="navbar-nav align-items-lg-center">
        {portalNavigationOrder.map((portalId) => {
          const portal = appConfig.portals.find(
            (candidate) => candidate.id === portalId,
          );
          if (!portal) {
            return null;
          }

          const isActive = portal.id === activePortal?.id;
          return (
            <li className="nav-item" key={portal.id}>
              <Link
                className={`nav-link${isActive ? ' active' : ''}`}
                to={
                  isAuthenticationRoute ? `${portal.path}/login` : portal.path
                }
                aria-current={isActive ? 'page' : undefined}
                onClick={onNavigate}
              >
                <i className={`bi ${portal.icon} me-2`} aria-hidden="true" />
                {portal.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
