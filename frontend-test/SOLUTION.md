## Getting started
- Requires Node 16 (`nvm use`). Webpack 4 fails on Node 17+.
- npm install / npm start / npm test / npm run lint / npm run build
- .npmrc sets legacy-peer-deps=true. stylelint-config-airbnb declares an outdated peer dependency (Stylelint 8), which npm 7+ treats as an error.
- package-lock.json was upgraded to the npm 8 format.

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
-  Column dividers are on .vehicle-list__item, not the card. The list owns the layout, and the li elements are siblings, so :nth-child works. They're reset per breakpoint (every 2nd on tablet, every 4th on desktop).
- Mobile image: the card stretches its grid items, so the image fills the full row height as in the design. aspect-ratio: 1 / 1 keeps it at least square, and object-fit: cover crops it when a long description makes the row taller.
- Heading alignment: align-content: start on the card stops spare row height from being shared out across the image and content rows.
- Interactions: a staggered fade-in using the --index custom property, and the hover state from the tablet design: a 40% black overlay on the image, measured from the design's pixels. Hover is treated as a device capability, not a breakpoint: the overlay applies at every width on (hover: hover) devices and never on touch devices, so a tap can't leave a card stuck darkened. Only the tablet design shows a hover state, so I kept it the same at every width; limiting it to tablet and up would be a one-line media query change. The fade-in and the overlay's transition are switched off for prefers-reduced-motion.
- Breakpoints: src/constants/breakpoints.js holds the value used in <picture>, kept in sync with _variables.scss. The comment in both files explains why.
- Empty state: a message is shown when no vehicles are available.

## Tooling / config
- .stylelintrc: order/properties-order and order/properties-alphabetical-order contradicted each other for width/height. I merged them into one rule (width, height first, then alphabetical with bottomAlphabetical).
- I renamed the deprecated declaration-property-value-blacklist to -disallowed-list in the project config, keeping airbnb's border: none restriction.

## Testing
- Enabled the existing API and VehicleList tests, fixed a missing `return`
  that let one test pass incorrectly, and reset mocks between tests.
- Added tests for `request()`, `formatVehicleName` and card rendering.
- Added VehicleCard tests (heading, image sources and alt text) and an empty-state test for VehicleList.

## Trade-offs and next steps
- Node 16 instead of upgrading Webpack, to keep the change scope small.
- With more time: upgrade to Webpack 5 / Vite, add a details modal,
  and add end-to-end tests.
- The breakpoint is defined in two places, JS and SCSS. With CSS Modules or a build step it could live in one place.
- Images have no width/height attributes. CSS aspect-ratio prevents layout shift, but adding them would help browsers on first paint.