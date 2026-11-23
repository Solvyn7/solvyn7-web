# Testing and Quality Standards

Status: Recommended.

## 1. Test layers
- Unit: validation schemas, utilities, permission checks. Vitest.
- Integration: route handlers and database access with a test database.
- End-to-end: key flows with Playwright (Start a Project, Contact, newsletter, admin login, publish a post).
- Accessibility: automated checks in CI plus manual keyboard and screen reader passes.
- Visual review at five breakpoints.

## 2. Quality gates (every pull request)
Lint, type check, unit and integration tests, build. E2E on main and release branches.

## 3. Budgets (targets, verify with measurement)
- Core Web Vitals in the "good" range on mobile for key pages.
- Accessibility: no critical axe findings, WCAG 2.2 AA target.
- No console errors on key pages.
- Lighthouse scores tracked, not worshipped.

## 4. Content checks before launch
- No retired name forms (SOLVYN&, Solvyn).
- No placeholder rows open in the [register](../10-project/placeholder-register.md).
- All claims verified. All legal pages reviewed.
- Pricing page unlinked and `noindex`.
- Product statuses accurate.

## 5. Security checks
Dependency audit, header check, form abuse test, permission matrix test, upload test.

## 6. Definition of done
Works on mobile and desktop, accessible, tested, documented, logged where required, reviewed.

## 7. Phase 1B verification

- Local production build checked with temporary MongoDB, seeded products, and a test origin. Playwright covered public routes, keyboard navigation, form submission, newsletter confirmation, opt-in controls, metadata, and reflow at 360, 768, 1024, 1280, and 1536 CSS px.
- Automated WCAG-tagged scans found no critical or serious violations on the homepage and Contact page. Keyboard checks covered the skip link and mobile-menu focus restoration.
- Mobile Chrome lab sample used Pixel 7 emulation, 100 ms latency, and roughly 1.6 Mbps download. LCP was 0.74 s on Home, 1.55 s on Products, and 0.56 s on Start a Project. Observed CLS was 0 on those runs. These are local lab measurements.
- Newsletter confirmation and unsubscribe were verified with MongoDB and mocked Resend delivery. Hosted credentials and data collection remain follow-up configuration (D-039).
