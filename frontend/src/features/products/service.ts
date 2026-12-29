import { supabase } from '@/services/supabase';
import type { ProductLookupResult, ProductDetails } from './types';

export interface ProductService {
  getProduct(productId: string): Promise<ProductLookupResult>;
  getRelatedProducts(
    product: ProductDetails,
  ): Promise<readonly ProductDetails[]>;
}

export const unavailableProductMessage =
  'Product details are unavailable because the live catalogue service is not connected.';

export const marketplaceProductService: ProductService = {
  async getProduct(productId) {
    if (!productId.trim()) {
      return {
        status: 'not-found',
        message: 'The product identifier is missing.',
      };
    }
    if (!supabase) {
      return {
        status: 'service-unavailable',
        message: unavailableProductMessage,
      };
    }

    try {
      const { data, error } = await supabase.rpc('get_public_product_details', {
        p_product_id: productId,
      });
      if (error) {
        return {
          status: 'network-error',
          message:
            'The product service could not be reached. Please try again.',
        };
      }
      if (!data) {
        return {
          status: 'not-found',
          message: 'This product is not available or no longer published.',
        };
      }
      return {
        status: 'invalid-response',
        message: 'The product service returned data in an unsupported format.',
      };
    } catch {
      return {
        status: 'network-error',
        message: 'The product service could not be reached. Please try again.',
      };
    }
  },
  async getRelatedProducts() {
    return [];
  },
};
