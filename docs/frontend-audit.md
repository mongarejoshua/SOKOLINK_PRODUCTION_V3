# F06.1 frontend audit

Baseline verification began with 60 Vitest tests and 14 Playwright tests. Initial commands passed before F06.1 modifications.

Inventory includes public routes, portal routes, authentication routes, location and category surfaces, shared header/footer components, forms and route guards.

The authentication Home issue was caused by the authentication layout providing only logo and portal switching surfaces, without an explicit absolute-path Home action. The centralized logo now provides public-home navigation and the auth header includes a visible Home link.
