# Responsive layout guidelines

## F09.2 Bootstrap grid

F09.2 uses Bootstrap 5.3.9 responsive containers, rows, columns and row-cols
classes for marketplace and footer layouts. Custom media queries are retained
only for application-specific branding, navigation, maps and component behavior.

The application shell uses `100vh` with `100dvh` support. Headers, main content and footers share responsive container padding and keep short pages at the bottom of the viewport.

Container padding scales from 12px on small phones to 48px or more on large desktops. Forms remain capped at practical widths, and location/category/grids use responsive grid and flex layouts.

Verification dimensions cover 320px through 3840px widths, portrait and landscape, short laptop screens and tall mobile screens. Automated layout tests check horizontal overflow and authentication header positioning.
