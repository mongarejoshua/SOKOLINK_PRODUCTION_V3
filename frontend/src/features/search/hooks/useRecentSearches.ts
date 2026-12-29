import { useCallback, useState } from 'react';
import { normalizeSearchQuery } from '@/features/search/utils/normalizeSearchQuery';

export function useRecentSearches(maximum = 8) {
  const [items, setItems] = useState<readonly string[]>([]);

  const submit = useCallback(
    (rawQuery: string) => {
      const query = normalizeSearchQuery(rawQuery);
      if (!query) return;
      setItems((current) =>
        [query, ...current.filter((item) => item !== query)].slice(0, maximum),
      );
    },
    [maximum],
  );

  const remove = useCallback((query: string) => {
    setItems((current) => current.filter((item) => item !== query));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return { items, submit, remove, clear };
}
