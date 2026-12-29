import { Link } from 'react-router-dom';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';

export function CustomerPage() {
  return (
    <PageContainer className="customer-home">
      <PageHeader
        eyebrow="Customer portal"
        title="Marketplace"
        description="Discover local vendors and products as SokoLink grows."
      />
      <section className="empty-state mb-4" role="status">
        <i className="bi bi-shop-window empty-state-icon" aria-hidden="true" />
        <h2 className="h5">Marketplace listings are not available yet</h2>
        <p className="mb-0">
          Products, vendors, prices, and shopping features have not been
          connected. No sample listings or cart contents are shown.
        </p>
      </section>
      <nav aria-label="Marketplace destinations">
        <ul className="customer-destination-links">
          <li>
            <Link className="btn btn-outline-primary" to="/customer/categories">
              Browse categories
            </Link>
          </li>
          <li>
            <Link className="btn btn-outline-primary" to="/customer/search">
              Search marketplace
            </Link>
          </li>
          <li>
            <Link className="btn btn-outline-primary" to="/customer/nearby">
              Nearby vendors
            </Link>
          </li>
        </ul>
      </nav>
    </PageContainer>
  );
}
