import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '@/features/marketplace/components/ProductCard';
import { marketplaceStorefrontService } from '../service';
import type { StorefrontLookupResult } from '../types';
import '@/features/storefronts/styles/storefronts.css';

export function StorefrontPage() {
  const { vendorId } = useParams();
  const [result, setResult] = useState<StorefrontLookupResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    marketplaceStorefrontService
      .getStorefront(vendorId ?? '')
      .then((next) => {
        if (active) setResult(next);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [vendorId, retryKey]);

  if (loading) {
    return (
      <main className="container sl-storefront-state" role="status">
        <span className="spinner-border text-success" aria-hidden="true" />
        <p className="mt-3 mb-0">Loading storefront…</p>
      </main>
    );
  }

  if (!result?.data) {
    const status = result?.status ?? 'not-found';
    return (
      <main className="container sl-storefront-state">
        <div className="sl-storefront-state-card" role="status">
          <i className="bi bi-shop" aria-hidden="true" />
          <h1 className="h3">Store unavailable</h1>
          <p>{result?.message ?? 'This vendor storefront is unavailable.'}</p>
          {(status === 'service-unavailable' || status === 'network-error') && (
            <button
              type="button"
              className="btn btn-outline-success me-2"
              onClick={() => {
                setLoading(true);
                setRetryKey((value) => value + 1);
              }}
            >
              Retry
            </button>
          )}
          <Link className="btn btn-success" to="/customer">
            Return to marketplace
          </Link>
        </div>
      </main>
    );
  }

  const storefront = result.data;
  return (
    <main className="sl-storefront-page">
      <header className="sl-storefront-header">
        <div className="container py-4">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb sl-storefront-breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/customer">Marketplace</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {storefront.vendor.businessName}
              </li>
            </ol>
          </nav>
          <h1 className="h2">{storefront.vendor.businessName}</h1>
          {storefront.locationLabel && (
            <p className="text-secondary mb-0">{storefront.locationLabel}</p>
          )}
        </div>
      </header>
      <section className="container py-4">
        {storefront.description && (
          <p className="sl-storefront-description">{storefront.description}</p>
        )}
        {storefront.products.length > 0 ? (
          <>
            <h2 className="h4 mb-3">Products</h2>
            <div className="sl-storefront-products">
              {storefront.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    id: product.id,
                    name: product.name,
                    vendorName: storefront.vendor.businessName,
                    currency: product.price.currency,
                    sellingPrice: product.price.amount,
                    originalPrice: product.price.originalAmount,
                    unit: product.price.unit,
                    imageUrl: product.images[0]?.url,
                    productDestination: `/customer/products/${product.id}`,
                    stockStatus: product.inventory.stockStatus,
                    verifiedProductData: true,
                  }}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="sl-storefront-empty">
            <i className="bi bi-box-seam" aria-hidden="true" />
            <h2 className="h5">No published products</h2>
            <p className="mb-0 text-secondary">
              This store has no public products to display.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
