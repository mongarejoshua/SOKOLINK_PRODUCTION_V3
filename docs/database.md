# Preliminary database architecture

This is a conceptual outline for the future Supabase/PostgreSQL backend. It is subject to requirements discovery, threat modeling, and migration-level refinement. No backend schema has been implemented in F01.

## Identity and access management

Supabase Auth will provide identities. Application profile and role data should be separated from authentication credentials. Memberships, role assignments, and resource ownership must support least-privilege access, with RLS policies for every exposed table. Administrative permissions must not be inferred from client input.

## Planned domain records

- **Vendors:** legal/business profile, verification status, operating locations, and account state.
- **Riders:** profile, verification status, service areas, and availability.
- **Products and inventory:** vendor-owned listings, categories, pricing, availability, and stock movements.
- **Orders:** customer, vendor, line items, amounts, lifecycle state, and immutable status history; multi-vendor checkout boundaries require further design.
- **Payments:** provider references, amounts, currency, status, and reconciliation data; writes and verification must be server-controlled.
- **Deliveries:** order association, assignment, pickup/drop-off state, and limited location events where necessary.
- **Financial ledger:** append-oriented, auditable entries for charges, refunds, vendor settlements, and platform accounting.
- **Reviews:** customer-authored feedback linked to eligible completed orders, subject to moderation rules.
- **Notifications:** delivery channel, recipient, template/event reference, and send status without unnecessary sensitive payloads.
- **Security and audit records:** actor, action, target, timestamp, and relevant redacted metadata for privileged or sensitive operations.

## Integrity and security considerations

Use foreign keys, constraints, and transactions for cross-record invariants. Keep a durable order and ledger history rather than relying only on mutable status fields. Apply RLS and test both allowed and denied access for each role. Avoid storing payment credentials, card data, or unnecessary personal/location data. Define retention, deletion, backup, and audit access policies before production.
