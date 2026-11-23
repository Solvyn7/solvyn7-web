# UI/UX and Design System

Confirmed direction: black and white light and dark themes with a theme switch, one accent drawn from the supplied Anthropic website reference, and typography matching the supplied wordmark and Anthropic reference where applicable. Exact accent, typefaces and their roles are Pending.

## 1. Inputs
- Confirmed personality: premium, playful, calm, bold.
- Confirmed quality bar: modern, responsive, accessible, consistent.
- Confirmed assets: `sample/solvyn7-light.jpeg` and `sample/solvyn7-dark.jpeg`. Use the supplied artwork, including its stylized 7. References are in `sample/`.
- Pending: source font or editable wordmark file, exact Anthropic font families and webfont rights, and exact accent swatch.

Recommended accent for approval: terracotta (`#D97757`), the primary accent in [Anthropic brand guidelines](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md). Check contrast by role in both themes.

## 2. Questions for the UI review (Pending)
1. Which references show the overall mood? Which show specific components?
2. Confirm the accent swatch and its contrast in both themes.
3. Motion level: subtle or expressive?
4. Imagery: product screenshots, illustration, 3D, photography?
5. Does the studio mark appear with the products in the same row, and how are product logos framed?

## 3. Design token structure (Recommended, values pending)
Color roles: background, surface, text, muted text, border, primary, accent, success, warning, danger, focus ring.
Type scale: display, h1 to h4, body, small, mono.
Spacing scale, radius scale, elevation scale, motion durations and easing.
All values live in one tokens file. No raw values in components.

## 4. Component inventory (Recommended)
Buttons, links, inputs, selects, checkboxes, form messages, cards (product, service, post), badges (status), navigation, footer, modal, toast, tabs, accordion, table (admin), pagination, empty states, skeleton loaders.

## 5. Accessibility (Recommended target: WCAG 2.2 AA)
- Text contrast 4.5:1, large text 3:1, UI components 3:1.
- Full keyboard navigation, visible focus, skip link.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Labels on all inputs, error messages tied to fields, no color-only meaning.
- Touch targets at least 24 by 24 CSS pixels, aim for 44.

## 6. Responsive rules
Mobile first. Test at 360, 768, 1024, 1280 and 1536 pixel widths. No horizontal scroll. Fluid type and spacing.

## 7. Consistency rules
One component per job. New components need a documented reason. Product logos are never recolored.

## 8. Playful details (Recommended)
Microcopy, 404, loading messages, hover states, small motion on cards. Keep legal, pricing and error text plain.
