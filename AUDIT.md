# Accessibility, SEO, and loading review

## Implemented improvements

- Pre-rendered the home page and six case studies from their React components. All page text, project links, and the resume download are present in the initial HTML. Hydration enables filters and theme switching.
- Made the skip target focusable, clarified accessible link names while retaining visible labels, enlarged navigation targets, and removed decorative symbols from accessible names.
- Preserved visible focus indicators and expanded reduced-motion support across animated or transitioning elements.
- Added canonical URLs, unique page descriptions, Open Graph/Twitter cards with image alternatives, JSON-LD, favicon, robots.txt, and sitemap.xml to the production output.
- Replaced the CSS font import with parallel font stylesheet discovery and preconnections. Kept display=swap and the portrait's dimensions and high loading priority.
- Added locked dependencies, static validation, loading-size budgets, and browser accessibility checks before deployment.

## Validation

- Production build and static checks pass for all seven pages.
- Axe WCAG A/AA checks report no automated violations for seven desktop/dark and seven mobile/light page views.
- Keyboard skip navigation, project filtering, theme switching, absence of hydration/runtime errors, and page content without JavaScript pass automated browser tests.
- All JavaScript/CSS assets across the routes total approximately 85 KiB gzip, below the 110 KiB build budget. The portrait remains approximately 110 KiB, below its 160 KiB budget.
- Automated tools flag gradient-backed text for manual contrast review. The foreground/background palette and existing editorial presentation are retained; decorative low-opacity numbering is hidden from assistive technology.

Automated checks do not certify complete WCAG conformance, measure real-user Core Web Vitals, or guarantee search rankings. Gradient contrast, reading order, screen-reader behavior, and display scaling should remain part of periodic manual reviews. The browser report retains checks requiring manual inspection.

## Repeat the checks

```sh
pnpm install --frozen-lockfile
pnpm run build
pnpm exec playwright install chromium
pnpm run test:a11y
```
