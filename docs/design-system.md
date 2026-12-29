# SokoLink design system

F02 defines the shared visual foundation for the existing SokoLink web routes. It does not add portal workflows, production dashboards, or operational records, and it is not a claim that the marketplace is production-ready.

## Brand identity and logo

- **Name:** SokoLink
- **Tagline:** Shop. Sell. Deliver.
- **Description:** Connecting customers, vendors and riders across Kenya.
- **Theme color:** `#16A34A`

Brand text and metadata are centralized in `frontend/src/config/branding.ts`. Use the reusable `Logo` component for application interfaces; its variants provide accessible text alternatives and ensure all production SVG assets are included in the build.

Optimized SVGs in `frontend/src/assets/branding/` are original geometric artwork: a shopping bag containing a connected route, with an amber destination point. `logo.svg` is the primary horizontal lockup, `logo-light.svg` is the green-wordmark variant for light surfaces, `logo-dark.svg` is the white-wordmark variant for dark surfaces, and `logo-symbol.svg` is the compact mark. `frontend/public/favicon.svg` supplies the favicon. The `Logo` component selects these assets and provides the accessible name; page and navigation text use the loaded Alan Sans webfont.

Do not stretch, recolor, or place a wordmark variant on a surface with insufficient contrast. Keep clear space around the compact mark and horizontal lockups. Tagline text is rendered from configuration rather than duplicated in the SVG files.

## Global font and license

