# Product Search

F08 provides the customer search route at `/customer/search` and a reusable
search feature under `frontend/src/features/search/`.

The implementation supports normalized queries, debounced category
suggestions, keyboard selection, URL-backed search state, category and
geographical filters, and explicit unavailable states. Live product search
is not simulated. The active service returns `service-unavailable` until a
trusted inventory provider is connected.

The public feature exports `MarketplaceSearchBar`, `SearchFilters`,
`SearchResultsPage`, `marketplaceSearchService`, and typed search contracts
from `frontend/src/features/search/index.ts`.
