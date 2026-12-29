# Navigation architecture

Internal routes are centralized in `src/routes/router.tsx` and `src/routes/routePaths.ts`. Public pages use absolute React Router links. Authentication pages remain outside protected route guards and expose Home through both logo and text actions.

Public routes include `/about`, `/how-it-works`, `/mission`, `/help`, `/faq`, `/contact`, `/delivery-information`, `/locations`, `/partners/*`, and `/legal/*`.
