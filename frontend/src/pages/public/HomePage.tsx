import { Link } from 'react-router-dom';
import { getCategoryChildren } from '@/features/categories/data/categories';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';
import { useLocationStore } from '@/stores/locationStore';
import { useAppStore } from '@/stores/appStore';

export function HomePage() {
  const selection = useLocationStore((state) => state.selection);
  const language = useAppStore((state) => state.language);
  const parentCategories = getCategoryChildren(null);
  const featuredCategorySlugs = [
    'groceries',
    'food-meals',
    'electronics',
    'mobile-phones',
    'clothing-fashion',
    'farm-produce',
    'home-appliances',
    'electrical-equipment',
    'telecommunications-equipment',
    'auto-spare-parts',
    'beauty-personal-care',
    'furniture',
  ];
  const featuredCategories = featuredCategorySlugs
    .map((slug) => parentCategories.find((category) => category.slug === slug))
    .filter((category) => category !== undefined);

  const countyName = selection
    ? counties.find((county) => county.id === selection.countyId)?.name
    : undefined;
  const townName = selection
    ? towns.find((town) => town.id === selection.townId)?.name
    : undefined;
  const locationLabel = [townName, countyName].filter(Boolean).join(', ');

  return (
    <div className="marketplace-home">
      <section
        className="marketplace-hero"
        aria-labelledby="marketplace-heading"
      >
        <div className="container py-4 py-lg-5">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7 marketplace-hero-content">
              <p className="page-eyebrow mb-2">Local commerce across Kenya</p>
              <h1 id="marketplace-heading" className="display-heading mb-3">
                Shop smarter. Discover local businesses.
              </h1>
              <p className="lead mb-4">
                Explore products and discover businesses across Kenya, all in
                one place.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-1">
                <Link className="btn btn-success" to="/customer/categories">
                  Browse Categories
                </Link>
                <Link
                  className="btn btn-outline-success"
                  to="/customer/location"
                >
                  {selection ? 'Change Location' : 'Select Location'}
                </Link>
              </div>
            </div>
            <div
              className="col-12 col-lg-5 marketplace-hero-visual"
              aria-label="SokoLink marketplace"
            >
              <div className="marketplace-hero-symbol">
                <i className="bi bi-bag-check-fill" aria-hidden="true" />
              </div>
              <div className="marketplace-hero-visual-card marketplace-hero-visual-card--top">
                <i className="bi bi-shop" aria-hidden="true" />
                <span>Local shops</span>
              </div>
              <div className="marketplace-hero-visual-card marketplace-hero-visual-card--bottom">
                <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                <span>Nearby discovery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {locationLabel && (
        <div className="container marketplace-location-note" role="status">
          <i className="bi bi-geo-alt" aria-hidden="true" />
          <span>
            Browsing location: <strong>{locationLabel}</strong>
          </span>
          <Link to="/customer/location">Change</Link>
        </div>
      )}

      <section
        className="container marketplace-section"
        aria-labelledby="shop-category-heading"
      >
        <div className="marketplace-section-heading">
          <div>
            <p className="page-eyebrow mb-1">Explore the marketplace</p>
            <h2 id="shop-category-heading" className="section-heading mb-0">
              Shop by category
            </h2>
          </div>
          <Link className="btn btn-link" to="/customer/categories">
            View all categories
            <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-3">
          {featuredCategories.map((category) => (
            <div className="col" key={category.id}>
              <Link
                className="marketplace-category-card h-100"
                to={`/customer/categories/${category.slug}`}
                aria-label={
                  language === 'sw' ? category.nameSw : category.nameEn
                }
              >
                <span className="marketplace-category-icon" aria-hidden="true">
                  <i className={`bi ${category.icon}`} />
                </span>
                <span>
                  <strong>
                    {language === 'sw' ? category.nameSw : category.nameEn}
                  </strong>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section
        className="container marketplace-section"
        aria-labelledby="discover-heading"
      >
        <div className="marketplace-section-heading">
          <div>
            <p className="page-eyebrow mb-1">Marketplace discovery</p>
            <h2 id="discover-heading" className="section-heading mb-0">
              {locationLabel
                ? `Popular in ${townName ?? countyName}`
                : "Discover what's near you"}
            </h2>
          </div>
        </div>
        {selection ? (
          <div className="marketplace-unavailable-state" role="status">
            <i className="bi bi-shop" aria-hidden="true" />
            <div>
              <h3 className="h5 mb-1">Discover what's near you</h3>
              <p className="mb-0">
                Your location is selected. Nearby shops and products will appear
                when marketplace listings become available.
              </p>
            </div>
          </div>
        ) : (
          <div className="marketplace-unavailable-state" role="status">
            <i className="bi bi-geo-alt" aria-hidden="true" />
            <div>
              <h3 className="h5 mb-1">Find shops near you</h3>
              <p className="mb-0">
                Explore products around your neighbourhood. You can choose your
                location manually without sharing your private address.
              </p>
            </div>
            <Link
              className="btn btn-outline-success ms-lg-auto"
              to="/customer/location"
            >
              Choose location
            </Link>
          </div>
        )}
      </section>

      <section className="container marketplace-section">
        <div className="row g-3 g-lg-4">
          <div className="col-12 col-lg-6">
            <article className="marketplace-partner-card marketplace-partner-card--vendor">
              <i className="bi bi-shop-window" aria-hidden="true" />
              <div>
                <p className="page-eyebrow mb-1">For local businesses</p>
                <h2 className="h3 mb-2">Grow your business</h2>
                <p className="mb-3">Reach more customers through SokoLink.</p>
                <Link className="btn btn-success" to="/vendor/register">
                  Become a Vendor
                </Link>
              </div>
            </article>
          </div>
          <div className="col-12 col-lg-6">
            <article className="marketplace-partner-card marketplace-partner-card--rider">
              <i className="bi bi-bicycle" aria-hidden="true" />
              <div>
                <p className="page-eyebrow mb-1">For delivery partners</p>
                <h2 className="h3 mb-2">Deliver with SokoLink</h2>
                <p className="mb-3">
                  Apply to join our delivery partner network.
                </p>
                <Link className="btn btn-outline-success" to="/rider/register">
                  Become a Rider
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
