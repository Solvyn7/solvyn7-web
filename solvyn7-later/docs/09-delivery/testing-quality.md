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
