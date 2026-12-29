import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SearchInput } from '@/components/forms/SearchInput';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { PortalLinkList } from '@/components/navigation/PortalLinkList';
import { PortalSwitcher } from '@/components/navigation/PortalSwitcher';
import { appConfig } from '@/config/appConfig';
import { categories } from '@/features/categories/data/categories';
import { counties } from '@/features/geography/data/counties';
import { towns } from '@/features/geography/data/towns';
import { useLocationStore } from '@/stores/locationStore';
import { portalNavigation } from '@/routes/portalNavigation';
import { routePaths } from '@/routes/routePaths';

const drawerId = 'portal-navigation-drawer';

export function PortalNavigation() {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selection = useLocationStore((store) => store.selection);
  const countyName = selection
    ? counties.find((county) => county.id === selection.countyId)?.name
    : undefined;
  const townName = selection
    ? towns.find((town) => town.id === selection.townId)?.name
    : undefined;
  const locationLabel =
    selection && (townName || countyName)
      ? [townName, countyName].filter(Boolean).join(', ')
      : 'Choose location';
  const returnPath = (state as { from?: unknown } | null)?.from;
  const activePortal =
    appConfig.portals.find(
      (portal) =>
        pathname === portal.path || pathname.startsWith(`${portal.path}/`),
    ) ??
    (typeof returnPath === 'string'
      ? appConfig.portals.find(
          (portal) =>
            returnPath === portal.path ||
            returnPath.startsWith(`${portal.path}/`),
        )
      : undefined) ??
    appConfig.portals.find((portal) => portal.id === 'customer')!;
  const isAuthenticationRoute =
    pathname.endsWith('/login') ||
    pathname.endsWith('/register') ||
    pathname.startsWith('/auth/') ||
    pathname.endsWith('/application-status');
  const signInPath = `${activePortal.path}/login`;
  const registerPath = `${activePortal.path}/register`;

  const suggestions = searchQuery.trim()
    ? categories
        .filter(
          (category) =>
            category.parentId === null &&
            `${category.nameEn} ${category.nameSw}`
              .toLowerCase()
              .includes(searchQuery.trim().toLowerCase()),
        )
        .slice(0, 6)
        .map((category) => ({
          id: category.id,
          label: category.nameEn,
          description: 'Category',
        }))
    : [];

  function closeDrawer() {
    closeButtonRef.current?.click();
  }

  function submitSearch(query: string) {
    closeDrawer();
    navigate(`/customer/categories?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <nav className="navbar navbar-expand-xl bg-white border-bottom py-2">
      <div className="container">
        <BrandLogo className="navbar-brand" size="navbar" />
        <button
          className="navbar-toggler d-xl-none ms-auto"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target={`#${drawerId}`}
          aria-controls={drawerId}
          aria-label="Open navigation menu"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className="offcanvas-xl offcanvas-end navbar-offcanvas"
          id={drawerId}
          tabIndex={-1}
          aria-labelledby={`${drawerId}-title`}
        >
          <div className="offcanvas-header">
            <h2 className="offcanvas-title h5" id={`${drawerId}-title`}>
              Navigation menu
            </h2>
            <button
              className="btn-close"
              type="button"
              ref={closeButtonRef}
              data-bs-dismiss="offcanvas"
              aria-label="Close navigation menu"
            />
          </div>
          <div className="offcanvas-body d-flex flex-column flex-xl-row align-items-xl-center gap-3">
            <div className="marketplace-header-search flex-grow-1">
              <SearchInput
                label="Marketplace search"
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={submitSearch}
                onSelectSuggestion={(suggestion) =>
                  submitSearch(suggestion.label)
                }
                suggestions={suggestions}
                placeholder="Search products, brands and stores"
              />
            </div>
            <Link
              className="nav-link d-xl-none"
              to="/customer/location"
              onClick={closeDrawer}
            >
              <i className="bi bi-geo-alt me-2" aria-hidden="true" />
              {locationLabel}
            </Link>
            <div className="d-flex flex-column flex-xl-row align-items-xl-center gap-2 gap-xl-3">
              <div className="d-flex flex-column flex-sm-row gap-2">
                <Link
                  className="btn btn-outline-secondary"
                  to={signInPath}
                  onClick={closeDrawer}
                >
                  Sign in
                </Link>
                {activePortal.id !== 'admin' && (
                  <Link
                    className="btn btn-primary"
                    to={registerPath}
                    onClick={closeDrawer}
                  >
                    Create account
                  </Link>
                )}
              </div>
              <nav
                className="d-xl-none"
                aria-label={`${activePortal.label} marketplace navigation`}
              >
                <PortalLinkList
                  portal={activePortal.id}
                  items={portalNavigation[activePortal.id]}
                  className="mobile-offcanvas-links"
                  onNavigate={closeDrawer}
                />
              </nav>
              <PortalSwitcher onNavigate={closeDrawer} />
              <LanguageSwitcher compact />
              <Link
                className="nav-link d-xl-none"
                to={routePaths.help}
                onClick={closeDrawer}
              >
                <i className="bi bi-question-circle me-2" aria-hidden="true" />
                Help and support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
