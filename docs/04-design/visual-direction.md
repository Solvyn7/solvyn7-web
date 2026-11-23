# Public-Site Visual Direction

**Confirmed by the owner on November 23, 2026 (D-031).** Based on the [confirmed design answers](design-system.md#2-design-review-answers) and [sample review](ui-review.md).

## Page rhythm and themes

Use a text-led hero and generous spacing. In light mode, start with a white hero, then a black product showcase, then white Services. In dark mode, invert that sequence so the hero and Services are black and the showcase is white. Alternate surface colors at major section boundaries. Set the text, wordmark variant, and control styles from the section surface so each section stays readable in either mode.

Keep terracotta `#D97757` for selected actions or small highlights. On pure black its calculated contrast is 6.73:1. On pure white it is 3.12:1. Use black text on solid terracotta buttons and dark text for small links on white. Verify focus and contrast against the actual surfaces when defining tokens.

## Product showcase

Use Formo's large image-led project presentation as the reference. Put the SOLVYN7 mark in the left rail of the showcase alongside the product stack on wide screens. Stack the mark above the products when the rail would crowd the images.

Give Workup, LeanLoop, and Keelix each a wide image, a visible product name and status, and a text link to its own detail page. Use `pro1.png` for Workup, `pro2.png` for LeanLoop, and `pro3.png` for Keelix. Choose a legible crop for each tile, especially the two tall captures. Keep key facts and actions in page text. Retain each product's colors inside its screenshot and keep the surrounding studio UI monochrome with terracotta.

## Typography, content, and motion

Use the supplied wordmark as artwork. Pair an editorial display face for major headlines with a readable sans serif for navigation, body copy, and controls. Font selection remains open until the wordmark source and webfont options are verified.

Use the Anthropic Research reference for an image-led Journal with a simple featured article and a list of recent posts. Keep motion to short state transitions and small hover treatments. Preserve visible keyboard focus and respect reduced-motion preferences.
