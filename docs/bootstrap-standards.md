# Bootstrap Standards

SokoLink uses Bootstrap 5.3.9 and Bootstrap Icons 1.13.2 as the frontend
design system. Bootstrap CSS is imported once in `frontend/src/main.tsx`;
the Bootstrap bundle is imported once through Vite for compatible JavaScript
components. `@popperjs/core` 2.11.8 is pinned for positioning support.

## Layout

- Use containers and container-fluid for page width.
- Use row, col and row-cols classes for responsive layouts.
- Use Bootstrap gutters and spacing utilities before custom spacing.
- Preserve Bootstrap breakpoints: 576, 768, 992, 1200 and 1400 pixels.
- Avoid page-level overflow and fixed desktop-only widths.

## Components

Use official Bootstrap markup for navigation, forms, cards, buttons, alerts,
badges, breadcrumbs, tables, modals, offcanvas, pagination and feedback.
Use Bootstrap's responsive offcanvas markup and data API for backdrop,
keyboard, focus and dismissal behavior. Do not duplicate the plugin state in
React or implement a custom offcanvas.

## Theme

Alan Sans is configured centrally through Bootstrap CSS variables and SokoLink
theme tokens. SokoLink green, navy and neutral surfaces remain centralized in
`frontend/src/styles/tokens.css`.

## Custom CSS

Custom CSS is limited to branding, unique marketplace interactions, the logo,
map integration, third-party component styling and accessibility corrections.
Bootstrap utility classes must be preferred for spacing, sizing, alignment,
display and responsive behavior.
