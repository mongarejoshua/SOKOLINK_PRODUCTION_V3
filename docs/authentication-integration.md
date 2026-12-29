# Authentication integration

## Service contract

`frontend/src/features/authentication/service.ts` exposes `AuthService` operations for login, registration, logout, recovery, reset, verification, session retrieval and refresh, MFA, and session data. It returns explicit `AuthResult` success/error objects.

The result distinguishes invalid input, invalid credentials, verification requirements, MFA, access denial, approval status, rate limits, network failures, provider unavailability, and unexpected errors.

## Provider status

Supabase is initialized only when complete public URL/key configuration exists. When credentials are absent, authentication operations return `provider-unavailable`; they never synthesize sessions or success. The existing F03 authorization provider continues to report unavailable and protected portals remain inaccessible.

## Future Supabase work

The backend integration must configure:

- Supabase Auth and secure callback URLs.
- Email, telephone, and/or approved identity providers.
- Password recovery and reset flows.
- Email/phone verification.
- MFA and assurance-level enforcement.
- Session refresh and expiration handling.
- Role and application-status tables.
- Backend role resolution and resource authorization.
- Row Level Security and server-side negative tests.
- Rate limiting and account enumeration protections.

Provider credentials and secrets must remain outside browser code except public keys intended for browser use. Service-role keys must never be placed in frontend configuration.

## Authorization boundaries

Portal selection is presentation navigation, not authorization evidence. Vendor, rider, and administrator access require verified backend identity, approved role/application status, and independent server authorization. Administrator password authentication must not grant administrative access without required MFA and permission checks.

The existing `PortalRouteGuard` is presentation control only. Every protected operation must also be authorized by trusted backend services and database policies.
