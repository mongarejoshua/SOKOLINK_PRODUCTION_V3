import {
  categories,
  getCategoryChildren,
} from '@/features/categories/data/categories';

export function CategoryTree({
  parentId = null,
  onSelect,
}: {
  parentId?: string | null;
  onSelect: (categoryId: string) => void;
}) {
  return (
    <ul className="list-unstyled category-tree">
      {getCategoryChildren(parentId).map((category) => (
        <li key={category.id}>
          <button
            type="button"
            className="btn btn-link text-decoration-none p-1"
            onClick={() => onSelect(category.id)}
          >
            <i className={`bi ${category.icon} me-2`} aria-hidden="true" />
            {category.nameEn}
          </button>
          {categories.some((item) => item.parentId === category.id) && (
            <div className="ms-3">
              <CategoryTree parentId={category.id} onSelect={onSelect} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
