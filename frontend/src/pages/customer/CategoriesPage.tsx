import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  categories,
  getCategoryChildren,
} from '@/features/categories/data/categories';
import { CategoryBreadcrumbs } from '@/features/categories/components/CategoryBreadcrumbs';
import { CategoryGrid } from '@/features/categories/components/CategoryGrid';

export function CategoriesPage() {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const selected = categorySlug
    ? categories.find((category) => category.slug === categorySlug)
    : undefined;
  const visible = useMemo(() => {
    const items = selected
      ? selected.parentId
        ? getCategoryChildren(selected.parentId)
        : getCategoryChildren(selected.id)
      : getCategoryChildren(null);
    return items.filter((category) =>
      `${category.nameEn} ${category.nameSw}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );
  }, [query, selected]);

  return (
    <section className="container py-4 py-lg-5">
      {selected && <CategoryBreadcrumbs categoryId={selected.id} />}
      <p className="page-eyebrow mb-2">Product reference</p>
      <h1 className="section-heading mb-3">
        {selected?.nameEn ?? 'Product categories'}
      </h1>
      {selected?.parentId && (
        <p className="text-secondary">
          Browse subcategories. Inventory and vendor listings are not connected.
        </p>
      )}
      <label className="form-label" htmlFor="category-search">
        Search categories
      </label>
      <input
        id="category-search"
        type="search"
        className="form-control mb-4"
        value={query}
        onChange={(event) => {
          const nextQuery = event.currentTarget.value;
          setQuery(nextQuery);
          const nextParams = new URLSearchParams(searchParams);
          if (nextQuery.trim()) nextParams.set('search', nextQuery);
          else nextParams.delete('search');
          setSearchParams(nextParams, { replace: true });
        }}
        placeholder="Filter category names"
      />
      {visible.length > 0 ? (
        <CategoryGrid categories={visible} />
      ) : (
        <div className="alert alert-light border" role="status">
          No categories match this search.
        </div>
      )}
      <p className="small text-secondary mt-4 mb-0">
        Category availability and publishing restrictions require backend
        records. No product listings are displayed.
      </p>
    </section>
  );
}
