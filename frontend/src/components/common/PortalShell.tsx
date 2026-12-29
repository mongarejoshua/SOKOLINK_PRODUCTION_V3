import { Link } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';

interface PortalShellProps {
  portal: PortalId;
  label: string;
}

export function PortalShell({ portal, label }: PortalShellProps) {
  return (
    <main className="container portal-page py-5">
      <section className="mx-auto portal-shell-panel">
        <span className="badge text-bg-success mb-3">
          Development foundation
        </span>
        <h1 className="page-title">{label} portal</h1>
        <p className="lead text-secondary">
          This is the initial {label.toLowerCase()} route shell for SokoLink.
        </p>
        <p className="mb-4">
          Portal workflows and authentication have not been implemented.
          {portal === 'admin' &&
            ' This page provides no administrative access or sensitive information.'}
        </p>
        <Link className="btn btn-outline-success" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}
