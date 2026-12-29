# F09 Integration Handoff

## Public routes

- `/customer/products/:productId` renders `ProductDetailsPage`.
- `/customer/stores/:vendorId` renders `StorefrontPage`.
- Both routes are public and use stable identifiers as lookup keys.
- Optional SEO slugs must not replace the identifier lookup key.

## Feature modules

F09 implementation is isolated under:

- `frontend/src/features/products/`
- `frontend/src/features/storefronts/`
- `frontend/src/features/products/styles/products.css`
- `frontend/src/features/storefronts/styles/storefronts.css`

The page components use typed service contracts:

- `marketplaceProductService.getProduct(productId)`
- `marketplaceStorefrontService.getStorefront(vendorId)`

No mock products, vendors, prices, inventory, reviews or ratings are shipped.
When Supabase is not configured or an RPC is unavailable, the UI renders an
honest unavailable state rather than empty or success data.

## F07 integration

F07 marketplace cards should link to:

- `/customer/products/<stable-product-id>`
- `/customer/stores/<stable-vendor-id>`

Reuse `ProductSummary.productDestination` and
`VendorSummary.storeDestination`. Do not pass private vendor data or image URLs
from unpublished records.

## F08 integration

F08 search results and category pages should preserve the existing query string
and filtering context when navigating to F09. Product links must use the stable
`id` field, not a generated display name.

The F09 product page supports a `Back to results` control and a previous-results
link so F08 can restore its current route context.

## F10 integration

F10 cart and checkout work must revalidate prices and variants through trusted
backend services. F09 must not calculate transaction totals or claim a
successful cart or purchase action.

Before enabling the F09 add-to-cart or buy-now controls, F10 should provide:

- authenticated cart operations
- server-authorized stock checks
- server-authorized price checks
- variant/SKU validation
- quantity and measurement-unit validation
- unavailable and conflict states

## Backend contract requirements

The optional Supabase RPC contracts are:

- `get_public_product_details(p_product_id)`
- `get_public_vendor_storefront(p_vendor_id)`

Implementations must return only public, published records and must not expose
draft, suspended or private vendor data. Responses require runtime validation
before conversion to `ProductDetails` or `PublicStorefront`.

`Add to cart`, `Buy now` and wishlist controls remain disabled until F10 or an
authorized backend integration is available.

## Verification

Run:

```bash
npm run typecheck
npm run test
npm run build
npm run dev -- --host 127.0.0.1 --port 5175
npm run preview -- --host 127.0.0.1 --port 4176
```
