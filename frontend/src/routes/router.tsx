import { lazy, type ComponentType } from 'react';
import { Outlet, type RouteObject } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import { PortalRouteGuard } from '@/routes/PortalRouteGuard';
import { portalNavigation } from '@/routes/portalNavigation';
import type { PortalNavigationItem } from '@/routes/portalNavigation';
import type { RouteHandle } from '@/routes/routeMetadata';

interface RouteNode {
  segment: string;
  item?: PortalNavigationItem;
  children: Map<string, RouteNode>;
}

function createItemHandle(
  portal: PortalId,
  item: PortalNavigationItem,
  hideBreadcrumb = false,
): RouteHandle {
  return {
    pageTitle: item.label,
    portal,
    description: item.description,
    icon: item.icon,
    breadcrumbLabel: item.label,
    breadcrumbPath: `/${portal}${item.slug ? `/${item.slug}` : ''}`,
    hideBreadcrumb,
  };
}

function lazyRouteComponent(importer: () => Promise<ComponentType>) {
  return lazy(async () => ({ default: await importer() }));
}

const PortalDestinationPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/PortalDestinationPage')).PortalDestinationPage,
);
const AppLayout = lazyRouteComponent(
  async () => (await import('@/layouts/AppLayout')).AppLayout,
);
const CustomerLayout = lazyRouteComponent(
  async () => (await import('@/layouts/CustomerLayout')).CustomerLayout,
);
const CustomerHomePage = lazyRouteComponent(
  async () => (await import('@/pages/public/HomePage')).HomePage,
);
const CustomerLocationPage = lazyRouteComponent(
  async () => (await import('@/pages/customer/LocationPage')).LocationPage,
);
const CustomerCategoriesPage = lazyRouteComponent(
  async () => (await import('@/pages/customer/CategoriesPage')).CategoriesPage,
);
const CustomerSearchResultsPage = lazyRouteComponent(
  async () =>
    (await import('@/features/search/pages/SearchResultsPage'))
      .SearchResultsPage,
);
const CustomerProductDetailsPage = lazyRouteComponent(
  async () =>
    (await import('@/features/products/pages/ProductDetailsPage'))
      .ProductDetailsPage,
);
const CustomerStorefrontPage = lazyRouteComponent(
  async () =>
    (await import('@/features/storefronts/pages/StorefrontPage'))
      .StorefrontPage,
);
const VendorLayout = lazyRouteComponent(
  async () => (await import('@/layouts/VendorLayout')).VendorLayout,
);
const RiderLayout = lazyRouteComponent(
  async () => (await import('@/layouts/RiderLayout')).RiderLayout,
);
const AdminLayout = lazyRouteComponent(
  async () => (await import('@/layouts/AdminLayout')).AdminLayout,
);
const HomePage = lazyRouteComponent(
  async () => (await import('@/pages/public/HomePage')).HomePage,
);
const NotFoundPage = lazyRouteComponent(
  async () => (await import('@/pages/public/NotFoundPage')).NotFoundPage,
);
const AccessDeniedPage = lazyRouteComponent(
  async () => (await import('@/pages/public/AccessPages')).AccessDeniedPage,
);
const AuthenticationRequiredPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/AccessPages')).AuthenticationRequiredPage,
);
const ApprovalPendingPage = lazyRouteComponent(
  async () => (await import('@/pages/public/AccessPages')).ApprovalPendingPage,
);
const AuthLayout = lazyRouteComponent(
  async () => (await import('@/layouts/AuthLayout')).AuthLayout,
);
const LoginPage = lazyRouteComponent(
  async () => (await import('@/pages/auth/LoginPage')).LoginPage,
);
const CustomerRegisterPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/customer/CustomerRegisterPage'))
      .CustomerRegisterPage,
);
const VendorRegisterPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/vendor/VendorRegisterPage')).VendorRegisterPage,
);
const RiderRegisterPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/rider/RiderRegisterPage')).RiderRegisterPage,
);
const ForgotPasswordPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/auth/ForgotPasswordPage')).ForgotPasswordPage,
);
const ResetPasswordPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/auth/ResetPasswordPage')).ResetPasswordPage,
);
const VerifyEmailPage = lazyRouteComponent(
  async () => (await import('@/pages/auth/VerificationPages')).VerifyEmailPage,
);
const VerifyPhonePage = lazyRouteComponent(
  async () => (await import('@/pages/auth/VerificationPages')).VerifyPhonePage,
);
const MfaPage = lazyRouteComponent(
  async () => (await import('@/pages/auth/MfaPage')).MfaPage,
);
const AuthCallbackPage = lazyRouteComponent(
  async () => (await import('@/pages/auth/SessionPages')).AuthCallbackPage,
);
const SessionExpiredPage = lazyRouteComponent(
  async () => (await import('@/pages/auth/SessionPages')).SessionExpiredPage,
);
const ApplicationStatusPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/auth/ApplicationStatusPage')).ApplicationStatusPage,
);
const AboutPage = lazyRouteComponent(
  async () => (await import('@/pages/public/PublicInformationPages')).AboutPage,
);
const HowItWorksPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/PublicInformationPages')).HowItWorksPage,
);
const MissionPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/PublicInformationPages')).MissionPage,
);
const HelpCentrePage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/PublicInformationPages')).HelpCentrePage,
);
const ContactPage = lazyRouteComponent(
  async () => (await import('@/pages/public/ContactPage')).ContactPage,
);
const LocationsPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/LocationAndPartnersPages')).LocationsPage,
);
const DeliveryInformationPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/LocationAndPartnersPages'))
      .DeliveryInformationPage,
);
const PartnersPage = lazyRouteComponent(
  async () =>
    (await import('@/pages/public/LocationAndPartnersPages')).PartnersPage,
);
const LegalPage = lazyRouteComponent(
  async () => (await import('@/pages/public/LegalPages')).LegalPage,
);

