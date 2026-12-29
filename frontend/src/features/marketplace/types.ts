import type { GeographicCoordinates } from '@/features/geography/types';

export type MarketplaceResultStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'empty'
  | 'service-unavailable'
  | 'network-error'
  | 'authorization-required'
  | 'invalid-response';

export interface MarketplaceQuery {
  location?: {
    countyId: string;
    townId: string;
  };
  categorySlug?: string;
  searchQuery?: string;
}

export interface ProductSummary {
  id: string;
  name: string;
  vendorName: string;
  currency: 'KES';
  sellingPrice: number;
  originalPrice?: number;
  unit?: string;
  imageUrl?: string;
  productDestination: string;
  stockStatus?: 'in-stock' | 'low-stock' | 'out-of-stock';
  verifiedProductData: true;
}

export interface VendorSummary {
  id: string;
  businessName: string;
  category: string;
  locationLabel: string;
  storeDestination: string;
  logoUrl?: string;
  storefrontImageUrl?: string;
  verifiedStatus?: boolean;
  averageRating?: number;
  reviewCount?: number;
  deliveryAvailable?: boolean;
  openingStatus?: 'open' | 'closed';
  approvedFeaturedStatus?: boolean;
  coordinates?: GeographicCoordinates;
  approximateDistanceKm?: number;
}

export interface PromotionalCampaign {
  id: string;
  title: string;
  description: string;
  desktopImageUrl?: string;
  mobileImageUrl?: string;
  alternativeText: string;
  destination: string;
  displayOrder: number;
  startDate: string;
  endDate: string;
  active: boolean;
  applicableCountyIds?: readonly string[];
  applicableCategoryIds?: readonly string[];
  eligible: boolean;
}

export interface MarketplaceResult<T> {
  status: MarketplaceResultStatus;
  data: readonly T[];
  message?: string;
}
