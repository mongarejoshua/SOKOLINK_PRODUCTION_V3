import type { PortalId } from '@/config/appConfig';

export type AuthErrorCode =
  | 'invalid-input'
  | 'invalid-credentials'
  | 'verification-required'
  | 'mfa-required'
  | 'access-denied'
  | 'approval-pending'
  | 'rate-limited'
  | 'network-failure'
  | 'provider-unavailable'
  | 'unexpected-error';

export interface AuthError {
  code: AuthErrorCode;
  message: string;
}

export type AuthResult<T = undefined> =
  { ok: true; data: T } | { ok: false; error: AuthError };

export interface AuthUser {
  id: string;
  email?: string;
  phone?: string;
  emailVerified: boolean;
  phoneVerified: boolean;
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  user: AuthUser;
}

export interface LoginRequest {
  identifier: string;
  password: string;
  rememberMe?: boolean;
  portal: PortalId;
}

export interface CustomerRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  marketingConsent: boolean;
}

export interface VendorRegistrationRequest extends Omit<
  CustomerRegistrationRequest,
  'marketingConsent'
> {
  businessName: string;
  businessType: string;
  existingAccount: boolean;
}

export interface RiderRegistrationRequest extends Omit<
  CustomerRegistrationRequest,
  'marketingConsent'
> {
  deliveryCategory:
    'motorcycle' | 'bicycle' | 'car' | 'van' | 'pickup' | 'other';
  existingAccount: boolean;
}

export interface PasswordRecoveryRequest {
  email: string;
  portal: PortalId;
}

export interface PasswordResetRequest {
  newPassword: string;
  recoveryToken?: string;
}

export interface VerificationRequest {
  destination: string;
  portal: PortalId;
}

export interface MfaChallenge {
  challengeId: string;
  method: 'authenticator' | 'sms' | 'email';
  maskedDestination?: string;
}

export type ApplicationStatus =
  | 'approved'
  | 'pending'
  | 'rejected'
  | 'information-required'
  | 'suspended'
  | 'not-applied';
