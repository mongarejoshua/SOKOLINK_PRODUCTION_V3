import {
  categories,
  getCategoryChildren,
} from '@/features/categories/data/categories';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';
import type { SearchFilters as SearchFiltersType } from '@/features/search/types/search';

interface Props {
  value: SearchFiltersType;
  onChange: (value: SearchFiltersType) => void;
}

export function SearchFilters({ value, onChange }: Props) {
  const parentCategories = getCategoryChildren(null);
  const townsForCounty = value.countyId
    ? towns.filter((town) => town.countyId === value.countyId)
    : [];

  function toggleCategory(categoryId: string) {
    const selected = value.categoryIds.includes(categoryId);
    onChange({
      ...value,
      categoryIds: selected
        ? value.categoryIds.filter((id) => id !== categoryId)
        : [...value.categoryIds, categoryId],
      subcategoryIds: [],
      attributes: {},
    });
  }

  return (
    <div className="sl-search-filters">
      <fieldset className="sl-filter-group">
        <legend>Category</legend>
        {parentCategories.map((category) => (
          <label className="form-check" key={category.id}>
            <input
              className="form-check-input"
              type="checkbox"
              checked={value.categoryIds.includes(category.id)}
              onChange={() => toggleCategory(category.id)}
            />
            <span className="form-check-label">{category.nameEn}</span>
          </label>
        ))}
      </fieldset>
      {value.categoryIds.length > 0 && (
        <fieldset className="sl-filter-group">
          <legend>Subcategory</legend>
          {value.categoryIds.flatMap((categoryId) =>
            getCategoryChildren(categoryId).map((category) => (
              <label className="form-check" key={category.id}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={value.subcategoryIds.includes(category.id)}
                  onChange={(event) =>
                    onChange({
                      ...value,
                      subcategoryIds: event.currentTarget.checked
                        ? [...value.subcategoryIds, category.id]
                        : value.subcategoryIds.filter(
                            (id) => id !== category.id,
                          ),
                    })
                  }
                />
                <span className="form-check-label">{category.nameEn}</span>
              </label>
            )),
          )}
        </fieldset>
      )}
      <fieldset className="sl-filter-group">
        <legend>County</legend>
        <label className="visually-hidden" htmlFor="search-county">
          County
        </label>
        <select
          id="search-county"
          className="form-select"
          value={value.countyId ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              countyId: event.currentTarget.value || undefined,
              townId: undefined,
            })
          }
        >
          <option value="">All counties</option>
          {counties.map((county) => (
            <option key={county.id} value={county.id}>
              {county.name}
            </option>
          ))}
        </select>
      </fieldset>
      {value.countyId && (
        <fieldset className="sl-filter-group">
          <legend>Town</legend>
          <label className="visually-hidden" htmlFor="search-town">
            Town
          </label>
          <select
            id="search-town"
            className="form-select"
            value={value.townId ?? ''}
            onChange={(event) =>
              onChange({
                ...value,
                townId: event.currentTarget.value || undefined,
              })
            }
          >
            <option value="">All towns</option>
            {townsForCounty.map((town) => (
              <option key={town.id} value={town.id}>
                {town.name}
              </option>
            ))}
          </select>
        </fieldset>
      )}
      <fieldset className="sl-filter-group">
        <legend>Category reference</legend>
        <p className="small text-secondary mb-0">
          {categories.length} categories are available. Live inventory filters
          will appear when the backend is connected.
        </p>
      </fieldset>
    </div>
  );
}
