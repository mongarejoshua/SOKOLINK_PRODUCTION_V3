import { supabase } from '@/services/supabase';
import type { StorefrontLookupResult } from './types';

export interface StorefrontService {
  getStorefront(vendorId: string): Promise<StorefrontLookupResult>;
}

export const marketplaceStorefrontService: StorefrontService = {
  async getStorefront(vendorId) {
    if (!vendorId.trim()) {
      return {
        status: 'not-found',
        message: 'The store identifier is missing.',
      };
    }
    if (!supabase) {
      return {
        status: 'service-unavailable',
        message:
          'The vendor storefront is unavailable because the live catalogue service is not connected.',
      };
    }
    try {
      const { data, error } = await supabase.rpc(
        'get_public_vendor_storefront',
        {
          p_vendor_id: vendorId,
        },
      );
      if (error) {
        return {
          status: 'network-error',
          message: 'The store service could not be reached. Please try again.',
        };
      }
      if (!data) {
        return {
          status: 'not-found',
          message: 'This vendor store is not available.',
        };
      }
      return {
        status: 'invalid-response',
        message: 'The store service returned data in an unsupported format.',
      };
    } catch {
      return {
        status: 'network-error',
        message: 'The store service could not be reached. Please try again.',
      };
    }
  },
};
