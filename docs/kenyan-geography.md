# Kenyan geography reference

The geography module uses stable identifiers and normalized parent-child relationships. Administrative county codes are strings and preserve leading zeros.

- Country: Kenya (`ke`, `KE`)
- Counties: all 47 official county codes and names
- Towns/service centres: the approved starter list
- Neighbourhoods: only explicitly listed Nairobi service areas; additional areas require verified corrections

The data is reference information, not a claim of exhaustive official gazetteer coverage or active delivery coverage. Town and service-centre classification is intentionally separate. Cross-boundary locations require review.

Correction procedure:

1. Verify the location against an authoritative Kenyan source.
2. Add or update a stable entity identifier, not an array index.
3. Preserve the county or town parent relationship.
4. Update normalized tests and document limitations.

GPS coordinates are session-only browser data. Precise coordinates and address text must not be persisted in browser storage or sent to analytics.
