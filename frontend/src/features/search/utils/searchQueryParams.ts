import type {
  SearchFilters,
  SearchQuery,
  SearchSort,
} from '@/features/search/types/search';

export interface ParsedSearchParams {
  q: string;
  filters: SearchFilters;
  sort: SearchSort;
  page: number;
}

export function emptyFilters(): SearchFilters {
  return {
    categoryIds: [],
    subcategoryIds: [],
    brands: [],
    vendorIds: [],
    delivery: [],
    attributes: {},
  };
}

export function parseSearchParams(params: URLSearchParams): ParsedSearchParams {
  const split = (key: string) =>
    (params.get(key) ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
  const price = (key: 'minPrice' | 'maxPrice') => {
    const raw = params.get(key);
    if (raw === null) return undefined;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : undefined;
  };
  const sort = params.get('sort');
  const validSort: SearchSort =
    sort === 'price-low' || sort === 'price-high' || sort === 'newest'
      ? sort
      : 'relevance';
  const ratingRaw = Number(params.get('rating'));
  const rating = [1, 2, 3, 4].includes(ratingRaw)
    ? (ratingRaw as 1 | 2 | 3 | 4)
    : undefined;
  const availabilityRaw = params.get('availability');
  const availability =
    availabilityRaw === 'in-stock' ||
    availabilityRaw === 'available' ||
    availabilityRaw === 'preorder'
      ? availabilityRaw
      : undefined;
  const pageRaw = Number(params.get('page'));
  return {
    q: params.get('q')?.normalize('NFKC').trim().slice(0, 120) ?? '',
    sort: validSort,
    page: Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : 1,
    filters: {
      categoryIds: split('category'),
      subcategoryIds: split('subcategory'),
      countyId: params.get('county') || undefined,
      townId: params.get('town') || undefined,
      minPrice: price('minPrice'),
      maxPrice: price('maxPrice'),
      brands: split('brand'),
      vendorIds: split('vendor'),
      rating,
      availability,
      delivery: split('delivery'),
      attributes: {},
    },
  };
}

export function serializeSearchParams(query: SearchQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.q) params.set('q', query.q);
  const join = (key: string, values: readonly string[]) => {
    if (values.length > 0) params.set(key, values.join(','));
  };
  join('category', query.filters.categoryIds);
  join('subcategory', query.filters.subcategoryIds);
  if (query.filters.countyId) params.set('county', query.filters.countyId);
  if (query.filters.townId) params.set('town', query.filters.townId);
  if (query.filters.minPrice !== undefined)
    params.set('minPrice', String(query.filters.minPrice));
  if (query.filters.maxPrice !== undefined)
    params.set('maxPrice', String(query.filters.maxPrice));
  join('brand', query.filters.brands);
  join('vendor', query.filters.vendorIds);
  if (query.filters.rating) params.set('rating', String(query.filters.rating));
  if (query.filters.availability)
    params.set('availability', query.filters.availability);
  join('delivery', query.filters.delivery);
  if (query.sort !== 'relevance') params.set('sort', query.sort);
  if (query.page > 1) params.set('page', String(query.page));
  return params;
}