Alan Sans is a mandatory global font. The project uses the official Fontsource distribution, `@fontsource-variable/alan-sans` **6.0.0**, sourced from [Fontsource](https://fontsource.org/fonts/alan-sans) and attributed to [The Alan Sans Project Authors](https://github.com/alan-eu/Alan-Sans).

- License: [SIL Open Font License 1.1](https://openfontlicense.org), included at `frontend/src/assets/fonts/ALAN-SANS-OFL.txt`.
- Family registered by the package: `Alan Sans Variable`.
- Supported styles: normal only.
- Supported variable weights: 300–900.
- Shipped subsets: Latin, Latin Extended, Arabic, and Extra. The browser requests a subset only when its characters are used.
- `font-display: swap` is provided by the Fontsource stylesheet imported from `frontend/src/styles/fonts.css`.

The WOFF2 files are bundled into the Vite output; the browser does not contact a third-party font host. The package CSS defines Unicode ranges and the single variable weight axis, avoiding separate requests for each weight. No italic font file is provided; do not claim a separately licensed italic face exists. SVG wordmarks use an Alan Sans family name with a system fallback in external SVG renderers; the page and navigation text use the loaded Alan Sans webfont.

## Color palette and contrast

| Token               | Value     | Use                                          |
| ------------------- | --------- | -------------------------------------------- |
| Primary brand       | `#16A34A` | Brand mark and non-text brand surfaces       |
| Primary action/text | `#15803D` | Accessible links, button labels, focus rings |
| Primary active      | `#166534` | Active/pressed interaction state             |
| Secondary           | `#0F172A` | Strong brand surfaces and headings           |
| Accent              | `#F59E0B` | Accent details; pair with dark text          |
| Background          | `#F8FAFC` | Page background                              |
| Surface / white     | `#FFFFFF` | Cards and controls                           |
| Text                | `#1E293B` | Primary body text                            |
| Muted text          | `#64748B` | Supporting text                              |
| Border              | `#E2E8F0` | Subtle dividers and card boundaries          |
| Control border      | `#64748B` | Form and control outlines                    |
| Error               | `#DC2626` | Error indication                             |

WCAG relative-luminance contrast was calculated for the implemented color pairs:

| Foreground | Background |   Ratio | Intended use                    |
| ---------- | ---------- | ------: | ------------------------------- |
| `#1E293B`  | `#F8FAFC`  | 13.98:1 | Body text                       |
| `#64748B`  | `#F8FAFC`  |  4.55:1 | Muted text                      |
| `#15803D`  | `#FFFFFF`  |  5.02:1 | Primary action text/background  |
| `#1E293B`  | `#F59E0B`  |  6.81:1 | Text on accent/warning surfaces |
| `#FFFFFF`  | `#DC2626`  |  4.83:1 | Text on error surfaces          |
| `#FFFFFF`  | `#16A34A`  |  3.30:1 | Non-text mark contrast only     |
| `#166534`  | `#DCFCE7`  |  6.49:1 | Success status                  |
| `#1E40AF`  | `#DBEAFE`  |  7.15:1 | Informational status            |
| `#991B1B`  | `#FEE2E2`  |  6.80:1 | Rejected/failed status          |
| `#78350F`  | `#FEF3C7`  |  8.15:1 | Low-stock status                |

The required primary green does **not** meet 4.5:1 for normal white text. It is therefore not used as a normal-text button background; accessible primary actions use the darker `#15803D` variant. White details against the brand-green logo block exceed the 3:1 non-text contrast threshold. Amber is not used for text on white; it is paired with dark text. A browser E2E test checks the action, logo, and existing portal-link contrast values.

Semantic success, warning, danger, info, disabled, hover, active, and focus colors are centralized in `tokens.css`. Status treatments pair accessible text with color; color alone must never convey a status.

## Typography scale

The scale uses rem values so browser zoom and text scaling remain available.

| Element         |                  Size | Weight |
| --------------- | --------------------: | -----: |
| Display heading | 2.5rem / 40px maximum |    700 |
| H1              |           2rem / 32px |    700 |
| H2              |        1.75rem / 28px |    700 |
| H3              |         1.5rem / 24px |    700 |
| H4              |        1.25rem / 20px |    700 |
| H5              |       1.125rem / 18px |    700 |
| H6              |           1rem / 16px |    700 |
| Body            |           1rem / 16px |    400 |
| Small           |       0.875rem / 14px |    400 |
| Caption         |        0.75rem / 12px |    400 |

The display heading scales down to 2.25rem on narrow screens. Alan Sans variable weights from 300 through 900 are available; use medium (500), semibold (600), and bold (700) for hierarchy. Financial values should use the `.tabular-nums` utility.

## Design tokens and spacing

All tokens are in `frontend/src/styles/tokens.css`: brand and semantic colors, font stack, typography scale, line heights, letter spacing, spacing, borders, radii, shadows, transitions, navigation/sidebar/content dimensions, and z-index layers.

Spacing uses a 4px base: `--sl-space-1` through `--sl-space-16` represent 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, and 64px. Borders, control borders, focus rings, and radii use separate tokens so accessible control outlines can be stronger than decorative card borders.

## Bootstrap and CSS architecture

Bootstrap 5 remains the framework; Bootstrap Icons remain a separate icon font. Styles are imported in this order by `frontend/src/main.tsx`:

1. `fonts.css` loads the local Fontsource variable font.
2. Bootstrap CSS and Bootstrap Icons CSS.
3. `tokens.css` sets SokoLink and Bootstrap custom properties.
4. `bootstrap-overrides.css` adjusts framework component variables and states.
5. `typography.css`, `components.css`, and `utilities.css` add shared rules.
6. `global.css` applies document/root layout.

Do not apply a universal font-family rule that overrides `.bi` or the icon font. Font inheritance is explicit for text controls and components. Do not introduce a competing CSS framework or Sass pipeline without a technical need.

Bootstrap buttons, forms, cards, badges, alerts, tables, dropdowns, navigation, pagination, modals, tooltips, progress indicators, list groups, offcanvas, accordions, and loading spinners inherit these tokens. Button sizes provide 36px small, 44px default, and 48px large minimum heights; important mobile targets are at least 44px. Icon-only controls must have an accessible name in their markup. Disabled, focus, invalid, valid, and read-only styles are available without adding placeholder business forms.

Card, empty-state, and status classes are visual foundations only. Status classes cover pending, submitted, under review, additional information required, approved, rejected, active, inactive, suspended, revoked, cancelled, completed, paid, unpaid, failed, processing, delivered, refunded, out of stock, and low stock. Statuses must have a readable text label and may use an appropriately hidden decorative icon. Do not add fictitious status records or state transitions.

## Icon conventions

Use Bootstrap Icons already installed in the project. Keep icons aligned to the text baseline and use the same icon size within a control group. Mark decorative icons `aria-hidden="true"`; interactive icon controls need an accessible name. Do not add another icon library or override `.bi` font rules.

## Responsive behavior

The layout is mobile-first and uses Bootstrap breakpoints: 576px, 768px, 992px, 1200px, and 1400px, with 0px as the extra-small baseline. The responsive navigation remains collapsible below `lg`. Wide tables may scroll inside `.table-responsive`; the page itself must not overflow horizontally. Preserve browser zoom, text scaling, and `prefers-reduced-motion`.

Playwright verifies the current landing page and four route shells at 360px, 390px, 576px, 768px, 1024px, 1280px, 1440px, and 1920px. These checks cover implemented screens, not future dashboard modules.

## Accessibility

Use semantic headings and controls, visible labels, non-color error/status text, and keyboard-visible focus. Normal text uses pairs designed for at least 4.5:1; large text and meaningful non-text graphics require at least 3:1. Important touch targets should be at least 44px. The existing skip link and navigation keyboard focus are tested in a real browser.

F02 browser tests exercise these current screens and measured palette pairs; they are not a certification of complete WCAG 2.2 AA conformance. Run a broader assistive-technology and content audit as more interfaces are implemented.

## Performance, security, and production restrictions

The application bundles the font locally as WOFF2, uses one variable weight axis, and retains the existing Bootstrap Icons font. SVG branding contains no external references. No analytics, tracking, or runtime third-party font requests are introduced.

F02 adds no authentication, backend, database, payment, delivery tracking, business controls, or fabricated customer, vendor, rider, product, order, or financial data. Do not expose sensitive administrative content. Styling a route does not authorize access. Future PWA and Android clients should consume the same documented brand tokens and font license rather than copying divergent design values.

## F04 reusable component architecture

F04 extends the existing architecture rather than adding another UI framework:

- `frontend/src/components/ui/` contains the shared button.
- `frontend/src/components/forms/` contains labeled fields, password and searchable-select controls, debounced search, and file selection.
- `frontend/src/components/data-display/` contains generic tables, pagination, cards, status badges, avatars, headings, tabs, accordions, and dropdown menus.
- `frontend/src/components/dialogs/` contains accessible modal and confirmation dialogs.
- `frontend/src/components/feedback/` contains inline alerts, toast helpers, loading/skeleton, empty, and error states.
- `frontend/src/validation/` contains shared Zod schemas and `useValidatedForm`; `frontend/src/utils/` contains phone, currency, date/time, and file-validation helpers.

Example: use Zod validation with React Hook Form and associate errors with the actual field. Keep native browser validation from blocking RHF's error presentation with `noValidate`; the `required` prop remains available for accessible labeling and semantics.

```tsx
const schema = z.object({ email: emailSchema });
const form = useValidatedForm(schema, { defaultValues: { email: "" } });

<form noValidate onSubmit={form.handleSubmit(saveEmail)}>
  <TextField
    label="Email"
    type="email"
    required
    registration={form.register("email")}
    error={form.formState.errors.email?.message}
  />
  <Button type="submit" isLoading={form.formState.isSubmitting}>
    Save
  </Button>
</form>;
```

Button loading/disabled states block interaction. Call notification helpers only after the operation itself succeeds or fails; the helpers do not perform requests. Search accepts callbacks and suggestions from callers and contains no marketplace records. `DataTable<T>` accepts typed columns/rows, optional row selection and actions, and client- or server-owned sorting/pagination. Retry controls require a real callback.

`FileUploadField` reports selected `File` objects to its caller, checks the configured accept/size limits for user feedback, and creates/revokes local image-preview object URLs. It does not upload files or show upload success. A caller may provide externally measured progress from a real upload. Enforce file type, size, content, authorization, and storage policies again in a trusted backend; browser MIME data and validation are untrusted.

### Form validation and formatting conventions

- Shared schemas cover nonblank names (without restricting legitimate punctuation), email, password composition, password confirmation, Kenyan mobile format, positive amounts, nonnegative quantities, dates, URLs, text lengths, and selected files.
- `useValidatedForm` keeps React Hook Form input types and Zod-transformed output types distinct. For browser numeric controls, register with `valueAsNumber` when the schema expects a number; client checks do not replace backend business rules or uniqueness/ownership checks.
- `normalizeKenyanPhone` accepts Kenyan mobile numbers beginning with 07/01, `+2547`/`+2541`, or `2547`/`2541`; it returns E.164 (`+254…`) or `null`. Spaces and single hyphen separators are accepted. This validates syntax only; it does not verify identity, network ownership, or a reachable number. Add country-specific schemas rather than broadening the Kenyan rule when other countries are supported.
- `formatCurrency` defaults to `KES` and `en-KE`, accepts an Intl currency/locale override, and returns `null` for invalid amounts/currency options. It formats display values only. Keep monetary values in suitable numeric/minor-unit domain representations and perform authoritative arithmetic, rounding, balances, and totals on the backend; JavaScript `number` is not a financial ledger type.
- Date/time formatters default to `en-KE` and `Africa/Nairobi`, return `null` for invalid input, and do not rewrite the source instant. Store/communicate authoritative timestamps in UTC and select the display timezone at the presentation boundary.
- Use `aria-invalid`, `aria-describedby`, explicit labels, text error messages, and keyboard focus rather than color alone. Dialogs trap focus, close on Escape unless an operation is pending, and restore focus. Buttons, tables, tabs, dropdowns, and search expose semantic keyboard/accessibility states.
- Native text/date/textarea controls use their read-only attributes where available. Selects, checkboxes, switches, radios, and file inputs have no native read-only mode; their read-only presentation is non-interactive and marked as read-only, while backend rules remain authoritative.
- The full WCAG 2.2 AA and assistive-technology audit remains outstanding; component tests and focused browser checks are not certification.

The browser fixture under `frontend/tests/e2e/fixtures/` is test-only, contains isolated synthetic values, and is not imported by the application or included as a public production page. No component catalog/demo route is registered. F04 uses `@hookform/resolvers` with Zod 4; the React Hook Form, Zod, i18next, and Vitest versions are lockfile-pinned by the npm workspace. The latest full dependency audit reported no known vulnerabilities.
