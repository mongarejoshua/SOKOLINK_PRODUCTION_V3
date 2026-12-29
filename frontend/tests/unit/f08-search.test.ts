import { describe, expect, it } from 'vitest';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';
import {
  parseSearchParams,
  serializeSearchParams,
} from '@/features/search/utils/searchQueryParams';
import { marketplaceSearchService } from '@/features/search/services/searchService';

describe('F08 search normalization', () => {
  it('normalizes whitespace and Unicode while preserving technical identifiers', () => {
    expect(normalizeSearchQuery('  Wi-Fi   CAT6  1.5mm²  ')).toBe(
      'Wi-Fi CAT6 1.5mm²',
    );
  });

  it('normalizes compatible Unicode text', () => {
    expect(normalizeSearchQuery('ＣＡＴ６')).toBe('CAT6');
  });
});

describe('F08 search URL parameters', () => {
  it('round-trips supported filters', () => {
    const query = {
      q: 'laptop',
      filters: {
        categoryIds: ['category-computers-accessories'],
        subcategoryIds: [],
        countyId: 'county-ke-047',
        minPrice: 10000,
        maxPrice: 50000,
        brands: [],
        vendorIds: [],
        delivery: [],
        attributes: {},
      },
      sort: 'price-low' as const,
      page: 2,
      pageSize: 20,
      locale: 'en' as const,
    };
    expect(parseSearchParams(serializeSearchParams(query))).toMatchObject({
      q: 'laptop',
      sort: 'price-low',
      page: 2,
    });
  });

  it('rejects invalid page and sort values safely', () => {
    const parsed = parseSearchParams(
      new URLSearchParams('q=phone&page=-2&sort=unknown'),
    );
    expect(parsed.page).toBe(1);
    expect(parsed.sort).toBe('relevance');
  });
});

describe('F08 category suggestions', () => {
  it('returns genuine category matches', async () => {
    const suggestions =
      await marketplaceSearchService.getSuggestions('electronic');
    expect(suggestions.some((item) => item.label === 'Electronics')).toBe(true);
  });

  it('returns conservative typo-tolerant category matches', async () => {
    const suggestions =
      await marketplaceSearchService.getSuggestions('groceris');
    expect(suggestions.some((item) => item.label === 'Groceries')).toBe(true);
  });

  it('does not simulate inventory search', async () => {
    const response = await marketplaceSearchService.search({
      q: 'laptop',
      filters: {
        categoryIds: [],
        subcategoryIds: [],
        brands: [],
        vendorIds: [],
        delivery: [],
        attributes: {},
      },
      sort: 'relevance',
      page: 1,
      pageSize: 20,
      locale: 'en',
    });
    expect(response.status).toBe('service-unavailable');
  });
});
