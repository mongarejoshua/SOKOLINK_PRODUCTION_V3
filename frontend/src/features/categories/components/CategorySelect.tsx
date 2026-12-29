import { useId, useState } from 'react';
import { categories } from '@/features/categories/data/categories';

export function CategorySelect({
  value,
  onChange,
  disabled,
  error,
}: {
  value?: string;
  onChange: (categoryId: string) => void;
  disabled?: boolean;
  error?: string;
}) {
  const id = useId();
  const [query, setQuery] = useState('');
  const parents = categories.filter((category) => !category.parentId);
  const matches = parents.filter((category) =>
    `${category.nameEn} ${category.nameSw}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={id}>
        Product category
      </label>
      <input
        id={`${id}-search`}
        className="form-control mb-2"
        type="search"
        placeholder="Search categories"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        disabled={disabled}
      />
      <select
        id={id}
        className={`form-select${error ? ' is-invalid' : ''}`}
        value={value ?? ''}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.currentTarget.value)}
      >
        <option value="">Select a category</option>
        {matches.map((category) => (
          <option key={category.id} value={category.id}>
            {category.nameEn}
          </option>
        ))}
      </select>
      {error && (
        <div className="invalid-feedback d-block" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
