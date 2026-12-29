import type {
  MarketplaceQuery,
  MarketplaceResult,
  ProductSummary,
  PromotionalCampaign,
  VendorSummary,
} from './types';

export interface MarketplaceService {
  getCampaigns(
    query: MarketplaceQuery,
  ): Promise<MarketplaceResult<PromotionalCampaign>>;
  getFeaturedVendors(
    query: MarketplaceQuery,
  ): Promise<MarketplaceResult<VendorSummary>>;
  getNearbyVendors(
    query: MarketplaceQuery,
  ): Promise<MarketplaceResult<VendorSummary>>;
  getProducts(
    section:
      | 'trending'
      | 'recommended'
      | 'recently-viewed'
      | 'special-offers'
      | 'popular-by-location',
    query: MarketplaceQuery,
  ): Promise<MarketplaceResult<ProductSummary>>;
  searchCategories(query: string): readonly string[];
}

export const marketplaceService: MarketplaceService = {
  async getCampaigns() {
    return {
      status: 'service-unavailable',
      data: [],
      message: 'Genuine promotional campaigns are not connected yet.',
    };
  },
  async getFeaturedVendors() {
    return {
      status: 'service-unavailable',
      data: [],
      message: 'Approved vendor listings are not connected yet.',
    };
  },
  async getNearbyVendors() {
    return {
      status: 'service-unavailable',
      data: [],
      message: 'Nearby vendor discovery is not connected yet.',
    };
  },
  async getProducts() {
    return {
      status: 'service-unavailable',
      data: [],
      message: 'Marketplace inventory is not connected yet.',
    };
  },
  searchCategories(query: string) {
    void query;
    return [];
  },
};
