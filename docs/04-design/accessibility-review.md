# Design Accessibility Review

Reviewed November 23, 2026. Scope includes the [design tokens and component states](design-system.md), [public wireframes](public-wireframes.md), and [dashboard layout](dashboard-layout.md). Findings use the [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA design target. Browser and assistive-technology testing belongs to the implementation quality pass.

## Contrast

Ratios are rounded, using the WCAG relative-luminance formula and the specified opaque colors. Raised surfaces are tested where they give the lower contrast for the role.

| Pair | Ratio | Design finding |
|---|---:|---|
| Light muted text on raised light surface | 6.42:1 | Clears 4.5:1 for normal text. |
| Dark muted text on raised dark surface | 8.55:1 | Clears 4.5:1 for normal text. |
| Light control border on raised light surface | 4.35:1 | Clears 3:1 for control boundaries. |
| Dark control border on raised dark surface | 5.33:1 | Clears 3:1 for control boundaries. |
| Black text on terracotta | 6.73:1 | Clears 4.5:1 for normal button text. |
| Terracotta on white | 3.12:1 | Reserve this pairing for non-text accents. Use black text for labels. |
| Black focus on raised light surface | 19.26:1 | Use the section ring with a surface offset. |
| White focus on raised dark surface | 17.93:1 | Use the section ring with a surface offset. |

**Resolved in the design:** Use a control border where a decorative border or accent fill alone gives insufficient definition. Use visible text and icons for errors, statuses, and other meaning. Put product names, statuses, and actions in HTML beside screenshots.

## Keyboard, focus, and reflow

- Keep DOM and visual sequence aligned through palette changes and narrow layouts. Put the skip link first and move focus to main content when activated.
- Give the theme control a visible name and selected state. Preserve focus as palettes change. Keep focused controls visible below sticky UI and outside clipped card or table overflow.
- Give forms persistent labels, a linked error summary for multi-field errors, and inline errors that remain visible on retry. Announce asynchronous results once.
- On dashboard tables, preserve semantic headers and a clear row link. Provide button controls for reordering. Verify dialogs restore focus after Escape, cancel, and completed actions.
- Target 44 × 44 CSS px for primary touch controls. Verify the WCAG minimum target size and spacing for compact controls. Test reflow at 320 CSS px and 200% text resize, including at section boundaries and within the admin shell.

## Motion and media

- Use only brief feedback transitions. In reduced-motion mode, remove optional transforms, smooth scrolling, and skeleton shimmer. Keep state changes visible through labels and styling.
- Keep screenshots static. Give informative screenshots concise alt text and adjacent summaries. Give decorative duplicates empty alt text. Select the wordmark variant for the local section surface.

**Pending implementation verification:** Test keyboard-only flows, screen reader announcements, reflow, theme changes, reduced-motion preferences, focus clipping, and exact rendered contrast after components exist.
