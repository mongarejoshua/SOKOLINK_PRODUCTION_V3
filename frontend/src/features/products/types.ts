export type ProductPublicationStatus =
  'published' | 'draft' | 'removed' | 'suspended';

export interface ProductImage {
  id: string;
  url: string;
  alternativeText: string;
  isPrimary?: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  options: readonly string[];
  imageUrl?: string;
}

export interface ProductSelection {
  variantId: string;
  option: string;
}

export interface ProductPrice {
  currency: 'KES';
  amount: number;
  originalAmount?: number;
  unit?:
    | 'piece'
    | 'kilogram'
    | 'litre'
    | 'metre'
    | 'tray'
    | 'carton'
    | 'bundle'
    | 'pack';
  quantityMinimum?: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductInventory {
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  availableQuantity?: number;
  unit?: string;
}

export interface PublicVendorProfile {
  id: string;
  businessName: string;
  locationLabel?: string;
  logoUrl?: string;
  storeDestination: string;
}

export interface ProductDetails {
  id: string;
  name: string;
  description?: string;
  categoryId: string;
  categoryName: string;
  sku?: string;
  brand?: string;
  model?: string;
  condition?: 'new' | 'used' | 'refurbished';
  warranty?: string;
  images: readonly ProductImage[];
  variants: readonly ProductVariant[];
  price: ProductPrice;
  inventory: ProductInventory;
  specifications: readonly ProductSpecification[];
  vendor: PublicVendorProfile;
  publicationStatus: ProductPublicationStatus;
  relatedProductIds?: readonly string[];
  ratingSummary?: {
    average: number;
    reviewCount: number;
  };
  deliveryEstimate?: string;
  deliveryEligible?: boolean;
}

export type ProductLookupStatus =
  | 'loading'
  | 'success'
  | 'not-found'
  | 'removed'
  | 'suspended'
  | 'inactive-vendor'
  | 'invalid-response'
  | 'service-unavailable'
  | 'network-error';

export interface ProductLookupResult {
  status: Exclude<ProductLookupStatus, 'loading'>;
  data?: ProductDetails;
  message: string;
}
