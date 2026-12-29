import { Link } from 'react-router-dom';
import type { ProductSummary } from '../types';
import { formatCurrency } from '@/utils/currency';

export function ProductCard({ product }: { product: ProductSummary }) {
  const price = formatCurrency(product.sellingPrice, {
    currency: product.currency,
  });
  const originalPrice =
    product.originalPrice !== undefined
      ? formatCurrency(product.originalPrice, { currency: product.currency })
      : null;

  return (
    <article className="marketplace-product-card card h-100">
      {product.imageUrl ? (
        <img
          className="marketplace-product-image card-img-top"
          src={product.imageUrl}
          alt=""
          loading="lazy"
        />
      ) : (
        <div
          className="marketplace-product-image-placeholder"
          aria-label="Product image unavailable"
        >
          <i className="bi bi-box-seam" aria-hidden="true" />
        </div>
      )}
      <div className="card-body d-flex flex-column">
        <p className="small text-secondary mb-1">{product.vendorName}</p>
        <h3 className="h6 mb-2">{product.name}</h3>
        <p className="marketplace-product-price mb-1">{price}</p>
        {originalPrice && product.originalPrice! > product.sellingPrice ? (
          <p className="small text-secondary text-decoration-line-through mb-2">
            {originalPrice}
          </p>
        ) : null}
        {product.unit ? (
          <p className="small text-secondary mb-2">Per {product.unit}</p>
        ) : null}
        <Link
          className="btn btn-outline-success mt-auto"
          to={product.productDestination}
        >
          View product
        </Link>
      </div>
    </article>
  );
}
