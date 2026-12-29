import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const publicPageHeading = (
  eyebrow: string,
  title: string,
  description: string,
) => (
  <header className="public-page-header">
    <p className="page-eyebrow mb-2">{eyebrow}</p>
    <h1 className="display-heading mb-3">{title}</h1>
    <p className="lead text-secondary mb-0">{description}</p>
  </header>
);

export function AboutPage() {
  return (
    <div className="container public-page">
      {publicPageHeading(
        'About SokoLink',
        'A marketplace built around Kenya',
        'SokoLink connects customers with independent local businesses and delivery partners through clear, accessible digital tools.',
      )}
      <div className="public-content-grid">
        <section>
          <h2>What SokoLink is</h2>
          <p>
            SokoLink operates the technology marketplace. Independent vendors
            own their inventory and determine their product offerings. Delivery
            partners operate their own vehicles and provide delivery services
            within configured coverage.
          </p>
          <h2>How customers benefit</h2>
          <p>
            Customers can explore product categories, select a browsing location
            and connect with participating sellers as marketplace services
            become available.
          </p>
        </section>
        <aside className="public-information-card">
          <h2 className="h5">Built around responsible access</h2>
          <ul className="mb-0">
            <li>Clear role separation</li>
            <li>Accessible location selection</li>
            <li>Translation-ready interfaces</li>
            <li>Frontend access controls with backend enforcement planned</li>
          </ul>
        </aside>
      </div>
      <div className="public-action-row">
        <Link className="btn btn-success" to="/customer/categories">
          Explore categories
        </Link>
        <Link className="btn btn-outline-success" to="/customer/location">
          Select a location
        </Link>
      </div>
    </div>
  );
}

export function HowItWorksPage() {
  const roles = [
    [
      'Customers',
      [
        'Discover products',
        'Select a delivery location',
        'Choose products',
        'Place an order when ordering is available',
        'Track supported deliveries',
      ],
    ],
    [
      'Vendors',
      [
        'Create or access an account',
        'Apply to become a vendor',
        'Complete future verification',
        'Manage inventory when available',
        'Receive and fulfil eligible orders',
      ],
    ],
    [
      'Riders',
      [
        'Create or access an account',
        'Submit an application',
        'Complete future verification',
        'Receive eligible deliveries when available',
        'Collect and deliver orders',
      ],
    ],
  ] as const;
  return (
    <div className="container public-page">
      {publicPageHeading(
        'How it works',
        'Three roles, one marketplace',
        'The available workflows differ by role. This page distinguishes planned services from features already operating.',
      )}
      <div className="role-grid">
        {roles.map(([role, steps]) => (
          <section className="public-role-card" key={role}>
            <h2>{role}</h2>
            <ol>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <div className="public-action-row">
        <Link className="btn btn-success" to="/customer/register">
          Create customer account
        </Link>
        <Link className="btn btn-outline-success" to="/vendor/register">
          Become a vendor
        </Link>
        <Link className="btn btn-outline-secondary" to="/rider/register">
          Become a rider
        </Link>
      </div>
    </div>
  );
}

export function MissionPage() {
  return (
    <div className="container public-page">
      {publicPageHeading(
        'Our mission',
        'Make local commerce easier to access',
        'SokoLink aims to provide clear marketplace tools that support customers, independent businesses and delivery partners across Kenya.',
      )}
      <div className="public-content-grid">
        <section>
          <h2>Responsible marketplace operations</h2>
          <p>
            Our intended priorities are accessible navigation, clear role
            boundaries, privacy-conscious location use and honest communication
            about service availability.
          </p>
        </section>
        <aside className="public-information-card">
          <h2 className="h5">Current scope</h2>
          <p className="mb-0">
            Marketplace inventory, payments and delivery fulfilment require
            separate verified backend integrations and are not represented as
            operational here.
          </p>
        </aside>
      </div>
    </div>
  );
}

const faqItems = [
  {
    category: 'Account',
    question: 'How do I sign in?',
    answer:
      'Use the Customer, Vendor, Rider or Admin sign-in route. Protected dashboards remain unavailable until a real account and authorization are confirmed.',
  },
  {
    category: 'Location',
    question: 'Does choosing a location confirm delivery?',
    answer:
      'No. Location selection identifies a browsing location only. Actual delivery availability must come from trusted backend records.',
  },
  {
    category: 'Categories',
    question: 'Can I browse categories without an account?',
    answer:
      'Yes. Category reference data is publicly available. Product inventory is not connected in this phase.',
  },
  {
    category: 'Vendor',
    question: 'How do I apply to become a vendor?',
    answer:
      'Open the Vendor registration or application route and submit the available application form. Approval is not granted by this frontend.',
  },
  {
    category: 'Rider',
    question: 'How do I apply to become a rider?',
    answer:
      'Open the Rider registration or application route and select a vehicle classification. Verification and access remain subject to backend review.',
  },
  {
    category: 'Privacy',
    question: 'Are GPS coordinates stored?',
    answer:
      'GPS coordinates are stored only in current session state and are not persisted in browser storage.',
  },
] as const;

export function HelpCentrePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const matches = useMemo(
    () =>
      faqItems.filter((item) => {
        const categoryMatch = category === 'All' || item.category === category;
        const textMatch = `${item.question} ${item.answer}`
          .toLowerCase()
          .includes(query.trim().toLowerCase());
        return categoryMatch && textMatch;
      }),
    [query, category],
  );
  return (
    <div className="container public-page">
      {publicPageHeading(
        'Help Centre',
        'Find answers quickly',
        'Search available account, location, category and partner guidance.',
      )}
      <div className="help-search-panel">
        <label className="form-label" htmlFor="help-search">
          Search help
        </label>
        <div className="d-flex flex-column flex-sm-row gap-2">
          <input
            id="help-search"
            className="form-control"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search a topic"
          />
          <select
            className="form-select help-category"
            value={category}
            onChange={(event) => setCategory(event.currentTarget.value)}
            aria-label="Help category"
          >
            <option>All</option>
            {[...new Set(faqItems.map((item) => item.category))].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          {query && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setQuery('')}
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <div className="faq-list">
        {matches.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {matches.length === 0 && (
          <div className="alert alert-light border" role="status">
            No help articles match this search.
          </div>
        )}
      </div>
    </div>
  );
}
