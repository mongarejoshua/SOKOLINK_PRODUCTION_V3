# Marketplace Data Contracts

F07 adds typed marketplace boundaries for future backend integration.

Contract types cover:

- `MarketplaceQuery`
- `MarketplaceResult<T>`
- `ProductSummary`
- `VendorSummary`
- `PromotionalCampaign`

The service contract exposes campaigns, featured vendors, nearby vendors and product sections. It intentionally returns service-unavailable states until a real backend is connected.

The service boundary must validate external records and must not convert unavailable or invalid responses into successful empty results.
