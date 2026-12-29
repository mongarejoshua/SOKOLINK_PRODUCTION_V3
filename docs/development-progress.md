# Development progress

## F09.2 — Bootstrap standardization

- [x] Audited and preserved the F01-F09.1 frontend implementation.
- [x] Pinned Bootstrap 5.3.9, Bootstrap Icons 1.13.2 and Popper 2.11.8.
- [x] Standardized marketplace hero, category and footer layouts on Bootstrap grid and row utilities.
- [x] Preserved the centralized Alan Sans and SokoLink branding system.
- [x] Removed duplicated custom CSS for hero, category and footer grid layouts.
- [ ] Full WCAG 2.2 AA certification and assistive-technology audit remain outstanding.

## Completed and tested in F01

- [x] Root npm workspace and frontend development/build/check commands.
- [x] Strict TypeScript React/Vite frontend with `@/` source alias.
- [x] Bootstrap 5 and Bootstrap Icons, shared router/query/toast providers, error boundary, i18next initialization, and a minimal Zustand store.
- [x] Central application configuration and safe environment validation; the app can start without Supabase credentials.
- [x] Responsive landing page with Admin, Rider, Vendor, Customer navigation and non-authenticated route shells.
- [x] Unit/integration checks for environment configuration, routes/navigation, and Supabase-less startup.
- [x] Typecheck, lint, tests, production build, and development-server browser verification (see final task report for the executed outcomes).

## F02 — Branding and global design system

- [x] Integrated the Fontsource Alan Sans variable font locally with its OFL-1.1 license and attribution.
- [x] Added original horizontal/dark/light/symbol SVG logos, the React logo component, and SVG favicon.
- [x] Added centralized branding configuration and global color, typography, spacing, component, and Bootstrap tokens.
- [x] Applied the design system to existing navigation, public page, and all four route shells without adding dashboards or business data.
- [x] Added contrast, typography/logo, keyboard-focus, favicon, and responsive route tests; browser validation covers all eight requested widths.
- [x] Verified typecheck, lint, formatting, 10 unit/integration tests, production build, and all 7 Playwright tests in Chrome. Production preview confirmed route rendering, local fonts/icons, and mobile navigation.
- [ ] Full WCAG 2.2 AA certification and assistive-technology audit (not claimed by the focused F02 checks).

## F03 — Routing, navigation, and portal layouts

- [x] Centralized nested route definitions with lazy page loading, Suspense loading UI, route-specific titles, breadcrumbs, and an application error boundary.
- [x] Added the Admin | Rider | Vendor | Customer portal switcher with active-route indication and responsive mobile navigation.
- [x] Added customer responsive navigation, mobile offcanvas, and bottom navigation; added protected responsive dashboard layout foundations for vendor, rider, and admin.
- [x] Added typed authorization states and fail-closed route guards. Production authorization remains unavailable; no identity, role, or permission is fabricated.
- [x] Added branded access-denied, authentication-required, approval-pending, 404, and route-error pages. Customer pages contain no fabricated operational data.
- [x] Updated architecture, security, roadmap, and project progress documentation for F03 and remaining backend/accessibility requirements.
- [x] Verified typecheck, lint, formatting, unit/integration tests, production build, and all 9 Playwright tests in installed Chrome. Browser coverage includes eight widths from 360px to 1920px, keyboard focus, portal switching, protected paths, nested direct URLs and refresh, and branding.
- [ ] Full WCAG 2.2 AA certification and assistive-technology audit remains outstanding.

## F04 — Reusable components and form validation

- [x] Added reusable typed button states; RHF-compatible labeled inputs, password, select/searchable select, textarea, checkbox, radio, switch, and file fields.
- [x] Added callback-driven debounced search, validated file selection with local image preview URL cleanup, responsive typed data tables, controlled pagination, accessible dialogs/confirmation, inline/toast feedback, loading/skeleton/empty/error states.
- [x] Added cards, status badges, avatars, section headings, dividers, tabs, accordions, dropdown menus, and tooltips using Bootstrap, Bootstrap Icons, existing design tokens, and Alan Sans inheritance.
- [x] Added shared Zod schemas and React Hook Form resolver hook for names, email, password/confirmation, Kenyan mobile phones, amounts, quantities, dates, URLs, text length, and file selection.
- [x] Added Kenyan E.164 normalization plus display-only KES/en-KE currency and Africa/Nairobi date/time formatters, with invalid input handling.
- [x] Added unit/integration tests and an isolated Playwright test fixture that is not part of application routes or production output.
- [x] Verified TypeScript, ESLint, formatting, unit/integration suite, production build, and Playwright component/browser tests (see F04 final report for actual counts).
- [x] Updated Zod, i18next, and Vitest to patched compatible major releases; the full npm dependency audit reports zero known vulnerabilities.
- [ ] Full WCAG 2.2 AA and assistive-technology audit remains outstanding.

## F05 — Authentication interfaces and account access

- [x] Added public customer, vendor, rider, and administrator login routes.
- [x] Added customer registration and vendor/rider application entry interfaces.
- [x] Added forgot/reset password, email/phone verification, MFA, callback, session-expired, and application-status interfaces.
- [x] Added strongly typed authentication result, session, user, request, MFA, and application-status contracts.
- [x] Added an unavailable-provider adapter; no fake authentication, account, session, role, OTP, or success state exists.
- [x] Preserved the F03 portal switcher and fail-closed protected-route behavior.
- [x] Documented provider and backend integration requirements.
- [ ] Operational authentication, role resolution, MFA, and Supabase integration remain pending.

## F06 — Kenyan geography and product categories

