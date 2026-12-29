import { Link, useLocation } from 'react-router-dom';
import { getPortalBreadcrumbs } from '@/routes/routeMetadata';

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const breadcrumbs = getPortalBreadcrumbs(pathname);

  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumb mb-0">
        {breadcrumbs.map((breadcrumb, index) => {
          const isCurrent = index === breadcrumbs.length - 1;
          return (
            <li
              className={`breadcrumb-item${isCurrent ? ' active' : ''}`}
              key={`${breadcrumb.path}-${breadcrumb.label}`}
            >
              {isCurrent ? (
                <span aria-current="page">{breadcrumb.label}</span>
              ) : (
                <Link to={breadcrumb.path}>{breadcrumb.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
