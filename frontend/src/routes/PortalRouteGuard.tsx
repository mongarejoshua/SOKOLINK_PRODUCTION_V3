import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { PortalId } from '@/config/appConfig';
import { RouteLoading } from '@/components/common/RouteLoading';
import { resolvePortalAccess } from '@/routes/authorization';
import { useAuthorizationState } from '@/routes/useAuthorizationState';
import { routePaths } from '@/routes/routePaths';

interface PortalRouteGuardProps {
  portal: PortalId;
}

export function PortalRouteGuard({ portal }: PortalRouteGuardProps) {
  const state = useAuthorizationState();
  const location = useLocation();
  const decision = resolvePortalAccess(state, portal);
  const from = `${location.pathname}${location.search}${location.hash}`;

  if (decision === 'loading') {
    return <RouteLoading label="Checking access" />;
  }

  if (decision === 'unavailable' || decision === 'authentication-required') {
    return (
      <Navigate
        to={routePaths.authenticationRequired}
        replace
        state={{ from }}
      />
    );
  }

  if (decision === 'approval-pending') {
    return (
      <Navigate to={routePaths.approvalPending} replace state={{ from }} />
    );
  }

  if (decision === 'forbidden') {
    return <Navigate to={routePaths.forbidden} replace state={{ from }} />;
  }

  return <Outlet />;
}
