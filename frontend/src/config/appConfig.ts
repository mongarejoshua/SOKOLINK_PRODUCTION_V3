import { environment } from '@/config/environment';

export const supportedLanguages = ['en', 'sw'] as const;
export type PortalId = 'customer' | 'vendor' | 'rider' | 'admin';

export interface PortalConfig {
  id: PortalId;
  label: string;
  path: `/${PortalId}`;
  icon: string;
}

export const portals: readonly PortalConfig[] = [
  {
    id: 'customer',
    label: 'Customer',
    path: '/customer',
    icon: 'bi-person',
  },
  { id: 'vendor', label: 'Vendor', path: '/vendor', icon: 'bi-shop' },
  { id: 'rider', label: 'Rider', path: '/rider', icon: 'bi-bicycle' },
  {
    id: 'admin',
    label: 'Admin',
    path: '/admin',
    icon: 'bi-shield-lock',
  },
];

export const portalNavigationOrder: readonly PortalId[] = [
  'admin',
  'rider',
  'vendor',
  'customer',
];

export const appConfig = {
  name: environment.VITE_APP_NAME,
  url: environment.VITE_APP_URL,
  country: 'Kenya',
  countryCode: 'KE',
  currency: environment.VITE_DEFAULT_CURRENCY,
  timezone: 'Africa/Nairobi',
  defaultLanguage: environment.VITE_DEFAULT_LANGUAGE,
  supportedLanguages,
  portals,
  mockServicesEnabled: environment.VITE_ENABLE_MOCK_SERVICES === 'true',
} as const;
