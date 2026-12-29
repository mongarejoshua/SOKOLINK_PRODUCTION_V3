import { useEffect, useRef, useState } from 'react';
import { marketplaceSearchService } from '@/features/search/services/searchService';
import type { SearchSuggestion } from '@/features/search/types/search';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';

export function useSearchSuggestions(rawQuery: string, debounceMs = 300) {
  const [suggestions, setSuggestions] = useState<readonly SearchSuggestion[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    requestRef.current?.abort();
    const query = normalizeSearchQuery(rawQuery);
    if (query.length < 2) {
      const timeout = window.setTimeout(() => {
        setSuggestions([]);
        setIsLoading(false);
      }, 0);
      return () => window.clearTimeout(timeout);
    }
    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const next = await marketplaceSearchService.getSuggestions(
          query,
          controller.signal,
        );
        if (!controller.signal.aborted) setSuggestions(next);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, debounceMs);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
      requestRef.current = null;
    };
  }, [rawQuery, debounceMs]);

  return { suggestions, isLoading };
}
