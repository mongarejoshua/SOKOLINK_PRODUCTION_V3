import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { routePaths } from '@/routes/routePaths';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';

export function SiteFooter() {
  const { pathname } = useLocation();
  const isAuthentication =
    pathname.startsWith('/auth/') ||
    pathname.endsWith('/login') ||
    pathname.endsWith('/register') ||
    pathname.endsWith('/application-status');
  const isDashboard =
    ['/vendor', '/rider', '/admin'].some(
      (portal) => pathname === portal || pathname.startsWith(`${portal}/`),
    ) && !pathname.endsWith('/login');

  if (isAuthentication) {
    return (
      <footer className="compact-footer">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <BrandLogo
            variant="primary"
            size="footer"
            className="site-footer-brand"
            ariaLabel="SokoLink home"
          />
          <nav aria-label="Authentication footer">
            <Link to={routePaths.home}>Home</Link>
            <Link to={routePaths.help}>Help</Link>
            <Link to={routePaths.contact}>Contact</Link>
            <Link to={routePaths.privacy}>Privacy</Link>
            <Link to={routePaths.terms}>Terms</Link>
          </nav>
          <p className="mb-0">© {new Date().getFullYear()} SokoLink</p>
        </div>
      </footer>
    );
  }

  if (isDashboard) {
    return (
      <footer className="minimal-footer">
        <div className="container d-flex justify-content-between align-items-center">
          <BrandLogo
            variant="primary"
            size="footer"
            className="site-footer-brand"
            ariaLabel="SokoLink home"
          />
          <p className="mb-0">© {new Date().getFullYear()} SokoLink</p>
          <Link to={routePaths.home}>Public homepage</Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand-row mb-4">
          <BrandLogo
            variant="dark"
            size="footer"
            className="site-footer-brand"
            ariaLabel="SokoLink home"
          />
          <p className="footer-description">
            SokoLink connects customers, local businesses and delivery partners
            across Kenya through one convenient marketplace.
          </p>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-6 g-4">
          <FooterSection title="About SokoLink">
            <Link to={routePaths.about}>About Us</Link>
            <Link to={routePaths.howItWorks}>How It Works</Link>
            <Link to={routePaths.mission}>Our Mission</Link>
            <Link to={routePaths.faq}>Frequently Asked Questions</Link>
          </FooterSection>
          <FooterSection title="Customer support">
            <Link to={routePaths.help}>Help Centre</Link>
            <Link to={routePaths.contact}>Contact Us</Link>
            <Link to={routePaths.deliveryInformation}>
              Delivery Information
            </Link>
            <Link to={routePaths.returns}>Returns and Refunds</Link>
          </FooterSection>
          <FooterSection title="Partner with us">
            <Link to="/vendor/register">Become a Vendor</Link>
            <Link to="/rider/register">Become a Rider</Link>
            <Link to="/vendor/login">Vendor Login</Link>
            <Link to="/rider/login">Rider Login</Link>
            <Link to={routePaths.logisticsPartners}>
              Logistics Partnerships
            </Link>
          </FooterSection>
          <FooterSection title="Explore">
            <Link to="/customer/categories">Product Categories</Link>
            <Link to={routePaths.locations}>Locations</Link>
            <Link to="/customer/location">Select a Location</Link>
          </FooterSection>
          <FooterSection title="Legal">
            <Link to={routePaths.terms}>Terms and Conditions</Link>
            <Link to={routePaths.privacy}>Privacy Policy</Link>
            <Link to={routePaths.cookies}>Cookie Policy</Link>
            <Link to={routePaths.returns}>Returns and Refund Policy</Link>
          </FooterSection>
          <FooterSection title="My account">
            <Link to="/customer/login">Sign In</Link>
            <Link to="/customer/register">Create Account</Link>
          </FooterSection>
        </div>
        <div className="footer-bottom d-flex flex-wrap align-items-center justify-content-between gap-3 border-top mt-4 pt-3">
          <p className="mb-0">
            © {new Date().getFullYear()} SokoLink. All rights reserved.
          </p>
          <LanguageSwitcher compact />
          <button
            type="button"
            className="footer-back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <i className="bi bi-arrow-up" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="col">
      <details className="footer-section" open>
        <summary>{title}</summary>
        <nav aria-label={title} className="footer-section-links">
          {children}
        </nav>
      </details>
    </div>
  );
}
