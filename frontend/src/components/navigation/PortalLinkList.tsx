import { NavLink } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import {
  getPortalDestinationPath,
  type PortalNavigationItem,
} from '@/routes/portalNavigation';

interface PortalLinkListProps {
  portal: PortalId;
  items: readonly PortalNavigationItem[];
  className?: string;
  onNavigate?: () => void;
}

export function PortalLinkList({
  portal,
  items,
  className = '',
  onNavigate,
}: PortalLinkListProps) {
  return (
    <ul className={`portal-link-list ${className}`}>
      {items.map((item) => (
        <li key={item.slug || 'home'}>
          <NavLink
            to={getPortalDestinationPath(portal, item.slug)}
            end
            className={({ isActive }) =>
              `portal-link${isActive ? ' active' : ''}`
            }
            aria-label={item.label}
            onClick={onNavigate}
          >
            <i className={`bi ${item.icon}`} aria-hidden="true" />
            <span className="portal-link-label">{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
