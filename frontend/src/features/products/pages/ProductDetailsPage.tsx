import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { formatCurrency } from '@/utils/currency';
import { ProductImageGallery } from '../components/ProductImageGallery';
import { ProductVariantSelector } from '../components/ProductVariantSelector';
import { marketplaceProductService } from '../service';
import type { ProductLookupResult, ProductSelection } from '../types';
import '@/features/products/styles/products.css';

function StatePage({
  title,
  message,
  canRetry,
  onRetry,
}: {
  title: string;
  message: string;
  canRetry: boolean;
  onRetry: () => void;
}) {
  return (
    <main className="container sl-product-state">
      <div className="sl-product-state-card" role="status">
        <i className="bi bi-box-seam" aria-hidden="true" />
        <h1 className="h3">{title}</h1>
        <p>{message}</p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          {canRetry && (
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={onRetry}
            >
              Retry
            </button>
          )}
          <Link className="btn btn-success" to="/customer">
            Return to marketplace
          </Link>
        </div>
      </div>
    </main>
  );
}

export function ProductDetailsPage() {
  const { productId } = useParams();
  const location = useLocation();
  const [result, setResult] = useState<ProductLookupResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [selections, setSelections] = useState<readonly ProductSelection[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    marketplaceProductService
      .getProduct(productId ?? '')
      .then((next) => {
        if (active) setResult(next);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId, retryKey]);

  if (loading) {
    return (
      <main className="container sl-product-state" role="status">
        <span className="spinner-border text-success" aria-hidden="true" />
        <p className="mt-3 mb-0">Loading product details…</p>
      </main>
    );
  }

  if (!result?.data) {
    const titles: Record<
      Exclude<ProductLookupResult['status'], 'success'>,
      string
    > = {
      'not-found': 'Product not found',
      removed: 'Product removed',
      suspended: 'Listing unavailable',
      'inactive-vendor': 'Store unavailable',
      'invalid-response': 'Product details unavailable',
      'service-unavailable': 'Product service unavailable',
      'network-error': 'Connection problem',
    };
    const status = result?.status ?? 'not-found';
    return (
      <StatePage
        title={titles[status as keyof typeof titles] ?? 'Product unavailable'}
        message={result?.message ?? 'This product is unavailable.'}
        canRetry={
          status === 'service-unavailable' || status === 'network-error'
        }
        onRetry={() => {
          setLoading(true);
          setRetryKey((value) => value + 1);
        }}
      />
    );
  }

  const product = result.data;
  const price = formatCurrency(product.price.amount, {
    currency: product.price.currency,
  });
  const originalPrice =
    product.price.originalAmount !== undefined
      ? formatCurrency(product.price.originalAmount, {
          currency: product.price.currency,
        })
      : null;
  const needsVariantSelection = product.variants.length > selections.length;
  const returnDestination =
    typeof location.state === 'object' &&
    location.state !== null &&
    'searchLocation' in location.state &&
    typeof location.state.searchLocation === 'string'
      ? location.state.searchLocation
      : '/customer/search';

  return (
    <main className="sl-product-page">
      <div className="container py-3">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb sl-product-breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/customer">Marketplace</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/customer/categories/${product.categoryId}`}>
                {product.categoryName}
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>
        <button
          type="button"
          className="btn btn-link px-0 sl-return-link"
          onClick={() => window.history.back()}
        >
          <i className="bi bi-arrow-left me-2" aria-hidden="true" />
          Back to results
        </button>
      </div>
      <section className="container sl-product-layout pb-5">
        <ProductImageGallery
          images={product.images}
          productName={product.name}
        />
        <article className="sl-product-summary">
          <p className="text-secondary mb-1">
            {product.brand || product.categoryName}
          </p>
          <h1 className="h2">{product.name}</h1>
          {product.ratingSummary && (
            <p className="small mb-3">
              {product.ratingSummary.average.toFixed(1)}{' '}
              <i className="bi bi-star-fill" aria-hidden="true" /> ·{' '}
              {product.ratingSummary.reviewCount} reviews
            </p>
          )}
          <div className="sl-product-price-row">
            <strong>{price}</strong>
            {originalPrice &&
              product.price.originalAmount! > product.price.amount && (
                <span className="text-decoration-line-through text-secondary">
                  {originalPrice}
                </span>
              )}
          </div>
          {product.price.unit && (
            <p className="small text-secondary">Per {product.price.unit}</p>
          )}
          <p className="sl-stock-status">
            <i className="bi bi-circle-fill" aria-hidden="true" />
            {product.inventory.stockStatus === 'out-of-stock'
              ? 'Out of stock'
              : product.inventory.stockStatus === 'low-stock'
                ? 'Low stock'
                : 'In stock'}
          </p>

          <ProductVariantSelector
            variants={product.variants}
            selections={selections}
            onChange={setSelections}
          />

          <div className="sl-product-quantity">
            <label htmlFor="product-quantity" className="fw-semibold">
              Quantity
            </label>
            <input
              id="product-quantity"
              className="form-control"
              type="number"
              min={product.price.quantityMinimum ?? 1}
              max={product.inventory.availableQuantity}
              value={quantity}
              onChange={(event) =>
                setQuantity(Math.max(1, Number(event.target.value) || 1))
              }
            />
          </div>

          <div className="d-grid gap-2 mt-3">
            <button
              type="button"
              className="btn btn-success"
              disabled={
                needsVariantSelection ||
                product.inventory.stockStatus === 'out-of-stock'
              }
            >
              <i className="bi bi-cart-plus me-2" aria-hidden="true" />
              Add to cart
            </button>
            <button
              type="button"
              className="btn btn-outline-success"
              disabled={
                needsVariantSelection ||
                product.inventory.stockStatus === 'out-of-stock'
              }
            >
              Buy now
            </button>
            <button type="button" className="btn btn-link" disabled>
              <i className="bi bi-heart me-2" aria-hidden="true" />
              Wishlist unavailable
            </button>
          </div>
          {needsVariantSelection && (
            <p className="small text-secondary mt-2 mb-0">
              Select all options to continue.
            </p>
          )}

          {product.deliveryEstimate && (
            <div className="sl-product-info-box mt-4">
              <i className="bi bi-truck" aria-hidden="true" />
              <div>
                <strong>Delivery</strong>
                <p className="mb-0 small">{product.deliveryEstimate}</p>
              </div>
            </div>
          )}
        </article>
      </section>

      <section className="container sl-product-details-grid pb-5">
        <div>
          <h2 className="h4">Description</h2>
          <p>
            {product.description ||
              'The vendor has not provided a public description.'}
          </p>
        </div>
        <div>
          <h2 className="h4">Specifications</h2>
          {product.specifications.length > 0 ? (
            <dl className="sl-product-specifications">
              {product.specifications.map((specification) => (
                <div key={specification.label}>
                  <dt>{specification.label}</dt>
                  <dd>{specification.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-secondary">
              No specifications have been published.
            </p>
          )}
        </div>
        <aside className="sl-vendor-card">
          <p className="page-eyebrow mb-1">Sold by</p>
          <h2 className="h5">{product.vendor.businessName}</h2>
          {product.vendor.locationLabel && (
            <p className="small text-secondary">
              {product.vendor.locationLabel}
            </p>
          )}
          <Link
            className="btn btn-outline-success"
            to={product.vendor.storeDestination}
          >
            Visit store
          </Link>
        </aside>
      </section>
      <section className="container pb-5">
        <h2 className="h4">Reviews</h2>
        <p className="text-secondary">
          Customer reviews are not currently available.
        </p>
        <Link className="btn btn-link px-0" to={returnDestination}>
          Return to previous results
        </Link>
      </section>
    </main>
  );
}
