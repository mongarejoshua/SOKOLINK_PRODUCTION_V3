import type { PortalId } from '@/config/appConfig';

export interface PortalNavigationItem {
  slug: string;
  label: string;
  icon: string;
  description: string;
  access: 'public' | 'protected';
  bottomNavigation?: boolean;
}

export const portalNavigation: Record<
  PortalId,
  readonly PortalNavigationItem[]
> = {
  customer: [
    {
      slug: '',
      label: 'Home',
      icon: 'bi-house',
      description:
        'Marketplace listings are not available yet. No products or vendor records are shown.',
      access: 'public',
      bottomNavigation: true,
    },
    {
      slug: 'categories',
      label: 'Categories',
      icon: 'bi-grid',
      description: 'Browse the Kenyan product category reference.',
      access: 'public',
      bottomNavigation: true,
    },
    {
      slug: 'location',
      label: 'Location',
      icon: 'bi-geo-alt',
      description: 'Select a Kenyan county and location for browsing.',
      access: 'public',
      bottomNavigation: true,
    },
    {
      slug: 'search',
      label: 'Search',
      icon: 'bi-search',
      description:
        'Search category references and prepare live marketplace search. Inventory is not connected.',
      access: 'public',
    },
    {
      slug: 'nearby',
      label: 'Nearby vendors',
      icon: 'bi-geo-alt',
      description:
        'Nearby vendor discovery is not available. This page does not request or display location data.',
      access: 'public',
    },
    {
      slug: 'wishlist',
      label: 'Wishlist',
      icon: 'bi-heart',
      description: 'Wishlist features are not available yet.',
      access: 'protected',
    },
    {
      slug: 'cart',
      label: 'Shopping cart',
      icon: 'bi-bag',
      description: 'Shopping cart features are not available yet.',
      access: 'protected',
    },
    {
      slug: 'orders',
      label: 'Orders',
      icon: 'bi-receipt',
      description: 'Order history is not available yet.',
      access: 'protected',
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      icon: 'bi-bell',
      description: 'Notifications are not available yet.',
      access: 'protected',
    },
    {
      slug: 'account',
      label: 'Account',
      icon: 'bi-person-circle',
      description: 'Account management is not available yet.',
      access: 'protected',
    },
    {
      slug: 'help',
      label: 'Help and support',
      icon: 'bi-question-circle',
      description:
        'Support channels have not been configured. No contact details are available yet.',
      access: 'public',
    },
  ],
  vendor: [
    {
      slug: '',
      label: 'Dashboard',
      icon: 'bi-speedometer2',
      description:
        'Vendor dashboard data is not available. No sales, order, inventory, or earnings records are shown.',
      access: 'protected',
    },
    {
      slug: 'products',
      label: 'Products',
      icon: 'bi-box-seam',
      description: 'Product management is not available yet.',
      access: 'protected',
    },
    {
      slug: 'inventory',
      label: 'Inventory',
      icon: 'bi-clipboard-data',
      description: 'Inventory management is not available yet.',
      access: 'protected',
    },
    {
      slug: 'orders',
      label: 'Orders',
      icon: 'bi-receipt',
      description: 'Order fulfilment is not available yet.',
      access: 'protected',
    },
    {
      slug: 'store',
      label: 'Store management',
      icon: 'bi-shop-window',
      description: 'Store management is not available yet.',
      access: 'protected',
    },
    {
      slug: 'earnings',
      label: 'Earnings',
      icon: 'bi-cash-stack',
      description: 'Earnings information is not available yet.',
      access: 'protected',
    },
    {
      slug: 'settlements',
      label: 'Settlements',
      icon: 'bi-bank',
      description: 'Settlement information is not available yet.',
      access: 'protected',
    },
    {
      slug: 'reviews',
      label: 'Ratings and reviews',
      icon: 'bi-star',
      description: 'Ratings and reviews are not available yet.',
      access: 'protected',
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      icon: 'bi-bell',
      description: 'Notifications are not available yet.',
      access: 'protected',
    },
    {
      slug: 'support',
      label: 'Support',
      icon: 'bi-question-circle',
      description: 'Vendor support is not available yet.',
      access: 'protected',
    },
    {
      slug: 'account-settings',
      label: 'Account settings',
      icon: 'bi-gear',
      description: 'Vendor account settings are not available yet.',
      access: 'protected',
    },
  ],
  rider: [
    {
      slug: '',
      label: 'Dashboard',
      icon: 'bi-speedometer2',
      description:
        'Rider dashboard data is not available. No deliveries, GPS positions, or earnings are shown.',
      access: 'protected',
    },
    {
      slug: 'deliveries/available',
      label: 'Available deliveries',
      icon: 'bi-bicycle',
      description: 'Available delivery assignments are not available yet.',
      access: 'protected',
    },
    {
      slug: 'deliveries/active',
      label: 'Active delivery',
      icon: 'bi-box2',
      description: 'Active delivery information is not available yet.',
      access: 'protected',
    },
    {
      slug: 'deliveries/history',
      label: 'Delivery history',
      icon: 'bi-clock-history',
      description: 'Delivery history is not available yet.',
      access: 'protected',
    },
    {
      slug: 'availability',
      label: 'Availability',
      icon: 'bi-toggle-on',
      description: 'Rider availability controls are not available yet.',
      access: 'protected',
    },
    {
      slug: 'earnings',
      label: 'Earnings',
      icon: 'bi-cash-stack',
      description: 'Earnings information is not available yet.',
      access: 'protected',
    },
    {
      slug: 'payouts',
      label: 'Payouts',
      icon: 'bi-bank',
      description: 'Payout information is not available yet.',
      access: 'protected',
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      icon: 'bi-bell',
      description: 'Notifications are not available yet.',
      access: 'protected',
    },
    {
      slug: 'support',
      label: 'Support',
      icon: 'bi-question-circle',
      description: 'Rider support is not available yet.',
      access: 'protected',
    },
    {
      slug: 'profile-settings',
      label: 'Profile and settings',
      icon: 'bi-person-gear',
      description: 'Rider profile and settings are not available yet.',
      access: 'protected',
    },
  ],
  admin: [
    {
      slug: '',
      label: 'Dashboard',
      icon: 'bi-speedometer2',
      description:
        'Administrative dashboard data is not available. No private platform records are displayed.',
      access: 'protected',
    },
    {
      slug: 'customers',
      label: 'Customers',
      icon: 'bi-people',
      description: 'Customer administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'vendors',
      label: 'Vendors',
      icon: 'bi-shop',
      description: 'Vendor administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'riders',
      label: 'Riders',
      icon: 'bi-bicycle',
      description: 'Rider administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'applications',
      label: 'Applications',
      icon: 'bi-person-lines-fill',
      description: 'Application review is not available yet.',
      access: 'protected',
    },
    {
      slug: 'applications/verification',
      label: 'Applications and verification',
      icon: 'bi-patch-check',
      description: 'Applications and verification are not available yet.',
      access: 'protected',
    },
    {
      slug: 'products',
      label: 'Products and categories',
      icon: 'bi-box-seam',
      description: 'Product and category administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'orders',
      label: 'Orders',
      icon: 'bi-receipt',
      description: 'Order administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'deliveries',
      label: 'Deliveries',
      icon: 'bi-truck',
      description: 'Delivery administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'payments',
      label: 'Payments',
      icon: 'bi-credit-card',
      description: 'Payment administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'refunds',
      label: 'Refunds',
      icon: 'bi-arrow-counterclockwise',
      description: 'Refund administration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'commissions',
      label: 'Commissions',
      icon: 'bi-percent',
      description: 'Commission configuration is not available yet.',
      access: 'protected',
    },
    {
      slug: 'settlements',
      label: 'Settlements and payouts',
      icon: 'bi-bank',
      description: 'Settlements and payouts are not available yet.',
      access: 'protected',
    },
    {
      slug: 'financial-reports',
      label: 'Financial reports',
      icon: 'bi-graph-up',
      description: 'Financial reporting is not available yet.',
      access: 'protected',
    },
    {
      slug: 'support',
      label: 'Customer support',
      icon: 'bi-headset',
      description: 'Customer support tools are not available yet.',
      access: 'protected',
    },
    {
      slug: 'audit-logs',
      label: 'Audit logs',
      icon: 'bi-journal-text',
      description: 'Audit logs are not available yet.',
      access: 'protected',
    },
    {
      slug: 'settings',
      label: 'Platform settings',
      icon: 'bi-gear',
      description: 'Platform settings are not available yet.',
      access: 'protected',
    },
    {
      slug: 'administrators',
      label: 'Administrator management',
      icon: 'bi-person-lock',
      description: 'Administrator management is not available yet.',
      access: 'protected',
    },
  ],
};

export function getPortalDestinationPath(
  portal: PortalId,
  slug: string,
): string {
  const basePath = `/${portal}`;
  return slug ? `${basePath}/${slug}` : basePath;
}
