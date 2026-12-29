# Preliminary architecture

This document describes the intended SokoLink direction. It is not a production deployment specification; implementation details will be refined as product, security, and operational requirements become known.

## Asset-light marketplace

SokoLink is planned as an asset-light platform coordinating independent vendors, customers, and delivery riders. Vendors own and manage their products and fulfilment readiness. The platform facilitates discovery, order coordination, payments, and delivery workflows rather than owning general inventory or a delivery fleet.

## Application interfaces

The web application will provide four role-oriented interfaces:

1. Customer: marketplace discovery, checkout, and order tracking.
2. Vendor: catalog, inventory, and order fulfilment.
3. Rider: delivery offers, pickup, and delivery status.
4. Admin: protected platform operations and oversight.

F01 implemented public development screens and route shells. F03 adds four responsive portal layout foundations and a centralized nested route tree. Customer discovery pages are explicitly data-free placeholders; customer-private, vendor, rider, and administrative routes are guarded and remain unavailable until authorization can be verified. Portal selection changes navigation only and does not grant access.

F02 adds shared brand assets, locally bundled Alan Sans typography, Bootstrap theme overrides, and design tokens used by all existing routes. It adds no portal workflows, authentication, or business data.

F03 centralizes route paths, metadata, and navigation definitions. Route components are lazy-loaded under a Suspense loading state; route titles and breadcrumbs follow route metadata. The desktop portal switcher order is Admin, Rider, Vendor, Customer. Customer navigation includes responsive offcanvas and bottom navigation, while the vendor, rider, and admin foundations use protected dashboard sidebars and mobile navigation. Unknown paths render a branded 404 page; access, pending approval, and application error states have distinct pages.

F04 adds reusable UI foundations without introducing marketplace workflows or production records. Shared button, form, file, feedback, table, pagination, dialog, and display modules use Bootstrap and the existing Alan Sans/design-token system. Data tables and form controls accept external state and callbacks for future real services. React Hook Form and Zod provide reusable form registration and validation patterns. These components are not security boundaries and do not upload files or confirm successful backend operations.

F09.2 standardizes the application on Bootstrap 5.3.9 and Bootstrap Icons
1.13.2. Bootstrap provides layout, responsive utilities, components and theme
variables; custom CSS is limited to brand identity and application-specific
interactions. Data tables and form controls accept external state and callbacks for future real services. React Hook Form and Zod provide reusable form registration and validation patterns. These components are not security boundaries and do not upload files or confirm successful backend operations.

F05 adds public authentication interfaces and typed provider contracts for customer, vendor, rider, and administrator access. Login, registration, recovery, verification, MFA, callback, and session-expired routes are present, but no provider is considered operational merely because an interface renders. The current provider adapter returns provider-unavailable without a real configured provider. Protected dashboards and application statuses remain fail-closed under F03 authorization.

## Shared backend and data

The planned backend is a shared Supabase project backed by PostgreSQL. The database will hold platform identity, vendor and rider profiles, catalog, orders, payments, deliveries, financial records, and audit data. Supabase Edge Functions are a candidate boundary for trusted server-side operations. Row Level Security (RLS), least privilege, and server-side validation must be designed and tested before real user or business data is used.

## Authentication and authorization

The planned identity layer uses Supabase Auth. Application roles and resource relationships must be represented and enforced by database policies and trusted server-side operations, not by client-side route visibility. Administrative actions require explicit authorization and auditability. F03 provides typed frontend authorization states and fail-closed route guards, but the production authorization provider is unavailable and does not authenticate users. Backend authorization and Supabase RLS must independently enforce every protected operation.

## Payment integration

Payment providers such as M-Pesa may be evaluated in a later stage. Provider credentials and transaction verification must remain in trusted backend services. The browser must never be trusted to confirm payment or write authoritative financial records. F01-F03 do not initiate transactions or contain payment credentials.

## Logistics

The future logistics layer will coordinate order readiness, delivery assignment, rider status, and customer tracking. Map rendering/geocoding and any external routing provider remain undecided. Provider keys, location retention, consent, and failure handling require design before implementation. F01-F03 do not request or store location data.

## Future Android application

An Android client may later consume the same authenticated backend and business APIs. Its technology and release pipeline are not selected in F01. It must follow the same authorization and data-minimization requirements as the web clients. Android is not initialized in this stage.

## Planned deployment

The web frontend is expected to be deployed to a static hosting/CDN platform, with Supabase hosting database services and Edge Functions. The provider, environments, secrets management, backups, monitoring, and recovery targets are all pending decisions. No paid service or deployment has been configured.
