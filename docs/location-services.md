# Location services

GPS access is explicit and uses the browser Geolocation API only after user action. Unsupported browsers, insecure contexts, denial, timeout and unavailable services return a manual fallback.

Leaflet and OpenStreetMap-compatible tiles are used only on the customer location route. Configure `VITE_MAP_TILE_URL` and `VITE_MAP_ATTRIBUTION` for a provider whose usage terms apply. With no tile provider configured, the UI reports the unavailable state and retains manual address entry.

Geocoding is represented through typed service contracts. No forward or reverse geocoding provider is configured. Exact coordinates must not be reverse-interpreted as a verified street address without a real provider result.
