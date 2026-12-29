import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

type LegalDocumentKey =
  | 'terms'
  | 'privacy'
  | 'cookies'
  | 'returns'
  | 'vendor-agreement'
  | 'rider-agreement'
  | 'acceptable-use';

const documents: Record<LegalDocumentKey, { title: string; scope: string }> = {
  terms: {
    title: 'Terms and Conditions',
    scope: 'Platform use, account, marketplace and seller terms.',
  },
  privacy: {
    title: 'Privacy Policy',
    scope:
      'Personal data, location privacy, authentication and browser storage.',
  },
  cookies: {
    title: 'Cookie Policy',
    scope:
      'Essential and optional browser storage. No optional tracking is currently activated.',
  },
  returns: {
    title: 'Returns and Refund Policy',
    scope:
      'Future purchase, returns and refund processes. No refund periods are approved here.',
  },
  'vendor-agreement': {
    title: 'Vendor Agreement',
    scope: 'Independent vendor obligations and marketplace participation.',
  },
  'rider-agreement': {
    title: 'Rider Agreement',
    scope:
      'Independent delivery partner responsibilities and vehicle verification.',
  },
  'acceptable-use': {
    title: 'Acceptable Use Policy',
    scope: 'Prohibited conduct and platform safety requirements.',
  },
};

export function LegalPage({ documentKey }: { documentKey?: LegalDocumentKey }) {
  const { pathname } = useLocation();
  const inferredKey = pathname.includes('vendor-agreement')
    ? 'vendor-agreement'
    : pathname.includes('rider-agreement')
      ? 'rider-agreement'
      : pathname.includes('acceptable-use')
        ? 'acceptable-use'
        : pathname.includes('cookies')
          ? 'cookies'
          : pathname.includes('privacy')
            ? 'privacy'
            : pathname.includes('returns')
              ? 'returns'
              : 'terms';
  const key = documentKey ?? inferredKey;
  const document = documents[key] ?? documents.terms;
  return (
    <div className="container public-page legal-page">
      <header className="public-page-header">
        <p className="page-eyebrow mb-2">Draft for legal review</p>
        <h1 className="display-heading mb-2">{document.title}</h1>
        <p className="lead text-secondary">
          Publication status: not approved for binding use
        </p>
      </header>
      <aside className="public-information-card mb-4">
        <strong>Document scope</strong>
        <p className="mb-0 mt-2">{document.scope}</p>
      </aside>
      <article>
        <h2>Draft notice</h2>
        <p>
          This page identifies a required policy area. The detailed document has
          not been approved or published as a binding agreement. It must be
          reviewed against applicable Kenyan law and SokoLink business decisions
          before publication.
        </p>
        <h2>Required review</h2>
        <ul>
          <li>Business identity and registered information</li>
          <li>Consumer protection obligations</li>
          <li>Privacy and data-protection obligations</li>
          <li>Marketplace operator, vendor and rider responsibilities</li>
          <li>Approved effective date and publication controls</li>
        </ul>
      </article>
      <Link className="btn btn-outline-success" to="/help">
        Visit Help Centre
      </Link>
    </div>
  );
}
