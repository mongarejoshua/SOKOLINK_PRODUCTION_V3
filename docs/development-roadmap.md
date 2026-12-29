# Development roadmap

The roadmap is staged. Work beyond the currently approved stage must wait for approval and should be broken into separately reviewed milestones.

## Frontend development

- **F01 — Foundation (complete):** Vite/React/TypeScript workspace, shared providers, configuration, accessible responsive navigation, public landing page, non-authenticated portal route shells, baseline tests, and documentation.
- **F02 — Branding and global design system (complete):** mandatory local Alan Sans, licensed font attribution, original SokoLink SVG branding, global design tokens, accessible Bootstrap styling, portal-shell styling, responsive and browser verification.
- **F03 — Routing, navigation, and portal layouts (complete):** centralized nested lazy routes, four responsive portal layout foundations, ordered global portal switcher, route metadata/breadcrumbs, fail-closed typed frontend guards, branded error/access pages, and unit/integration/browser coverage. Backend identity and authorization are not implemented.
- **F04 — Reusable components and form validation (complete):** shared controls, accessible form fields, search and file selection, generic tables and pagination, dialogs, feedback/display components, Zod/RHF schemas, Kenyan phone normalization, and shared date/currency/file helpers.
- **F05 — Authentication interfaces and account access (frontend complete):** public customer/vendor/rider login and registration entry, administrator login, recovery, verification, MFA and session interfaces, typed unavailable provider behavior, and safe portal redirect handling. Operational authentication remains pending real provider/backend integration.
- **F06 — Kenyan geography and product categories (complete):** 47-county geography, towns/service centres, location selection, category hierarchy, attributes, vehicle types and delivery references.
- **F06.1 — Application-wide UI/UX redesign (complete):** public homepage and information pages, auth Home navigation, professional footer variants, FAQ search, honest contact state, draft legal routes, localization controls and responsive browser coverage.
- **F07 — Customer marketplace homepage (frontend complete):** public `/` and `/customer` discovery, category search, location context, typed marketplace contracts, reusable product presentation, honest unavailable states and responsive marketplace navigation.
- **Planned:** account creation/sign-in flows; functional customer, vendor, rider, and admin workflows; localized English/Kiswahili content; catalog and order workflows.
- **Planned:** typed API/service boundaries, query caching for real services, maps/charts where required, and broader browser-level end-to-end coverage for business workflows.

## Backend and database development

- **Planned:** threat model and data model; Supabase project configuration; migrations, RLS policies, and role/access tests.
- **Planned:** trusted Edge Functions and validated API boundaries for order lifecycle, payment verification, ledger writes, and notifications.
- **Planned:** authentication, vendor/rider onboarding and verification, product/inventory, orders, delivery coordination, and audit logging.
- **Planned:** provider sandbox evaluation and reconciliation design before any live payment enablement.

## Integration, testing, and deployment

- **Planned:** contract and integration tests across web and backend; backend authorization-negative tests; full WCAG 2.2 AA and assistive-technology audit.
- **Planned:** staging environment, secret management, backups, monitoring, incident procedures, and deployment automation.
- **Planned:** controlled production readiness review, rollout, and post-launch operations.
- Android client planning and implementation are deferred; Android is not part of F01.
