# Frontend reusable components

F04 establishes reusable presentation and interaction components in `frontend/src/components/`. Components use Bootstrap 5, Bootstrap Icons, the existing SokoLink design tokens, and Alan Sans typography. They do not contain production marketplace data or initiate real business operations.

## Component areas

- `ui/`: standardized button variants, sizes, icon buttons, loading states, disabled states, and native button attributes.
- `forms/`: accessible text, telephone, currency, password, select, searchable select, textarea, checkbox, radio, switch, search, and file fields.
- `data-display/`: cards, avatars, section headings, badges, alerts, tabs, accordions, dropdowns, tooltips, generic tables, pagination, and loading or empty states.
- `dialogs/`: modal and confirmation dialogs with focus trapping, Escape handling, focus restoration, pending states, and destructive confirmation variants.
- `feedback/`: loading, skeleton, empty, error, inline alert, and centralized toast feedback components.

Exports are available from `frontend/src/components/index.ts`.

## Form and callback patterns

Form fields accept a React Hook Form `UseFormRegisterReturn`, labels, hints, required state, error text, disabled/read-only state, and native HTML attributes. Error and hint text is associated through `aria-describedby`; invalid fields use `aria-invalid`. Password fields support show/hide controls and do not persist passwords.

Search inputs accept a callback, debounce duration, loading state, and suggestions. The callback and service integration remain caller-controlled.

File fields accept permitted types, maximum size, multiple-file selection, preview behavior, removal callbacks, and keyboard-accessible file selection. Local preview URLs are released on removal and unmount. Selection is not an upload and does not claim storage success.

## Data tables

`DataTable<T>` supports typed columns, custom cells and row actions, row keys, client or server sorting, row selection, loading/error/empty states, retry callbacks, externally controlled pagination, and responsive horizontal scrolling.

For real database-backed queries, callers must supply server pagination/sorting and map service errors and loading states explicitly. The component never fabricates table rows or assumes a server operation succeeded.

## Dialog and feedback behavior

Dialogs capture the active element, move focus into the dialog, trap Tab focus, close with Escape when permitted, and restore prior focus on dismissal. Destructive confirmations use an alert-dialog role and explicit confirm/cancel actions.

Toast notifications are added through the centralized notification module. Success notifications must only be called after the caller confirms real success.

## Responsive and accessibility checks

Components retain semantic controls and keyboard operation. The browser fixture is isolated under `frontend/tests/e2e/fixtures/components.tsx` and is not part of production routes. Playwright checks the fixture at mobile width and exercises password visibility, search selection, dropdown keyboard behavior, dialogs, focus restoration, and loading controls.

Full WCAG 2.2 AA certification and assistive-technology testing remain outstanding.

## F09.2 Bootstrap standard

The reusable components follow `docs/bootstrap-standards.md`: Bootstrap 5.3.9
is the primary styling foundation, Bootstrap Icons 1.13.2 supplies interface
icons, and custom CSS is reserved for the SokoLink theme and specialized
application behavior.