- [x] Added centralized Kenyan county and starter town/service-centre reference data.
- [x] Added reusable county, town and neighbourhood selection components.
- [x] Added in-memory customer location selection, address fields, explicit GPS detection and manual fallback.
- [x] Added lazy Leaflet location-map architecture with explicit provider configuration and unavailable-provider fallback.
- [x] Added typed geocoding contracts with no undeclared provider endpoint.
- [x] Added 40 approved product category families and nested subcategory records.
- [x] Added dynamic product attribute definitions, measurement units, vehicle types and delivery methods.
- [x] Added discoverable customer `/customer/location` and `/customer/categories` routes.
- [x] Reused the centralized vehicle reference in rider applications.
- [x] Preserved public login and registration route accessibility; the homepage exposes sign-in and account/application actions.
- [ ] Live geocoding, reverse geocoding, map tile provider setup and backend service availability remain external dependencies.
- [ ] Full legal/regulatory restriction review remains outstanding.

## F06.1 — Global logo positioning

- [x] Added the centralized clickable `BrandLogo` component.
- [x] Reused original SokoLink logo assets in shared navbar and footer surfaces.
- [x] Kept navbar logos at the top-left and linked them to the public homepage.
- [x] Kept the portal switcher in the top-right shared navigation.
- [x] Applied the footer logo at the top-left with left alignment across mobile and desktop.
- [x] Added browser coverage for logo placement, homepage links, mobile menu separation and portal routes.
- [x] Documented permanent global logo rules for future development.

## F06.1 — Application-wide UI/UX redesign

- [x] Added visible absolute Home navigation in the authentication layout.
- [x] Redesigned the public homepage as a customer-facing entry point.
- [x] Added full, compact and minimal shared footer variants.
- [x] Added public About, How It Works, Mission, Help, FAQ, Contact, Delivery, Location and partner routes.
- [x] Added a local FAQ search and honest unavailable contact-service handling.
- [x] Added reusable legal draft routes with explicit non-binding status.
- [x] Added language preference persistence and English/Kiswahili controls.
- [x] Added Netlify SPA fallback configuration.
- [x] Preserved route guards and no-fake-operation requirements.
- [ ] Live authentication, contact submission, geocoding and delivery-provider integrations remain backend dependencies.

## F06.1 responsiveness refinement

- [x] Added 100vh/100dvh application shell support.
- [x] Standardized responsive horizontal container padding.
- [x] Improved authentication widths and mobile form flow.
- [x] Added map, dialog, grid and dashboard size constraints.
- [x] Added Playwright overflow coverage from 320px to 3840px widths.
- [ ] Firefox and WebKit verification requires installed browser binaries.

## F07 — Customer marketplace homepage

- [x] Established `/` and `/customer` as public marketplace discovery routes.
- [x] Added a responsive marketplace hero, category discovery grid, location context and honest marketplace unavailable states.
- [x] Integrated category search with the existing F06 category dataset and URL-safe category results.
- [x] Added reusable typed marketplace and product card contracts/components.
- [x] Added marketplace search and location controls to the shared navbar and mobile navigation.
- [x] Preserved the ordered Admin | Rider | Vendor | Customer portal switcher and shared footer.
- [x] Updated English/Kiswahili controls and preserved user language preferences.
- [x] Preserved fail-closed authentication and introduced no fabricated inventory or operational marketplace records.
- [x] Updated three F07 documentation references for homepage architecture, data contracts and components.
- [ ] Live marketplace inventory, approved campaigns, featured vendors, nearby discovery and product search require backend services.
- [ ] Final browser/device and F07 E2E verification remains dependent on Playwright browser availability and resolved concurrent F08 search-module issues.

## Pending modules

- [ ] Backend, database migrations, RLS, and Supabase project.
- [ ] Authentication provider integration and server-side authorization.
- [ ] Customer, vendor, rider, and administrative workflows using real backend services.
- [ ] Product, inventory, order, payment, finance, logistics, notification, and compliance features.
- [ ] Real integrations, deployment/CI, and broader E2E coverage for future business workflows.
- [ ] Android application.

## Failed tests

No failing checks remain. Earlier browser checks caught and fixed a small-screen grid overflow, E2E assertions affected by lazy route rendering and accessible names, and a port collision from a pre-existing development server.

## Outstanding issues

- The route guards are frontend presentation controls only; the current authorization service always reports unavailable and does not provide real authentication or backend access control.
- The conceptual data model and deployment/provider choices require refinement.

## Required external configuration

- No external configuration is required to run the initial frontend.
- Supabase URL and public anon key are optional for this foundation and must only be configured for a real project. Never place service-role keys or payment credentials in the frontend.
- Payment, mapping, hosting, and monitoring providers remain undecided.
- Alan Sans is sourced through the Fontsource npm package and licensed under OFL-1.1; no font-host configuration is needed.
- The Playwright browser suite used the installed Chrome executable because the managed Chromium download was unavailable.

## Decisions and changes

- Use npm workspaces with the frontend as the initial application.
- Use direct Bootstrap CSS/components without React Bootstrap.
- Keep Supabase client initialization conditional on a complete, valid public URL/key pair.
- Do not implement authentication, financial transactions, mock dashboards, or Android during F01-F03.
- F04 controls and schemas are UI-level foundations only; do not claim a form, upload, notification, payment, or other operation succeeded unless the real service confirms it.
- Keep synthetic browser fixture data isolated under tests and out of production routes and runtime state.
- Keep vendor, rider, administrative, and customer-private routes unavailable until verified authorization is integrated; enforce access independently on the backend and with RLS.
- Alan Sans, its license/attribution, and the centralized design tokens are permanent global requirements.
- F02 must not add demonstration pages or fabricated production records.
