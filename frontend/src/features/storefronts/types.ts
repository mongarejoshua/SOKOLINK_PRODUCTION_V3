import type {
  ProductDetails,
  PublicVendorProfile,
} from '@/features/products/types';

export interface PublicStorefront {
  vendor: PublicVendorProfile;
  description?: string;
  locationLabel?: string;
  products: readonly ProductDetails[];
}

export type StorefrontLookupStatus =
  | 'loading'
  | 'success'
  | 'not-found'
  | 'inactive'
  | 'invalid-response'
  | 'service-unavailable'
  | 'network-error';

export interface StorefrontLookupResult {
  status: Exclude<StorefrontLookupStatus, 'loading'>;
  data?: PublicStorefront;
  message: string;
}