function createNavigationTree(
  portal: PortalId,
  items: readonly PortalNavigationItem[],
  indexComponent?: ComponentType,
): RouteObject[] {
  const root: RouteNode = { segment: '', children: new Map() };

  for (const item of items) {
    if (
      portal === 'customer' &&
      ['location', 'categories', 'search'].includes(item.slug)
    ) {
      continue;
    }
    if (item.access === 'protected' && portal === 'customer') {
      continue;
    }

    const segments = item.slug.split('/').filter(Boolean);
    if (segments.length === 0) {
      continue;
    }

    let current = root;
    for (const segment of segments) {
      let child = current.children.get(segment);
      if (!child) {
        child = { segment, children: new Map() };
        current.children.set(segment, child);
      }
      current = child;
    }
    current.item = item;
  }

  const createNodeRoute = (
    node: RouteNode,
    parentSegments: readonly string[],
  ): RouteObject => {
    const currentSegments = [...parentSegments, node.segment];
    const nestedRoutes = [...node.children.values()].map((child) =>
      createNodeRoute(child, currentSegments),
    );

    if (nestedRoutes.length > 0) {
      return {
        path: node.segment,
        element: <Outlet />,
        handle: node.item ? createItemHandle(portal, node.item) : undefined,
        children: [
          ...(node.item
            ? [
                {
                  index: true,
                  Component: PortalDestinationPage,
                  handle: createItemHandle(portal, node.item, true),
                },
              ]
            : []),
          ...nestedRoutes,
        ],
      };
    }

    if (!node.item) {
      return {
        path: node.segment,
        element: <Outlet />,
        children: nestedRoutes,
      };
    }

    const handle = createItemHandle(portal, node.item);
    return {
      path: node.segment,
      Component: PortalDestinationPage,
      handle,
    };
  };

  const navigationRoutes = [...root.children.values()].map((node) =>
    createNodeRoute(node, []),
  );
  const indexItem = items.find((item) => item.slug === '');

  if (indexItem) {
    navigationRoutes.unshift({
      index: true,
      Component: indexComponent ?? PortalDestinationPage,
      handle: createItemHandle(portal, indexItem, true),
    });
  }

  return navigationRoutes;
}

