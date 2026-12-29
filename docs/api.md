# Planned API boundaries

No application API or backend service is implemented in F01. The frontend currently uses only local configuration and route shells.

The planned web client will use typed service modules for identity, catalog, inventory, orders, payment status, delivery, and notifications. Every request must be validated at a trusted boundary; the browser must not be authoritative for permissions, prices, payment confirmation, or ledger entries.

Supabase client access should be limited by RLS and least privilege. Operations requiring secrets, provider callbacks, cross-record transactions, or elevated access belong in trusted Edge Functions or equivalent backend services. API contracts, error semantics, idempotency, pagination, and versioning remain to be defined alongside the database migrations.
