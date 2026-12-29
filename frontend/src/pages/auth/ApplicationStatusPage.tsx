import { useLocation } from 'react-router-dom';

export function ApplicationStatusPage() {
  const { pathname } = useLocation();
  const portal = pathname.startsWith('/vendor') ? 'vendor' : 'rider';
  return (
    <div className="auth-card">
      <p className="page-eyebrow mb-2">{portal} application</p>
      <h1 className="page-title">Application status</h1>
      <p className="text-secondary">
        Application ownership and status require verified authentication and
        backend application records. No status is displayed until those services
        are connected.
      </p>
    </div>
  );
}
