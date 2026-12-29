import { categories } from '@/features/categories/data/categories';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';
import type {
  SearchQuery,
  SearchResponse,
  SearchSuggestion,
} from '@/features/search/types/search';

export interface MarketplaceSearchService {
  search(query: SearchQuery): Promise<SearchResponse>;
  getSuggestions(
    query: string,
    signal?: AbortSignal,
  ): Promise<readonly SearchSuggestion[]>;
}

export const searchCapabilities = {
  categories: true,
  subcategories: true,
  countyFilter: true,
  townFilter: true,
  priceFilter: false,
  brandFilter: false,
  vendorFilter: false,
  ratingFilter: false,
  availabilityFilter: false,
  deliveryFilter: false,
  attributes: true,
  sorting: ['relevance'] as const,
  pagination: false,
  liveInventory: false,
} as const;

function levenshtein(a: string, b: string): number {
  const rows = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = rows[0] ?? 0;
    rows[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const before = rows[j] ?? 0;
      rows[j] = Math.min(
        (rows[j] ?? 0) + 1,
        (rows[j - 1] ?? 0) + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      previous = before;
    }
  }
  return rows[b.length] ?? 0;
}

export const marketplaceSearchService: MarketplaceSearchService = {
  async search(query) {
    return {
      status: 'service-unavailable',
      query,
      suggestions: [],
      results: [],
      pagination: {
        page: query.page,
        pageSize: query.pageSize,
        totalItems: null,
        totalPages: null,
        hasNext: false,
        hasPrevious: query.page > 1,
      },
      message:
        'Product search is unavailable because live inventory is not connected.',
      capabilities: searchCapabilities,
    };
  },
  async getSuggestions(rawQuery, signal) {
    const query = normalizeSearchQuery(rawQuery).toLowerCase();
    if (signal?.aborted || query.length < 2) return [];
    const ranked = categories
      .filter((category) => category.active)
      .map((category) => {
        const name = category.nameEn.toLowerCase();
        const swName = category.nameSw.toLowerCase();
        let rank = 5;
        if (name === query || swName === query) rank = 0;
        else if (name.startsWith(query) || swName.startsWith(query)) rank = 1;
        else if (name.includes(query) || swName.includes(query)) rank = 2;
        else {
          const distance = levenshtein(query, name);
          rank = distance <= 2 ? 3 : 5;
        }
        return { category, rank };
      })
      .filter(({ rank }) => rank < 5)
      .sort(
        (a, b) =>
          a.rank - b.rank ||
          a.category.nameEn.localeCompare(b.category.nameEn, 'en'),
      )
      .slice(0, 8);
    return ranked.map(({ category, rank }) => ({
      id: category.id,
      label: category.nameEn,
      group: category.parentId ? 'subcategory' : 'category',
      categoryId: category.id,
      matchText: rank === 3 ? undefined : query,
    }));
  },
};
