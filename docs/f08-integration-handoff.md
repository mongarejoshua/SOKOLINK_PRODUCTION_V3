# F08 Integration Handoff

## Public integration

Import F08 components from `@/features/search`.

- `MarketplaceSearchBar`: controlled via `initialQuery` and `onSubmit`.
- `SearchFilters`: controlled with `value` and `onChange`.
- `SearchResultsPage`: route component for `/customer/search`.

Search state uses `q`, `category`, `subcategory`, `county`, `town`,
`minPrice`, `maxPrice`, `brand`, `vendor`, `rating`, `availability`,
`delivery`, `sort`, and `page`. Exact private GPS coordinates and addresses
must not be serialized.

## Shared changes

F08 added the `/customer/search` route in `frontend/src/routes/router.tsx`,
updated the customer search navigation description, and changed the current
home search submission to open the F08 route. F07 must merge these changes
without duplicating the route or search feature.

No F07 component is required for F08 to render. F07 should replace the route
component or compose its marketplace product card only after a live provider
implements typed product results.

## Post-merge tests

Run typecheck, lint, unit tests, build, and E2E tests. Verify direct URL
access, browser back/forward behavior, mobile drawers, keyboard suggestions,
and that unavailable inventory is never represented as an empty result set.
