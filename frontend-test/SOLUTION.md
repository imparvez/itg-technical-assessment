## Getting started
- Requires Node 16 (`nvm use`). Webpack 4 fails on Node 17+.
- npm install / npm start / npm test / npm run lint / npm run build

## Approach and decisions
- **API:** detail requests run in parallel with `Promise.allSettled`,
  so one failed request doesn't break the list. Vehicles with a failed
  request or no valid price are excluded.
- **Images:** `<picture>` serves 1:1 on mobile and 16:9 from 768px.
  CSS `aspect-ratio` + `object-fit: cover` keep the ratio and avoid layout shift.
- **Layout:** mobile-first SCSS with CSS Grid. Breakpoints 768px (tablet)
  and 1024px (desktop), stored as variables. BEM naming.
- **Accessibility:** `<main>`, hidden `<h1>`, `<article>` per card,
  live regions for loading/error, meaningful alt text.
- **Vehicle name:** derived from `id` (e.g. `fpace` → `F-PACE`), as the API has no name field.

## Testing
- Enabled the existing API and VehicleList tests, fixed a missing `return`
  that let one test pass incorrectly, and reset mocks between tests.
- Added tests for `request()`, `formatVehicleName` and card rendering.

## Trade-offs and next steps
- Node 16 instead of upgrading Webpack, to keep the change scope small.
- With more time: upgrade to Webpack 5 / Vite, add a details modal,
  and add end-to-end tests.