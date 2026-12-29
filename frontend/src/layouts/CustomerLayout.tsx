import { Outlet, Link } from 'react-router-dom';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { PortalLinkList } from '@/components/navigation/PortalLinkList';
import { useLocationStore } from '@/stores/locationStore';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';
import { portalNavigation } from '@/routes/portalNavigation';

const customerNavigation = portalNavigation.customer;
const customerBottomNavigation = customerNavigation.filter(
  (item) => item.bottomNavigation,
);

export function CustomerLayout() {
  const selection = useLocationStore((state) => state.selection);
  const countyName = selection
    ? counties.find((county) => county.id === selection.countyId)?.name
    : undefined;
  const townName = selection
    ? towns.find((town) => town.id === selection.townId)?.name
    : undefined;
  const locationLabel =
    [townName, countyName].filter(Boolean).join(', ') || 'Location';

  return (
    <div className="customer-layout">
      <div className="customer-navigation-bar d-none d-xl-block">
        <div className="container d-flex align-items-center gap-3">
          <nav
            className="customer-desktop-navigation"
            aria-label="Customer navigation"
          >
            <PortalLinkList
              portal="customer"
              items={customerNavigation}
              className="customer-navigation-links"
            />
          </nav>
          <div className="customer-desktop-utilities d-flex align-items-center gap-3 ms-auto">
            <Link to="/customer/location" className="customer-utility-link">
              <i className="bi bi-geo-alt me-1" aria-hidden="true" />
              {locationLabel}
            </Link>
            <LanguageSwitcher compact />
            <Link to="/customer/login" className="customer-utility-link">
              Sign in
            </Link>
            <Link to="/customer/register" className="customer-utility-link">
              Create account
            </Link>
          </div>
        </div>
      </div>

      <Outlet />

      <nav
        className="customer-bottom-navigation d-lg-none"
        aria-label="Primary customer navigation"
      >
        <PortalLinkList
          portal="customer"
          items={customerBottomNavigation}
          className="customer-bottom-navigation-links"
        />
      </nav>
    </div>
  );
}
