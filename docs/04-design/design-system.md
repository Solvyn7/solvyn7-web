# UI/UX and Design System

Confirmed direction: black and white light and dark themes with a theme switch, alternating dark and light sections in both themes, terracotta as the sole studio accent, and typography informed by the supplied wordmark and Anthropic reference. Exact typefaces and their roles are Pending.

## 1. Inputs
- Confirmed personality: premium, playful, calm, bold.
- Confirmed quality bar: modern, responsive, accessible, consistent.
- Confirmed assets: `sample/solvyn7-light.jpeg` and `sample/solvyn7-dark.jpeg`. Use the supplied artwork, including its stylized 7. See the [UI reference review](ui-review.md) for the complete sample inventory.
- Pending: source font or editable wordmark file, exact Anthropic font families and webfont rights.

Confirmed accent: terracotta (`#D97757`), the primary accent in [Anthropic brand guidelines](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md).

## 2. Design review answers

1. **Confirmed:** Formo is the product presentation reference. Anthropic Home informs the overall page rhythm, and Anthropic Research informs the Journal.
2. **Confirmed:** Use terracotta (`#D97757`) and alternate black and white sections in both themes. Use black text on terracotta controls and preserve readable foreground, borders, and focus states for each section.
3. **Confirmed:** Use the recommended subtle motion for hover, focus, and small card details. Respect reduced-motion preferences.
4. **Confirmed:** Use `sample/pro1.png`, `sample/pro2.png`, and `sample/pro3.png` for product imagery. See the [asset inventory](ui-review.md).
5. **Confirmed:** The studio mark sits alongside the product showcase on wide screens and above it on narrow screens. See the framing rules below.

### Wordmark and endorsement

- **Confirmed:** Use the supplied light and dark wordmark artwork with its raised 7 intact. Select the variant by the section surface. Preserve the aspect ratio and use SOLVYN7 for the accessible name when the logo stands alone.
- **Recommended:** Give each product logo the same containing area and at least 0.75 rem of clear space on each side. Use containment so the artwork keeps its proportions and original colors. Choose the product's supplied light or dark logo by surface. If only one approved version is available, use a neutral inset with sufficient contrast. Use the product name as text when logo artwork is unavailable.
- **Recommended:** In the studio showcase, place the SOLVYN7 mark in the shared rail on wide screens and above the group on narrow screens. Within each product entry or detail page, keep the product mark and name visually primary.
- **Recommended:** Render “A SOLVYN7 company” as small, readable text at 0.875 rem with 1.5 line height and the local muted text color. Put it under product identity on SOLVYN7 detail pages. On an independent product site, use the line in the footer if that product's launch approves it. Keep an accessible name on any studio link.

## 3. Design tokens

**Recommended implementation values.** The [approved visual direction](visual-direction.md) defines the public-site palette and section rhythm. Phase 1B.4 maps these values to CSS custom properties in `app/globals.css`.

### Color

| Role | Light section | Dark section |
|---|---|---|
| Background | `#FFFFFF` | `#000000` |
| Raised surface | `#F5F5F5` | `#171717` |
| Text and links | `#000000` | `#FFFFFF` |
| Muted text | `#595959` | `#B3B3B3` |
| Decorative border | `#D4D4D4` | `#404040` |
| Control border | `#737373` | `#8C8C8C` |
| Primary / on primary | `#000000` / `#FFFFFF` | `#FFFFFF` / `#000000` |
| Accent / on accent | `#D97757` / `#000000` | `#D97757` / `#000000` |
| Focus ring | `#000000` | `#FFFFFF` |
| Success, warning, and danger | Text color with a distinct icon and label for each state | Text color with a distinct icon and label for each state |

Light mode uses light then dark section palettes. Dark mode reverses that order. Components inherit the containing section's palette. Use a 2 px focus ring with a 2 px offset on the local surface. On raised light surfaces, pair accent fills with a control border if the fill defines the control boundary.

### Typography

Use the supplied wordmark as artwork. Use `Georgia, serif` for display and H1, `system-ui, sans-serif` for the remaining headings, body, and controls, and `ui-monospace, monospace` for code. These are interim stacks while the final typefaces are pending.

