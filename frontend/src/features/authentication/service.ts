import { supabase } from '@/services/supabase';
import type {
  AuthResult,
  AuthSession,
  LoginRequest,
  PasswordRecoveryRequest,
  PasswordResetRequest,
  VerificationRequest,
  CustomerRegistrationRequest,
  MfaChallenge,
  VendorRegistrationRequest,
  RiderRegistrationRequest,
} from '@/features/authentication/types';

export interface AuthService {
  login(request: LoginRequest): Promise<AuthResult<AuthSession>>;
  registerCustomer(request: CustomerRegistrationRequest): Promise<AuthResult>;
  registerVendor(request: VendorRegistrationRequest): Promise<AuthResult>;
  registerRider(request: RiderRegistrationRequest): Promise<AuthResult>;
  logout(): Promise<AuthResult>;
  recoverPassword(request: PasswordRecoveryRequest): Promise<AuthResult>;
  resetPassword(request: PasswordResetRequest): Promise<AuthResult>;
  sendEmailVerification(request: VerificationRequest): Promise<AuthResult>;
  sendPhoneVerification(request: VerificationRequest): Promise<AuthResult>;
  getSession(): Promise<AuthResult<AuthSession | null>>;
  refreshSession(): Promise<AuthResult<AuthSession | null>>;
  challengeMfa(): Promise<AuthResult<MfaChallenge>>;
  verifyMfa(challengeId: string, code: string): Promise<AuthResult>;
}

const unavailable = (): AuthResult<never> => ({
  ok: false,
  error: {
    code: 'provider-unavailable',
    message:
      'Authentication is unavailable because no real provider is configured.',
  },
});

export const authService: AuthService = {
  async login(request) {
    if (!supabase) return unavailable();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: request.identifier,
      password: request.password,
    });
    if (error || !data.session || !data.user) {
      return {
        ok: false,
        error: {
          code: 'invalid-credentials',
          message: 'Unable to sign in with the supplied credentials.',
        },
      };
    }
    return {
      ok: true,
      data: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresAt: data.session.expires_at,
        user: {
          id: data.user.id,
          email: data.user.email,
          phone: data.user.phone,
          emailVerified: Boolean(data.user.email_confirmed_at),
          phoneVerified: Boolean(data.user.phone_confirmed_at),
        },
      },
    };
  },
  async registerCustomer(request) {
    if (!supabase) return unavailable();
    const { error } = await supabase.auth.signUp({
      email: request.email,
      password: request.password,
      options: {
        data: {
          first_name: request.firstName,
          last_name: request.lastName,
          phone: request.phone,
          marketing_consent: request.marketingConsent,
        },
      },
    });
    return error
      ? {
          ok: false,
          error: {
            code: 'unexpected-error',
            message: 'Registration could not be completed.',
          },
        }
      : { ok: true, data: undefined };
  },
  async registerVendor() {
    return unavailable();
  },
  async registerRider() {
    return unavailable();
  },
  async logout() {
    if (!supabase) return unavailable();
    const { error } = await supabase.auth.signOut();
    return error
      ? {
          ok: false,
          error: { code: 'unexpected-error', message: 'Logout failed.' },
        }
      : { ok: true, data: undefined };
  },
  async recoverPassword(request) {
    if (!supabase) return unavailable();
    const { error } = await supabase.auth.resetPasswordForEmail(request.email);
    return error
      ? {
          ok: false,
          error: {
            code: 'unexpected-error',
            message: 'Recovery instructions could not be submitted.',
          },
        }
      : { ok: true, data: undefined };
  },
  async resetPassword() {
    return unavailable();
  },
  async sendEmailVerification() {
    return unavailable();
  },
  async sendPhoneVerification() {
    return unavailable();
  },
  async getSession() {
    if (!supabase) return { ok: true, data: null };
    const { data } = await supabase.auth.getSession();
    if (!data.session) return { ok: true, data: null };
    const session = data.session;
    return {
      ok: true,
      data: {
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        expiresAt: session.expires_at,
        user: {
          id: session.user.id,
          email: session.user.email,
          phone: session.user.phone,
          emailVerified: Boolean(session.user.email_confirmed_at),
          phoneVerified: Boolean(session.user.phone_confirmed_at),
        },
      },
    };
  },
  async refreshSession() {
    if (!supabase) return unavailable();
    const { data, error } = await supabase.auth.refreshSession();
    if (error || !data.session) {
      return {
        ok: false,
        error: { code: 'unexpected-error', message: 'Session refresh failed.' },
      };
    }
    return this.getSession();
  },
  async challengeMfa() {
    return unavailable();
  },
  async verifyMfa() {
    return unavailable();
  },
};