function createCustomerRoute(): RouteObject {
  const customerItems = portalNavigation.customer;
  const protectedItems = customerItems.filter(
    (item) => item.access === 'protected',
  );

  return {
    path: 'customer',
    handle: {
      pageTitle: 'Customer portal',
      portal: 'customer',
      breadcrumbLabel: 'Customer',
      breadcrumbPath: '/customer',
    } satisfies RouteHandle,
    Component: CustomerLayout,
    children: [
      ...createNavigationTree('customer', customerItems, CustomerHomePage),
      {
        path: 'location',
        Component: CustomerLocationPage,
        handle: {
          pageTitle: 'Browsing location',
          portal: 'customer',
          breadcrumbLabel: 'Location',
          breadcrumbPath: '/customer/location',
        } satisfies RouteHandle,
      },
      {
        path: 'categories',
        Component: CustomerCategoriesPage,
        handle: {
          pageTitle: 'Product categories',
          portal: 'customer',
          breadcrumbLabel: 'Categories',
          breadcrumbPath: '/customer/categories',
        } satisfies RouteHandle,
      },
      {
        path: 'categories/:categorySlug',
        Component: CustomerCategoriesPage,
        handle: {
          pageTitle: 'Product category',
          portal: 'customer',
          breadcrumbLabel: 'Category',
          breadcrumbPath: '/customer/categories',
        } satisfies RouteHandle,
      },
      {
        path: 'search',
        Component: CustomerSearchResultsPage,
        handle: {
          pageTitle: 'Product search',
          portal: 'customer',
          breadcrumbLabel: 'Search',
          breadcrumbPath: '/customer/search',
        } satisfies RouteHandle,
      },
      {
        path: 'products/:productId',
        Component: CustomerProductDetailsPage,
        handle: {
          pageTitle: 'Product details',
          portal: 'customer',
          breadcrumbLabel: 'Product',
          breadcrumbPath: '/customer/products',
        } satisfies RouteHandle,
      },
      {
        path: 'stores/:vendorId',
        Component: CustomerStorefrontPage,
        handle: {
          pageTitle: 'Vendor storefront',
          portal: 'customer',
          breadcrumbLabel: 'Store',
          breadcrumbPath: '/customer/stores',
        } satisfies RouteHandle,
      },
      ...protectedItems.map((item): RouteObject => ({
        path: item.slug,
        element: <PortalRouteGuard portal="customer" />,
        handle: createItemHandle('customer', item),
        children: [
          {
            index: true,
            Component: PortalDestinationPage,
            handle: createItemHandle('customer', item, true),
          },
        ],
      })),
    ],
  };
}

