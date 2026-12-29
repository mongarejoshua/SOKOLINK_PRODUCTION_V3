# Authentication frontend

F05 provides public authentication interfaces and strongly typed frontend service contracts. It does not create users, sessions, roles, MFA challenges, recovery tokens, or successful authentication states.

## Routes

- Customer: `/customer/login`, `/customer/register`
- Vendor: `/vendor/login`, `/vendor/register`
- Rider: `/rider/login`, `/rider/register`
- Admin: `/admin/login`
- Shared recovery: `/auth/forgot-password`, `/auth/reset-password`
- Verification: `/auth/verify-email`, `/auth/verify-phone`
- MFA: `/auth/mfa`
- Provider callback: `/auth/callback`
- Session expired: `/auth/session-expired`
- Protected application status: `/vendor/application-status`, `/rider/application-status`

There is no public `/admin/register` route. Protected application-status routes use the existing fail-closed portal guard.

## Interface behavior

Login and registration pages use F04 form fields and Zod/RHF validation. Password fields support visibility toggles and password-manager autocomplete. Sensitive form values are unmounted and cleared when a portal route changes.

Customer registration validates names, email, Kenyan telephone format, password strength, confirmation, Terms acceptance, and Privacy acknowledgement. Vendor and rider entry screens distinguish existing-account holders from new applicants and state that approval is required. No vendor or rider application is automatically approved.

Recovery feedback is generic and is only shown after a real provider result. Reset, email verification, phone verification, MFA, and callback routes remain provider-dependent and never issue or verify secrets locally.

## Redirect safety

Redirect destinations must be internal absolute paths. Protocol-relative URLs, external URLs, newline characters, and cross-portal destinations are rejected. Successful login navigation is allowed only for a destination under the selected portal. Application-status and session behavior remain guard-controlled.
