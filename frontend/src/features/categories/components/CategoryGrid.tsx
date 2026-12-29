import { Link } from 'react-router-dom';
import type { Category } from '@/features/categories/types';

export function CategoryGrid({
  categories,
}: {
  categories: readonly Category[];
}) {
  return (
    <div className="row g-3">
      {categories.map((category) => (
        <div className="col-6 col-md-4 col-lg-3" key={category.id}>
          <Link
            to={`/customer/categories/${category.slug}`}
            className="card h-100 text-decoration-none category-card"
          >
            <div className="card-body text-center">
              <i
                className={`bi ${category.icon} fs-3 text-success`}
                aria-hidden="true"
              />
              <h2 className="h6 mt-3 mb-1 text-dark">{category.nameEn}</h2>
              <p className="small text-secondary mb-0 swahili-label">
                {category.nameSw}
              </p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
