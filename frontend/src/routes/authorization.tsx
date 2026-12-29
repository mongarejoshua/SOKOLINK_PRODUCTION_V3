import type { PortalId } from '@/config/appConfig';

export type AuthorizationState =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'unauthenticated' }
  | {
      status: 'authenticated';
      subjectId: string;
      roles: readonly PortalId[];
      approvalStatus: 'pending' | 'approved' | 'rejected';
    };

export type PortalAccessDecision =
  | 'loading'
  | 'unavailable'
  | 'authentication-required'
  | 'approval-pending'
  | 'forbidden'
  | 'authorized';

export interface AuthorizationService {
  getState(): AuthorizationState;
}

export const authorizationService: AuthorizationService = {
  getState: () => ({ status: 'unavailable' }),
};

export function resolvePortalAccess(
  state: AuthorizationState,
  requiredPortal: PortalId,
): PortalAccessDecision {
  switch (state.status) {
    case 'loading':
      return 'loading';
    case 'unavailable':
      return 'unavailable';
    case 'unauthenticated':
      return 'authentication-required';
    case 'authenticated':
      if (state.approvalStatus === 'pending') {
        return 'approval-pending';
      }

      if (
        state.approvalStatus !== 'approved' ||
        !state.roles.includes(requiredPortal)
      ) {
        return 'forbidden';
      }

      return 'authorized';
  }
}
