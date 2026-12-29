# Security baseline

This is a preliminary security direction, not a security assessment or production control set. F03 adds frontend route guards, but the application still has no implemented authentication provider, backend authorization, or sensitive business data.

- Enforce identity, role, and resource ownership in the backend and PostgreSQL RLS; never rely on hiding frontend links.
- Keep service-role keys, payment credentials, signing secrets, and provider callbacks on trusted servers only.
- Validate and authorize every state-changing request server-side; use transactions and idempotency for financial operations.
- Add audit records for privileged actions and protect access to them.
- Minimize personal and location data; define retention, deletion, monitoring, backups, and incident response before launch.
- Test both permitted and denied access paths, including cross-tenant and administrative operations.

F03 route guards fail closed while authorization is unavailable and require an approved account with the requested portal role before rendering protected routes. The current production authorization service always reports `unavailable`; no fake session, local role assignment, or administrative bypass exists. These frontend guards only control presentation and are not security boundaries. Backend authorization, Supabase RLS, and negative authorization tests remain required before protected data or workflows are introduced.

F04 client-side validation improves form usability and catches malformed input before an operation is attempted. It does not prove identity, account ownership, file safety, authorization, or server acceptance. File content types and sizes must be validated again by trusted backend services, and password, telephone, amount, date, quantity, and URL validation must be repeated as appropriate at authoritative boundaries. F04 notification and dialog components only report caller-confirmed outcomes; they do not fabricate successful marketplace operations.

F05 authentication pages are frontend-only until a real provider is connected. They do not store passwords, OTP codes, recovery tokens, or fabricated sessions. The service contract returns provider-unavailable when no real provider exists. Vendor/rider applications and administrator access require backend ownership, approval, MFA, role resolution, and independent server authorization. Safe redirects are limited to internal destinations within the selected portal.
