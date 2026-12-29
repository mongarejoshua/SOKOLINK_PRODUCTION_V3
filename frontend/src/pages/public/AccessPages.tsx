import { Link, useLocation } from 'react-router-dom';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { routePaths } from '@/routes/routePaths';

interface AccessPageProps {
  title: string;
  description: string;
  icon: string;
}

function AccessPage({ title, description, icon }: AccessPageProps) {
  return (
    <PageContainer className="access-page">
      <section className="access-panel" role="status">
        <i className={`bi ${icon} access-panel-icon`} aria-hidden="true" />
        <PageHeader title={title} description={description} />
        <div className="d-flex flex-wrap gap-2">
          <Link className="btn btn-primary" to={routePaths.home}>
            Return to SokoLink
          </Link>
          <Link className="btn btn-outline-primary" to="/customer">
            Customer portal
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}

export function AuthenticationRequiredPage() {
  const location = useLocation();
  const from = (location.state as { from?: unknown } | null)?.from;

  return (
    <AccessPage
      title="Authentication required"
      description={
        typeof from === 'string'
          ? 'Your identity and portal access cannot be verified. Sign-in is not available yet, so this protected page remains closed.'
          : 'Sign-in and identity verification are not available yet. Protected portal pages remain closed until access can be verified.'
      }
      icon="bi-lock"
    />
  );
}

export function AccessDeniedPage() {
  return (
    <AccessPage
      title="Access denied"
      description="Your verified account does not have permission to view this page."
      icon="bi-shield-exclamation"
    />
  );
}

export function ApprovalPendingPage() {
  return (
    <AccessPage
      title="Approval pending"
      description="This account is awaiting portal approval. No protected information is available."
      icon="bi-hourglass-split"
    />
  );
}
