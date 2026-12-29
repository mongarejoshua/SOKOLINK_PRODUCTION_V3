# SokoLink

SokoLink is an asset-light Kenyan multi-vendor marketplace and delivery platform concept. It is intended to connect customers, vendors, riders, and administrators through a shared digital platform.

## Business objectives

- Give customers a convenient way to discover and order from multiple vendors.
- Help vendors manage product listings, inventory, and order fulfilment.
- Connect delivery work with riders and provide clear delivery coordination.
- Give administrators tools to operate the platform with appropriate access controls.
- Support local commerce with Kenyan shillings, English, and Kiswahili.

## Technology stack

- React, TypeScript, and Vite
- Bootstrap 5 and Bootstrap Icons
- React Router, TanStack Query, Zustand, React Hook Form, and `@hookform/resolvers`
- Zod, Recharts, i18next, and React Hot Toast
- Supabase JavaScript client, Leaflet, and React Leaflet
- Vitest, React Testing Library, and Playwright
- ESLint and Prettier

The initial interface is deliberately a foundation, not a functioning marketplace. Supabase, payments, maps, authentication, and portal workflows are not connected. F02 adds shared SokoLink branding; F03 adds nested portal routing and fail-closed frontend route guards; F04 adds reusable controls and validation/formatting utilities. The guards do not provide authentication or backend security, and reusable controls do not simulate business operations. See [design system documentation](docs/design-system.md) and [development progress](docs/development-progress.md).

## Installation

Requirements: Node.js 20.19+ and npm 10+. From the project root:

```sh
npm install
```

Optionally copy `frontend/.env.example` to `frontend/.env.local` to set local configuration. Supabase credentials may be left blank; the development interface does not require them.

## Development commands

Run these commands from the project root:

```sh
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run format
npm run format:check
```

The Vite development server is available at `http://localhost:5173`.
Playwright E2E tests use Playwright's Chromium; install it with
`npx playwright install chromium`. If using an already-installed Chrome, set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable before running E2E tests.

## Folder structure

```text
frontend/                 React application, static assets, and tests
  public/                 Public icons and images
  src/                    Application source, organized by UI and domain
  tests/                  Unit, integration, and end-to-end test locations
backend/                  Reserved for the future Supabase project
docs/                     Architecture, data, roadmap, and operational notes
.github/workflows/        Reserved for CI workflows
```

The source folders for features and portals are intentionally created for future work. No placeholder source modules are added before they have a purpose.

## Current development status

F01-F05 provide the frontend workspace, shared application providers, configuration and safe environment validation, locally bundled Alan Sans, SokoLink branding, centralized nested routing, responsive portal layout foundations, fail-closed frontend route guards, reusable UI/form/data-display components, shared validation/formatting utilities, and public authentication interfaces. No backend, real operational authentication, transactions, operational dashboards, or fabricated business records have been implemented. Authentication reports provider-unavailable without real provider configuration. See [development progress](docs/development-progress.md), [frontend components](docs/frontend-components.md), [form validation](docs/form-validation.md), [authentication](docs/authentication.md), and [authentication integration](docs/authentication-integration.md) for implementation and verification details.
