import { useLocation } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import { LoginForm } from '@/features/authentication/components/LoginForm';

export function LoginPage() {
  const { pathname } = useLocation();
  const portal: PortalId = pathname.startsWith('/admin')
    ? 'admin'
    : pathname.startsWith('/vendor')
      ? 'vendor'
      : pathname.startsWith('/rider')
        ? 'rider'
        : 'customer';
  return <LoginForm portal={portal} />;
}
