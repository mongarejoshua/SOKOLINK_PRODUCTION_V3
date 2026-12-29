# Search API Contracts

F08 defines typed search requests, responses, filters, suggestions,
pagination, capabilities, and errors in
`frontend/src/features/search/types/search.ts`.

`marketplaceSearchService.search()` and `getSuggestions()` form the provider
boundary. The current implementation uses genuine F06 category data for
suggestions and explicitly reports live inventory as unavailable.

The future Supabase integration must implement full-text search, indexes,
server-side filtering and sorting, server-side pagination, public inventory
visibility, and row-level security. Product cards must be sourced only from
published inventory records.
