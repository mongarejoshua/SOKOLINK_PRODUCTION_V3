import { describe, expect, it } from 'vitest';
import {
  resolvePortalAccess,
  type AuthorizationState,
} from '@/routes/authorization';

describe('portal access decisions', () => {
  it('fails closed when authorization is unavailable or identity is missing', () => {
    expect(resolvePortalAccess({ status: 'unavailable' }, 'admin')).toBe(
      'unavailable',
    );
    expect(resolvePortalAccess({ status: 'unauthenticated' }, 'vendor')).toBe(
      'authentication-required',
    );
  });

  it('waits for verification and approval before granting access', () => {
    expect(resolvePortalAccess({ status: 'loading' }, 'rider')).toBe('loading');
    expect(
      resolvePortalAccess(
        {
          status: 'authenticated',
          subjectId: 'test-subject',
          roles: ['vendor'],
          approvalStatus: 'pending',
        },
        'vendor',
      ),
    ).toBe('approval-pending');
  });

  it('requires an approved account with the requested portal role', () => {
    const vendorAccess: AuthorizationState = {
      status: 'authenticated',
      subjectId: 'test-subject',
      roles: ['vendor'],
      approvalStatus: 'approved',
    };

    expect(resolvePortalAccess(vendorAccess, 'vendor')).toBe('authorized');
    expect(resolvePortalAccess(vendorAccess, 'admin')).toBe('forbidden');
    expect(
      resolvePortalAccess(
        { ...vendorAccess, approvalStatus: 'rejected' },
        'vendor',
      ),
    ).toBe('forbidden');
  });
});
