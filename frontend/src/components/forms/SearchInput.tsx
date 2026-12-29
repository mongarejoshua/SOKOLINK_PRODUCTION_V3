import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';

export interface SearchSuggestion {
  id: string;
  label: string;
  description?: string;
}

export function SearchInput({
  label = 'Search',
  value,
  onChange,
  onSearch,
  suggestions = [],
  onSelectSuggestion,
  isLoading = false,
  emptyMessage = 'No results found.',
  debounceMs,
  placeholder = 'Search',
}: {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch: (query: string) => void;
  suggestions?: readonly SearchSuggestion[];
  onSelectSuggestion?: (suggestion: SearchSuggestion) => void;
  isLoading?: boolean;
  emptyMessage?: string;
  debounceMs?: number;
  placeholder?: string;
}) {
  const generatedId = useId();
  const inputId = `${generatedId}-search`;
  const listId = `${generatedId}-suggestions`;
  const [internalQuery, setInternalQuery] = useState(value ?? '');
  const query = value ?? internalQuery;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceMs === undefined || !query.trim()) {
      return;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => onSearch(query.trim()), debounceMs);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [debounceMs, onSearch, query]);

  const hasSuggestions = suggestions.length > 0;
  const showEmpty = isOpen && !isLoading && query.trim() && !hasSuggestions;

  function updateQuery(nextValue: string) {
    setInternalQuery(nextValue);
    setActiveIndex(-1);
    setIsOpen(Boolean(nextValue.trim()));
    onChange?.(nextValue);
  }

  function chooseSuggestion(index: number) {
    const suggestion = suggestions[index];
    if (suggestion) {
      updateQuery(suggestion.label);
      setIsOpen(false);
      onSelectSuggestion?.(suggestion);
    }
  }

  return (
    <div className="sl-search position-relative">
      <label className="form-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="input-group">
        <span className="input-group-text" aria-hidden="true">
          <i className="bi bi-search" />
        </span>
        <input
          id={inputId}
          className="form-control"
          type="search"
          role="combobox"
          autoComplete="off"
          placeholder={placeholder}
          value={query}
          aria-autocomplete="list"
          aria-expanded={isOpen && (hasSuggestions || Boolean(showEmpty))}
          aria-controls={listId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined
          }
          onFocus={() => setIsOpen(Boolean(query.trim()))}
          onChange={(event) => updateQuery(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && hasSuggestions) {
              event.preventDefault();
              setIsOpen(true);
              setActiveIndex((index) => (index + 1) % suggestions.length);
            } else if (event.key === 'ArrowUp' && hasSuggestions) {
              event.preventDefault();
              setActiveIndex(
                (index) =>
                  (index - 1 + suggestions.length) % suggestions.length,
              );
            } else if (event.key === 'Enter' && activeIndex >= 0) {
              event.preventDefault();
              chooseSuggestion(activeIndex);
            } else if (event.key === 'Enter') {
              event.preventDefault();
              const submittedQuery = query.trim();
              if (submittedQuery) {
                setIsOpen(false);
                onSearch(submittedQuery);
              }
            } else if (event.key === 'Escape') {
              setIsOpen(false);
              setActiveIndex(-1);
            }
          }}
        />
        {query && (
          <Button
            variant="outline"
            size="md"
            aria-label="Clear search"
            iconOnly
            onClick={() => updateQuery('')}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </Button>
        )}
        {isLoading && (
          <span
            className="input-group-text"
            role="status"
            aria-label="Searching"
          >
            <span
              className="spinner-border spinner-border-sm"
              aria-hidden="true"
            />
          </span>
        )}
      </div>
      {isOpen && (
        <ul
          className="sl-search-results list-group position-absolute w-100"
          id={listId}
          role="listbox"
          aria-label={`${label} suggestions`}
        >
          {suggestions.map((suggestion, index) => (
            <li
              className="list-group-item p-0"
              id={`${listId}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => chooseSuggestion(index)}
              key={suggestion.id}
            >
              <span className="sl-search-option d-block p-3">
                <span className="d-block">{suggestion.label}</span>
                {suggestion.description && (
                  <span className="d-block small text-secondary">
                    {suggestion.description}
                  </span>
                )}
              </span>
            </li>
          ))}
          {showEmpty && (
            <li className="list-group-item text-secondary" role="status">
              {emptyMessage}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
