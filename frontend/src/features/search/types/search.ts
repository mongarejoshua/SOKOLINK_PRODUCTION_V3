import type { Category } from '@/features/categories/types';
import type { County } from '@/features/geography/types';

export type SearchStatus =
  | 'idle'
  | 'loading'
  | 'success'
  | 'empty'
  | 'service-unavailable'
  | 'network-error'
  | 'invalid-request';

export type SearchSort = 'relevance' | 'price-low' | 'price-high' | 'newest';

export interface SearchFilters {
  categoryIds: readonly string[];
  subcategoryIds: readonly string[];
  countyId?: string;
  townId?: string;
  minPrice?: number;
  maxPrice?: number;
  brands: readonly string[];
  vendorIds: readonly string[];
  rating?: 1 | 2 | 3 | 4;
  availability?: 'in-stock' | 'available' | 'preorder';
  delivery: readonly string[];
  attributes: Readonly<Record<string, readonly string[]>>;
}

export interface SearchQuery {
  q: string;
  filters: SearchFilters;
  sort: SearchSort;
  page: number;
  pageSize: number;
  locale: 'en' | 'sw';
}

export interface SearchSuggestion {
  id: string;
  label: string;
  group: 'category' | 'subcategory' | 'brand' | 'vendor' | 'recent';
  categoryId?: string;
  matchText?: string;
}

export interface SearchPagination {
  page: number;
  pageSize: number;
  totalItems: number | null;
  totalPages: number | null;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface SearchResultBase {
  id: string;
  kind: 'product' | 'vendor' | 'category';
}

export interface CategorySearchResult extends SearchResultBase {
  kind: 'category';
  category: Category;
}

export interface SearchResponse {
  status: SearchStatus;
  query: SearchQuery;
  suggestions: readonly SearchSuggestion[];
  results: readonly CategorySearchResult[];
  pagination: SearchPagination;
  message?: string;
  capabilities: SearchCapabilities;
}

export interface SearchCapabilities {
  categories: boolean;
  subcategories: boolean;
  countyFilter: boolean;
  townFilter: boolean;
  priceFilter: boolean;
  brandFilter: boolean;
  vendorFilter: boolean;
  ratingFilter: boolean;
  availabilityFilter: boolean;
  deliveryFilter: boolean;
  attributes: boolean;
  sorting: readonly SearchSort[];
  pagination: boolean;
  liveInventory: boolean;
}

export interface SearchError {
  code:
    | 'invalid-query'
    | 'invalid-filter'
    | 'network-error'
    | 'service-unavailable';
  message: string;
}

export interface SearchReferenceContext {
  counties: readonly County[];
  categories: readonly Category[];
}