| Role | Size at narrow → wide widths | Line height | Weight |
|---|---|---|---|
| Display | 2.5 → 4.5 rem | 1.05 | 400 |
| H1 | 2 → 3.5 rem | 1.1 | 400 |
| H2 | 1.75 → 2.5 rem | 1.15 | 600 |
| H3 | 1.375 → 1.75 rem | 1.25 | 600 |
| H4 | 1.125 → 1.25 rem | 1.3 | 600 |
| Body | 1 → 1.125 rem | 1.6 | 400 |
| Small | 0.875 rem | 1.5 | 400 |
| Mono | 0.875 rem | 1.5 | 400 |

Interpolate fluid sizes between 360 and 1280 CSS px. Use rem-based bounds to support browser font scaling. Limit long-form text to 65 ch.

### Spacing, radius, elevation, and motion

| Token group | Values |
|---|---|
| Spacing | 0, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, and 8 rem. Use 1 → 3 rem for page gutters and 4 → 8 rem for vertical section padding. |
| Radius | 0 for section edges, 0.375 rem for controls, 0.75 rem for panels, and a pill radius for compact badges. |
| Elevation | Flat by default. Raised cards use the surface and border tokens. Overlays add `0 8px 24px rgb(0 0 0 / 20%)` with a control border for definition on dark surfaces. |
| Motion | 120 ms for state feedback and 180 ms for small transitions. Ease out with `cubic-bezier(0.2, 0.8, 0.2, 1)`. Remove optional transforms and transitions under reduced motion. |

Keep shared values in one token layer and use semantic roles in components.

## 4. Component inventory (Recommended)

Use the section palette and shared focus ring. Apply hover only to actionable elements. Static content has no interaction states. Error copy names the problem and recovery action. Retain labels and entered values through asynchronous states.

Base primitives live in `components/ui/`. Use `Button` for actions, `Input`, `Select`, and `Checkbox` for labeled native form controls, `Badge` and `Card` for presentational content, and `Accordion`, `Tabs`, `Modal`, and `Toast` for disclosure and feedback. Keep toast regions mounted so message updates are announced.

| Components | Default and hover | Focus and disabled | Error and loading |
|---|---|---|---|
| Buttons, links, theme switch | Clear text and primary or secondary treatment. Underline text links. Expose the selected theme. | Visible ring. Use disabled semantics for unavailable actions. Omit links without a destination. | Keep pending action labels visible and prevent duplicate submission. Announce failures near the trigger. |
| Inputs, selects, checkboxes, uploads | Visible label, optional hint, clear required state. Hover may reinforce the control border. | Focus the native control and keep the label readable. Disabled inputs expose their state and a reason where needed. | Associate inline errors with fields. Preserve values and announce upload progress or failure. |
| Form messages, toasts, status badges | Use text and distinct icons for state. Persistent form feedback stays by the relevant control. | Only actions such as dismiss or retry take focus. Disable an unavailable retry during work. | Use polite status for progress and completion, an alert where immediate attention is required, and persistent text for errors. |
| Product, service, and post cards | Clear heading, image if available, one named link. Hover reinforces the link. | Focus the link with a ring. Unpublished or unavailable content has no dead link. | Use a sized skeleton while loading and a text fallback for media failures. |
| Navigation, footer, tabs, accordion | Mark current page or selected tab and expose expanded state. Hover reinforces the target. | Keep logical tab order. Use arrow navigation in tabs and buttons for accordion triggers. | Keep navigation available while content changes. Show an inline retry in the affected panel. |
| Dialog | Labeled heading, body, and clear confirm and cancel actions. | Move focus into the dialog, keep it inside while open, and restore it on close. Make dismissal available when safe. | Keep a failed action in context. Disable repeat confirmation while saving and announce progress. |
| Table, pagination | Visible headers and row links, sort indicators, filters, result count, and current page. | Use named controls and visible focus. Disable unavailable previous or next actions. | Distinguish loading, empty, filtered-empty, and failed results. Preserve filters on retry. |
| Empty states, skeletons | Explain the state and offer a relevant action where available. Skeletons match the eventual layout. | Skeletons stay out of the tab order and accessibility tree. Focus only real actions. | Announce one loading status for the region. Replace a failed load with a message and permitted retry. |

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
