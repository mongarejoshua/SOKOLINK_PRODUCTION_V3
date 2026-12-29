import type { PortalId } from '@/config/appConfig';
import { appConfig } from '@/config/appConfig';
import { portalNavigation } from '@/routes/portalNavigation';
import { routePaths } from '@/routes/routePaths';

export interface RouteHandle {
  pageTitle: string;
  portal?: PortalId;
  description?: string;
  icon?: string;
  breadcrumbLabel?: string;
  breadcrumbPath?: string;
  hideBreadcrumb?: boolean;
}

export function isRouteHandle(value: unknown): value is RouteHandle {
  return (
    typeof value === 'object' &&
    value !== null &&
    'pageTitle' in value &&
    typeof value.pageTitle === 'string'
  );
}

export function getRouteHandle(pathname: string): RouteHandle {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const fixedRoutes: Record<string, RouteHandle> = {
    [routePaths.home]: { pageTitle: 'Home' },
    [routePaths.notFound]: { pageTitle: 'Page not found' },
    [routePaths.forbidden]: { pageTitle: 'Access denied' },
    [routePaths.authenticationRequired]: {
      pageTitle: 'Authentication required',
    },
    [routePaths.approvalPending]: { pageTitle: 'Approval pending' },
    [routePaths.forgotPassword]: { pageTitle: 'Forgot password' },
    [routePaths.resetPassword]: { pageTitle: 'Reset password' },
    [routePaths.verifyEmail]: { pageTitle: 'Verify email' },
    [routePaths.verifyPhone]: { pageTitle: 'Verify phone' },
    [routePaths.mfa]: { pageTitle: 'Multi-factor authentication' },
    [routePaths.authCallback]: { pageTitle: 'Authentication callback' },
    [routePaths.sessionExpired]: { pageTitle: 'Session expired' },
    '/customer/login': { pageTitle: 'Customer sign in', portal: 'customer' },
    '/customer/register': {
      pageTitle: 'Customer registration',
      portal: 'customer',
    },
    '/vendor/login': { pageTitle: 'Vendor sign in', portal: 'vendor' },
    '/vendor/register': { pageTitle: 'Vendor application', portal: 'vendor' },
    '/rider/login': { pageTitle: 'Rider sign in', portal: 'rider' },
    '/rider/register': { pageTitle: 'Rider application', portal: 'rider' },
    '/admin/login': { pageTitle: 'Administrator sign in', portal: 'admin' },
    '/vendor/application-status': {
      pageTitle: 'Vendor application status',
      portal: 'vendor',
    },
    '/rider/application-status': {
      pageTitle: 'Rider application status',
      portal: 'rider',
    },
  };
  const fixedRoute = fixedRoutes[normalizedPath];
  if (fixedRoute) {
    return fixedRoute;
  }

  const portal = appConfig.portals.find(
    (candidate) =>
      normalizedPath === candidate.path ||
      normalizedPath.startsWith(`${candidate.path}/`),
  );
  if (!portal) {
    return { pageTitle: 'Page not found' };
  }

  const item = portalNavigation[portal.id]
    .filter((candidate) => candidate.slug)
    .sort((left, right) => right.slug.length - left.slug.length)
    .find(
      (candidate) =>
        normalizedPath ===
        `${portal.path}/${candidate.slug.replace(/\/+$/, '')}`,
    );

  if (item) {
    return {
      pageTitle: item.label,
      portal: portal.id,
      description: item.description,
      icon: item.icon,
      breadcrumbLabel: item.label,
      breadcrumbPath: `${portal.path}/${item.slug}`,
    };
  }

  if (portal.id === 'customer' && normalizedPath === portal.path) {
    return {
      pageTitle: 'Marketplace',
      portal: portal.id,
      breadcrumbLabel: portal.label,
      breadcrumbPath: portal.path,
    };
  }

  return {
    pageTitle: `${portal.label} portal`,
    portal: portal.id,
    breadcrumbLabel: portal.label,
    breadcrumbPath: portal.path,
  };
}

export interface BreadcrumbEntry {
  label: string;
  path: string;
}

export function getPortalBreadcrumbs(pathname: string): BreadcrumbEntry[] {
  const portal = appConfig.portals.find(
    (candidate) =>
      pathname === candidate.path || pathname.startsWith(`${candidate.path}/`),
  );
  if (!portal) {
    return [];
  }

  const breadcrumbs: BreadcrumbEntry[] = [
    { label: portal.label, path: portal.path },
  ];
  const slug = pathname.slice(portal.path.length).replace(/^\/+|\/+$/g, '');
  if (!slug) {
    return breadcrumbs;
  }

  const segments = slug.split('/');
  for (let index = 0; index < segments.length; index += 1) {
    const path = segments.slice(0, index + 1).join('/');
    const item = portalNavigation[portal.id].find(
      (candidate) => candidate.slug === path,
    );
    if (item) {
      breadcrumbs.push({
        label: item.label,
        path: `${portal.path}/${path}`,
      });
    }
  }

  return breadcrumbs;
}
