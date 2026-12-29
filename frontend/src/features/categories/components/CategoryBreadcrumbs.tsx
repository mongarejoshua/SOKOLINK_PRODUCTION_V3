import { Link } from 'react-router-dom';
import { categories } from '@/features/categories/data/categories';

export function CategoryBreadcrumbs({ categoryId }: { categoryId: string }) {
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return null;
  const parent = category.parentId
    ? categories.find((item) => item.id === category.parentId)
    : undefined;
  return (
    <nav aria-label="Category breadcrumb">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link to="/customer/categories">Categories</Link>
        </li>
        {parent && (
          <li className="breadcrumb-item">
            <Link to={`/customer/categories/${parent.slug}`}>
              {parent.nameEn}
            </Link>
          </li>
        )}
        <li className="breadcrumb-item active" aria-current="page">
          {category.nameEn}
        </li>
      </ol>
    </nav>
  );
}
