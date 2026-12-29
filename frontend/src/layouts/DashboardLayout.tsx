import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { PortalLinkList } from '@/components/navigation/PortalLinkList';
import { appConfig } from '@/config/appConfig';
import { portalNavigation } from '@/routes/portalNavigation';

interface DashboardLayoutProps {
  portal: Exclude<PortalId, 'customer'>;
}

export function DashboardLayout({ portal }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const portalConfig = appConfig.portals.find((item) => item.id === portal);
  const navigation = portalNavigation[portal];

  return (
    <div className="portal-dashboard-layout">
      <aside
        className={`portal-sidebar d-none d-lg-flex${isCollapsed ? ' is-collapsed' : ''}`}
        aria-label={`${portalConfig?.label ?? portal} navigation`}
      >
        <div className="portal-sidebar-heading">
          <span className="portal-sidebar-title">
            {portalConfig?.label} portal
          </span>
          <button
            className="btn btn-outline-secondary icon-button"
            type="button"
            aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${portalConfig?.label ?? portal} navigation`}
            aria-expanded={!isCollapsed}
            onClick={() => setIsCollapsed((collapsed) => !collapsed)}
          >
            <i
              className={`bi ${isCollapsed ? 'bi-chevron-bar-right' : 'bi-chevron-bar-left'}`}
              aria-hidden="true"
            />
          </button>
        </div>
        <nav aria-label={`${portalConfig?.label ?? portal} navigation`}>
          <PortalLinkList
            portal={portal}
            items={navigation}
            className="portal-sidebar-links"
          />
        </nav>
      </aside>

      <div className="dashboard-content">
        <header className="dashboard-toolbar">
          <Breadcrumbs />
        </header>
        <Outlet />
      </div>
    </div>
  );
}
