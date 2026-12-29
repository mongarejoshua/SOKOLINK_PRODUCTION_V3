import { appConfig } from '@/config/appConfig';

export const brandingConfig = {
  name: appConfig.name,
  tagline: 'Shop. Sell. Deliver.',
  description: 'Connecting customers, vendors and riders across Kenya.',
  marketplaceDescription:
    "Kenya's multi-vendor marketplace and delivery platform.",
  themeColor: '#16A34A',
} as const;
