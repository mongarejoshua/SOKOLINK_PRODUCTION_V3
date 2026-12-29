import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';

export function LocationsPage() {
  return (
    <div className="container public-page">
      <header className="public-page-header">
        <p className="page-eyebrow mb-2">Locations</p>
        <h1 className="display-heading mb-3">Explore Kenyan locations</h1>
        <p className="lead text-secondary mb-0">
          Reference coverage is available for all 47 counties. This does not
          confirm operational delivery coverage.
        </p>
      </header>
      <div className="county-directory">
        {counties.map((county) => (
          <section className="county-directory-card" key={county.id}>
            <h2>{county.name}</h2>
            <p>
              {towns
                .filter((town) => town.countyId === county.id)
                .map((town) => town.name)
                .join(', ')}
            </p>
          </section>
        ))}
      </div>
      <Link className="btn btn-success mt-4" to="/customer/location">
        Choose my browsing location
      </Link>
    </div>
  );
}

export function DeliveryInformationPage() {
  return (
    <div className="container public-page">
      <header className="public-page-header">
        <p className="page-eyebrow mb-2">Delivery information</p>
        <h1 className="display-heading mb-3">
          How delivery coverage will work
        </h1>
        <p className="lead text-secondary mb-0">
          Availability depends on verified vendor, rider and courier records,
          not county selection alone.
        </p>
      </header>
      <div className="public-content-grid">
        <section>
          <h2>Delivery methods</h2>
          <p>
            Independent riders, local couriers, inter-county couriers, scheduled
            delivery and customer pickup are planned fulfilment categories.
          </p>
          <h2>Delivery charges</h2>
          <p>
            Future standard pricing must use the real route between the vendor
            location and customer delivery location. Standard delivery has an
            approved minimum charge of KES 50. No courier or rider rates are
            currently configured.
          </p>
        </section>
        <aside className="public-information-card">
          <h2 className="h5">Availability status</h2>
          <p className="mb-0">
            Unknown until a trusted backend returns delivery-zone and
            service-provider records.
          </p>
        </aside>
      </div>
    </div>
  );
}

export function PartnersPage({
  type = 'vendors',
}: {
  type?: 'vendors' | 'riders' | 'logistics';
}) {
  const { pathname } = useLocation();
  const resolvedType =
    type === 'vendors' && pathname.includes('/riders')
      ? 'riders'
      : type === 'vendors' && pathname.includes('/logistics')
        ? 'logistics'
        : type;
  const copy = {
    vendors: [
      'Vendor partnerships',
      'Apply to sell independently',
      'Submit a vendor application and complete future verification before operational access is granted.',
      '/vendor/register',
      'Become a vendor',
    ],
    riders: [
      'Rider partnerships',
      'Work as an independent delivery partner',
      'Submit a rider application and complete future vehicle and identity verification.',
      '/rider/register',
      'Become a rider',
    ],
    logistics: [
      'Logistics partnerships',
      'Provider integration is not currently configured',
      'Approved courier partners will require separate business verification and API or operational integration.',
      '/contact',
      'Ask about partnerships',
    ],
  } as const;
  const [eyebrow, title, description, path, action] = copy[resolvedType];
  return (
    <div className="container public-page">
      <header className="public-page-header">
        <p className="page-eyebrow mb-2">{eyebrow}</p>
        <h1 className="display-heading mb-3">{title}</h1>
        <p className="lead text-secondary mb-0">{description}</p>
      </header>
      <Link className="btn btn-success" to={path}>
        {action}
      </Link>
    </div>
  );
}
