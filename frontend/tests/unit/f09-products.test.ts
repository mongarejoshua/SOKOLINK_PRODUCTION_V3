import { describe, expect, it } from 'vitest';
import { marketplaceProductService } from '@/features/products/service';
import { marketplaceStorefrontService } from '@/features/storefronts/service';

describe('F09 public catalogue contracts', () => {
  it('rejects an empty product identifier without fabricating a result', async () => {
    const result = await marketplaceProductService.getProduct('');
    expect(result.status).toBe('not-found');
  });

  it('rejects an empty storefront identifier without fabricating a result', async () => {
    const result = await marketplaceStorefrontService.getStorefront('');
    expect(result.status).toBe('not-found');
  });

  it('returns a typed unavailable state when live services are absent', async () => {
    const product = await marketplaceProductService.getProduct('unknown-id');
    const storefront =
      await marketplaceStorefrontService.getStorefront('unknown-id');
    expect([
      'service-unavailable',
      'invalid-response',
      'network-error',
      'not-found',
    ]).toContain(product.status);
    expect([
      'service-unavailable',
      'invalid-response',
      'network-error',
      'not-found',
    ]).toContain(storefront.status);
  });
});