function createProtectedPortalRoute(portal: Exclude<PortalId, 'customer'>) {
  const layoutImports = {
    vendor: VendorLayout,
    rider: RiderLayout,
    admin: AdminLayout,
  };

  return {
    path: portal,
    element: <PortalRouteGuard portal={portal} />,
    handle: {
      pageTitle: `${portal[0]!.toUpperCase()}${portal.slice(1)} portal`,
      portal,
      breadcrumbLabel: portal[0]!.toUpperCase() + portal.slice(1),
      breadcrumbPath: `/${portal}`,
    } satisfies RouteHandle,
    children: [
      {
        Component: layoutImports[portal],
        children: createNavigationTree(portal, portalNavigation[portal]),
      },
    ],
  } satisfies RouteObject;
}

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: HomePage,
        handle: { pageTitle: 'Home' } satisfies RouteHandle,
      },
      {
        path: 'about',
        Component: AboutPage,
        handle: { pageTitle: 'About SokoLink' },
      },
      {
        path: 'how-it-works',
        Component: HowItWorksPage,
        handle: { pageTitle: 'How it works' },
      },
      {
        path: 'mission',
        Component: MissionPage,
        handle: { pageTitle: 'Our mission' },
      },
      {
        path: 'help',
        Component: HelpCentrePage,
        handle: { pageTitle: 'Help Centre' },
      },
      {
        path: 'faq',
        Component: HelpCentrePage,
        handle: { pageTitle: 'Frequently asked questions' },
      },
      {
        path: 'contact',
        Component: ContactPage,
        handle: { pageTitle: 'Contact SokoLink' },
      },
      {
        path: 'delivery-information',
        Component: DeliveryInformationPage,
        handle: { pageTitle: 'Delivery information' },
      },
      {
        path: 'locations',
        Component: LocationsPage,
        handle: { pageTitle: 'Kenyan locations' },
      },
      {
        path: 'partners',
        Component: PartnersPage,
        handle: { pageTitle: 'Partner with SokoLink' },
      },
      {
        path: 'partners/vendors',
        Component: PartnersPage,
        handle: { pageTitle: 'Vendor partnerships' },
      },
      {
        path: 'partners/riders',
        Component: PartnersPage,
        handle: { pageTitle: 'Rider partnerships' },
      },
      {
        path: 'partners/logistics',
        Component: PartnersPage,
        handle: { pageTitle: 'Logistics partnerships' },
      },
      {
        path: 'returns-and-refunds',
        Component: LegalPage,
        handle: { pageTitle: 'Returns and refunds' },
      },
      {
        path: 'legal/terms',
        Component: LegalPage,
        handle: { pageTitle: 'Terms and conditions' },
      },
      {
        path: 'legal/privacy',
        Component: LegalPage,
        handle: { pageTitle: 'Privacy policy' },
      },
      {
        path: 'legal/cookies',
        Component: LegalPage,
        handle: { pageTitle: 'Cookie policy' },
      },
      {
        path: 'legal/returns',
        Component: LegalPage,
        handle: { pageTitle: 'Returns policy' },
      },
      {
        path: 'legal/vendor-agreement',
        Component: LegalPage,
        handle: { pageTitle: 'Vendor agreement' },
      },
      {
        path: 'legal/rider-agreement',
        Component: LegalPage,
        handle: { pageTitle: 'Rider agreement' },
      },
      {
        path: 'legal/acceptable-use',
        Component: LegalPage,
        handle: { pageTitle: 'Acceptable use' },
      },
      createCustomerRoute(),
      createProtectedPortalRoute('vendor'),
      createProtectedPortalRoute('rider'),
      createProtectedPortalRoute('admin'),
      {
        path: 'vendor/application-status',
        element: <PortalRouteGuard portal="vendor" />,
        handle: {
          pageTitle: 'Vendor application status',
          portal: 'vendor',
        } satisfies RouteHandle,
        children: [
          {
            index: true,
            Component: ApplicationStatusPage,
          },
        ],
      },
      {
        path: 'rider/application-status',
        element: <PortalRouteGuard portal="rider" />,
        handle: {
          pageTitle: 'Rider application status',
          portal: 'rider',
        } satisfies RouteHandle,
        children: [
          {
            index: true,
            Component: ApplicationStatusPage,
          },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          {
            path: 'customer/login',
            Component: LoginPage,
            handle: {
              pageTitle: 'Customer sign in',
              portal: 'customer',
            } satisfies RouteHandle,
          },
          {
            path: 'customer/register',
            Component: CustomerRegisterPage,
            handle: {
              pageTitle: 'Customer registration',
              portal: 'customer',
            } satisfies RouteHandle,
          },
          {
            path: 'vendor/login',
            Component: LoginPage,
            handle: {
              pageTitle: 'Vendor sign in',
              portal: 'vendor',
            } satisfies RouteHandle,
          },
          {
            path: 'vendor/register',
            Component: VendorRegisterPage,
            handle: {
              pageTitle: 'Vendor application',
              portal: 'vendor',
            } satisfies RouteHandle,
          },
          {
            path: 'rider/login',
            Component: LoginPage,
            handle: {
              pageTitle: 'Rider sign in',
              portal: 'rider',
            } satisfies RouteHandle,
          },
          {
            path: 'rider/register',
            Component: RiderRegisterPage,
            handle: {
              pageTitle: 'Rider application',
              portal: 'rider',
            } satisfies RouteHandle,
          },
          {
            path: 'admin/login',
            Component: LoginPage,
            handle: {
              pageTitle: 'Administrator sign in',
              portal: 'admin',
            } satisfies RouteHandle,
          },
          {
            path: 'auth/forgot-password',
            Component: ForgotPasswordPage,
            handle: { pageTitle: 'Forgot password' } satisfies RouteHandle,
          },
          {
            path: 'auth/reset-password',
            Component: ResetPasswordPage,
            handle: { pageTitle: 'Reset password' } satisfies RouteHandle,
          },
          {
            path: 'auth/verify-email',
            Component: VerifyEmailPage,
            handle: { pageTitle: 'Verify email' } satisfies RouteHandle,
          },
          {
            path: 'auth/verify-phone',
            Component: VerifyPhonePage,
            handle: { pageTitle: 'Verify phone' } satisfies RouteHandle,
          },
          {
            path: 'auth/mfa',
            Component: MfaPage,
            handle: {
              pageTitle: 'Multi-factor authentication',
            } satisfies RouteHandle,
          },
          {
            path: 'auth/callback',
            Component: AuthCallbackPage,
            handle: {
              pageTitle: 'Authentication callback',
            } satisfies RouteHandle,
          },
          {
            path: 'auth/session-expired',
            Component: SessionExpiredPage,
            handle: { pageTitle: 'Session expired' } satisfies RouteHandle,
          },
        ],
      },
      {
        path: '404',
        Component: NotFoundPage,
        handle: { pageTitle: 'Page not found' } satisfies RouteHandle,
      },
      {
        path: '403',
        Component: AccessDeniedPage,
        handle: { pageTitle: 'Access denied' } satisfies RouteHandle,
      },
      {
        path: 'auth-required',
        Component: AuthenticationRequiredPage,
        handle: {
          pageTitle: 'Authentication required',
        } satisfies RouteHandle,
      },
      {
        path: 'approval-pending',
        Component: ApprovalPendingPage,
        handle: { pageTitle: 'Approval pending' } satisfies RouteHandle,
      },
      {
        path: '*',
        Component: NotFoundPage,
        handle: { pageTitle: 'Page not found' } satisfies RouteHandle,
      },
    ],
  },
];
