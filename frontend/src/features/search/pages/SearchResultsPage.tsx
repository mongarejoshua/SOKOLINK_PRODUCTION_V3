import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories } from '@/features/categories/data/categories';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';
import { MarketplaceSearchBar } from '@/features/search/components/MarketplaceSearchBar';
import { SearchFilters } from '@/features/search/components/SearchFilters';
import { useRecentSearches } from '@/features/search/hooks/useRecentSearches';
import { marketplaceSearchService } from '@/features/search/services/searchService';
import type {
  SearchFilters as SearchFiltersType,
  SearchResponse,
} from '@/features/search/types/search';
import {
  emptyFilters,
  parseSearchParams,
  serializeSearchParams,
} from '@/features/search/utils/searchQueryParams';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';
import '@/features/search/styles/search.css';

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const parsed = useMemo(() => parseSearchParams(searchParams), [searchParams]);
  const [draftFilters, setDraftFilters] = useState<SearchFiltersType>(
    parsed.filters,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const recent = useRecentSearches();

  useEffect(() => {
    if (!parsed.q) {
      return;
    }
    let active = true;
    const loadingTimer = window.setTimeout(() => setLoading(true), 0);
    marketplaceSearchService
      .search({
        q: parsed.q,
        filters: parsed.filters,
        sort: parsed.sort,
        page: parsed.page,
        pageSize: 20,
        locale: 'en',
      })
      .then((next) => {
        if (active) setResponse(next);
      })
      .finally(() => {
        if (active) {
          window.clearTimeout(loadingTimer);
          setLoading(false);
        }
      });
    return () => {
      active = false;
      window.clearTimeout(loadingTimer);
    };
  }, [parsed.q, parsed.filters, parsed.sort, parsed.page]);

  function updateQuery(next: {
    q?: string;
    filters?: SearchFiltersType;
    sort?: 'relevance' | 'price-low' | 'price-high' | 'newest';
  }) {
    const q = normalizeSearchQuery(next.q ?? parsed.q);
    const filters = next.filters ?? parsed.filters;
    const sort = next.sort ?? parsed.sort;
    const params = serializeSearchParams({
      q,
      filters,
      sort,
      page: 1,
      pageSize: 20,
      locale: 'en',
    });
    setSearchParams(params);
  }

  function submit(query: string) {
    recent.submit(query);
    updateQuery({ q: query });
  }

  function removeCategory(id: string) {
    updateQuery({
      filters: {
        ...parsed.filters,
        categoryIds: parsed.filters.categoryIds.filter((value) => value !== id),
      },
    });
  }

  const activeChips: {
    key: string;
    label: string;
    remove: () => void;
  }[] = [
    ...parsed.filters.categoryIds
      .map((id) => {
        const category = categories.find((item) => item.id === id);
        return category
          ? {
              key: `category-${id}`,
              label: category.nameEn,
              remove: () => removeCategory(id),
            }
          : null;
      })
      .filter(
        (chip): chip is { key: string; label: string; remove: () => void } =>
          chip !== null,
      ),
    ...parsed.filters.subcategoryIds
      .map((id) => {
        const category = categories.find((item) => item.id === id);
        return category
          ? {
              key: `subcategory-${id}`,
              label: category.nameEn,
              remove: () =>
                updateQuery({
                  filters: {
                    ...parsed.filters,
                    subcategoryIds: parsed.filters.subcategoryIds.filter(
                      (value) => value !== id,
                    ),
                  },
                }),
            }
          : null;
      })
      .filter(
        (chip): chip is { key: string; label: string; remove: () => void } =>
          chip !== null,
      ),
  ];
  if (parsed.filters.countyId) {
    const county = counties.find((item) => item.id === parsed.filters.countyId);
    if (county)
      activeChips.push({
        key: 'county',
        label: county.name,
        remove: () =>
          updateQuery({
            filters: {
              ...parsed.filters,
              countyId: undefined,
              townId: undefined,
            },
          }),
      });
  }
  if (parsed.filters.townId) {
    const town = towns.find((item) => item.id === parsed.filters.townId);
    if (town)
      activeChips.push({
        key: 'town',
        label: town.name,
        remove: () =>
          updateQuery({ filters: { ...parsed.filters, townId: undefined } }),
      });
  }

  return (
    <main className="sl-search-page">
      <section className="container py-4">
        <MarketplaceSearchBar initialQuery={parsed.q} onSubmit={submit} />
        {activeChips.length > 0 && (
          <div className="sl-active-filters mt-3" aria-label="Active filters">
            {activeChips.map((chip) => (
              <button
                type="button"
                className="btn btn-outline-success btn-sm"
                key={chip.key}
                onClick={chip.remove}
              >
                {chip.label}
                <i className="bi bi-x ms-2" aria-hidden="true" />
                <span className="visually-hidden">Remove filter</span>
              </button>
            ))}
            <button
              type="button"
              className="btn btn-link btn-sm"
              onClick={() => updateQuery({ filters: emptyFilters() })}
            >
              Clear all
            </button>
          </div>
        )}
        <div className="d-flex align-items-center justify-content-between mt-4">
          <div>
            <p className="page-eyebrow mb-1">Marketplace search</p>
            <h1 className="h2 mb-0">Search</h1>
            {parsed.q && (
              <p className="text-secondary mb-0 mt-2">
                Results for “{parsed.q}”
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary d-lg-none"
            aria-expanded={drawerOpen}
            onClick={() => {
              setDraftFilters(parsed.filters);
              setDrawerOpen(true);
            }}
          >
            <i className="bi bi-sliders me-2" aria-hidden="true" />
            Filters
          </button>
        </div>
        <div className="sl-search-layout mt-4">
          <aside
            className="sl-search-sidebar d-none d-lg-block"
            aria-label="Search filters"
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 mb-0">Filters</h2>
              <button
                type="button"
                className="btn btn-link btn-sm"
                onClick={() => updateQuery({ filters: emptyFilters() })}
              >
                Clear
              </button>
            </div>
            <SearchFilters
              value={parsed.filters}
              onChange={(next) => updateQuery({ filters: next })}
            />
          </aside>
          <section className="sl-search-results" aria-live="polite">
            {!parsed.q && (
              <div className="sl-search-state">
                <i className="bi bi-search" aria-hidden="true" />
                <h2>Start a search</h2>
                <p>Enter a product, brand, store or category name.</p>
              </div>
            )}
            {parsed.q && loading && (
              <div className="sl-search-state" role="status">
                <span className="spinner-border" aria-hidden="true" />
                <p className="mt-3 mb-0">Checking marketplace inventory…</p>
              </div>
            )}
            {parsed.q &&
              !loading &&
              response?.status === 'service-unavailable' && (
                <div className="sl-search-state" role="status">
                  <i className="bi bi-cloud-slash" aria-hidden="true" />
                  <h2>Search service unavailable</h2>
                  <p>{response.message}</p>
                  <button
                    type="button"
                    className="btn btn-outline-success"
                    onClick={() => submit(parsed.q)}
                  >
                    Retry
                  </button>
                </div>
              )}
          </section>
        </div>
      </section>
      {drawerOpen && (
        <div
          className="sl-search-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-drawer-title"
        >
          <div
            className="sl-search-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="sl-search-drawer-panel">
            <div className="d-flex justify-content-between align-items-center">
              <h2 id="filter-drawer-title" className="h5 mb-0">
                Filters
              </h2>
              <button
                type="button"
                className="btn btn-light"
                aria-label="Close filters"
                onClick={() => setDrawerOpen(false)}
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto flex-grow-1 py-3">
              <SearchFilters value={draftFilters} onChange={setDraftFilters} />
            </div>
            <div className="d-flex gap-2 pt-3 border-top">
              <button
                type="button"
                className="btn btn-outline-secondary flex-fill"
                onClick={() => setDraftFilters(emptyFilters())}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-success flex-fill"
                onClick={() => {
                  updateQuery({ filters: draftFilters });
                  setDrawerOpen(false);
                }}
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
