import { useId, useState } from 'react';
import { useSearchSuggestions } from '@/features/search/hooks/useSearchSuggestions';
import type { SearchSuggestion } from '@/features/search/types/search';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';

interface Props {
  initialQuery?: string;
  onSubmit: (query: string) => void;
  locale?: 'en' | 'sw';
}

export function MarketplaceSearchBar({
  initialQuery = '',
  onSubmit,
  locale = 'en',
}: Props) {
  const inputId = useId();
  const listId = `${inputId}-suggestions`;
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const { suggestions, isLoading } = useSearchSuggestions(query);
  const placeholder =
    locale === 'sw'
      ? 'Tafuta bidhaa, chapa na maduka'
      : 'Search products, brands and stores';

  function submit(value: string) {
    const normalized = normalizeSearchQuery(value);
    if (!normalized) return;
    setOpen(false);
    setActiveIndex(-1);
    onSubmit(normalized);
  }

  function choose(suggestion: SearchSuggestion) {
    setQuery(suggestion.label);
    submit(suggestion.label);
  }

  return (
    <div className="sl-marketplace-search position-relative">
      <label className="visually-hidden" htmlFor={inputId}>
        Marketplace search
      </label>
      <div className="input-group sl-marketplace-search-input">
        <span className="input-group-text" aria-hidden="true">
          <i className="bi bi-search" />
        </span>
        <input
          id={inputId}
          type="search"
          role="combobox"
          className="form-control"
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined
          }
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onBlur={(event) => {
            if (
              !event.currentTarget.parentElement?.contains(event.relatedTarget)
            ) {
              setOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && suggestions.length > 0) {
              event.preventDefault();
              setOpen(true);
              setActiveIndex((current) =>
                current + 1 >= suggestions.length ? 0 : current + 1,
              );
            } else if (event.key === 'ArrowUp' && suggestions.length > 0) {
              event.preventDefault();
              setActiveIndex((current) =>
                current <= 0 ? suggestions.length - 1 : current - 1,
              );
            } else if (event.key === 'Enter' && activeIndex >= 0) {
              event.preventDefault();
              const suggestion = suggestions[activeIndex];
              if (suggestion) choose(suggestion);
            } else if (event.key === 'Enter') {
              event.preventDefault();
              submit(query);
            } else if (event.key === 'Escape') {
              setOpen(false);
              setActiveIndex(-1);
            }
          }}
        />
        {query && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          className="btn btn-success"
          onClick={() => submit(query)}
        >
          {isLoading ? (
            <span
              className="spinner-border spinner-border-sm"
              aria-label="Searching"
            />
          ) : (
            <>
              <i className="bi bi-search d-sm-none" aria-hidden="true" />
              <span className="d-none d-sm-inline">Search</span>
            </>
          )}
        </button>
      </div>
      {open && normalizeSearchQuery(query).length >= 2 && (
        <ul
          id={listId}
          className="sl-search-suggestions list-group"
          role="listbox"
        >
          {suggestions.map((suggestion, index) => (
            <li
              id={`${listId}-${index}`}
              key={suggestion.id}
              role="option"
              aria-selected={index === activeIndex}
              className={`list-group-item ${index === activeIndex ? 'active' : ''}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(suggestion)}
            >
              <i
                className={`bi ${suggestion.group === 'category' || suggestion.group === 'subcategory' ? 'bi-grid' : 'bi-search'} me-2`}
                aria-hidden="true"
              />
              {suggestion.label}
              <small className="d-block text-secondary ms-4">
                {suggestion.group === 'subcategory'
                  ? 'Subcategory'
                  : 'Category'}
              </small>
            </li>
          ))}
          {!isLoading && suggestions.length === 0 && (
            <li className="list-group-item text-secondary" role="status">
              No reference category matches this search.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
