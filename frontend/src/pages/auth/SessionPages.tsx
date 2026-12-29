import { Link } from 'react-router-dom';
import { InlineAlert } from '@/components/feedback/Feedback';

export function AuthCallbackPage() {
  return (
    <div className="auth-card">
      <h1 className="page-title">Authentication callback</h1>
      <InlineAlert tone="warning">
        Provider callback processing is not active. Return to a login page until
        Supabase Auth or another approved provider is connected.
      </InlineAlert>
      <p className="mt-3 mb-0">
        <Link to="/customer/login">Return to customer sign in</Link>
      </p>
    </div>
  );
}

export function SessionExpiredPage() {
  return (
    <div className="auth-card">
      <h1 className="page-title">Session expired</h1>
      <InlineAlert tone="info">
        Sign in again to continue. Protected routes remain unavailable until a
        verified session is established.
      </InlineAlert>
      <p className="mt-3 mb-0">
        <Link to="/customer/login">Return to customer sign in</Link>
      </p>
    </div>
  );
}
