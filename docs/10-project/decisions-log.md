# Decisions Log

Newest decisions are added at the bottom. Status: Confirmed (owner), Recommended (proposal accepted by owner's instruction "your recommendation"), Superseded.

| ID | Date | Decision | Status | Source |
|---|---|---|---|---|
| D-001 | 2026-11-19 | Brand name is SOLVYN7. SOLVYN& is retired | Confirmed | Owner |
| D-002 | 2026-11-19 | Product studio that owns products and also sells services | Confirmed | Owner |
| D-003 | 2026-11-19 | Endorsed brand model: "A SOLVYN7 company" | Confirmed | Owner |
| D-004 | 2026-11-19 | Products: Workup, LeanLoop, Keelix. None launched. Dummy data for now | Confirmed | Owner |
| D-005 | 2026-11-19 | Website goals: route traffic to products, generate service leads | Confirmed | Owner |
| D-006 | 2026-11-19 | All six audiences are in scope | Confirmed | Owner |
| D-007 | 2026-11-19 | Dashboard built in two phases | Confirmed | Owner |
| D-008 | 2026-11-19 | Pricing page exists with no links to it anywhere | Confirmed | Owner |
| D-009 | 2026-11-19 | Fixed-price services at average market rates, not high | Confirmed | Owner |
| D-010 | 2026-11-19 | Services follow xermio.com list without iOS | Confirmed | Owner |
| D-011 | 2026-11-19 | Mission: build our own products and help other teams ship theirs | Confirmed | Owner |
| D-012 | 2026-11-19 | Vision: a known studio with several profitable products | Confirmed | Owner |
| D-013 | 2026-11-19 | Values: all ten offered | Confirmed | Owner |
| D-014 | 2026-11-19 | Personality: premium, playful, calm, bold | Confirmed | Owner |
| D-015 | 2026-11-19 | Voice sliders as suggested, "we", US English | Confirmed | Owner |
| D-016 | 2026-11-19 | Four-package pricing structure, USD, 50/50 payment, numbers proposed by Claude | Recommended | Owner delegated |
| D-017 | 2026-11-19 | Product status label: "Coming soon" with early access call to action | Confirmed | Owner (answer "A + B") |
| D-018 | 2026-11-19 | Domain for SOLVYN7 stated available, registration doc included | Confirmed | Owner |
| D-019 | 2026-11-19 | Solo now, two people added later | Confirmed | Owner |
| D-020 | 2026-11-19 | No coding until docs approved | Confirmed | Owner |
| D-021 | 2026-11-19 | Stack: Next.js, TypeScript, Tailwind, MongoDB, Auth.js, Vercel | Recommended | Claude |
| D-022 | 2026-11-19 | Product name "Workup" matches the live product site | Confirmed | Owner, 2026-11-23 |
| D-023 | 2026-11-19 | Pricing page is noindex and excluded from sitemap | Recommended | Claude |

| D-024 | 2026-11-23 | Use the supplied studio wordmarks, black and white themes with a theme switch, one accent from the Anthropic reference, and typography based on the logo and Anthropic reference. Exact font families, roles and swatch pending. | Confirmed | Owner |
| D-025 | 2026-11-23 | Launch the public website and Phase 1 dashboard together. | Confirmed | Owner |
| D-026 | 2026-11-23 | Workup is nearly built and prelaunch, intended for useworkup.com. Keelix and LeanLoop are building and their domains are undecided. | Confirmed | Owner |
| D-027 | 2026-11-23 | Service package prices are provisional. | Confirmed | Owner |
| D-028 | 2026-11-23 | Proceed with the initial public app scaffold and tooling in tasks 1B.1 through 1B.9. | Confirmed | Owner |
| D-029 | 2026-11-23 | Use terracotta (#D97757) as the studio accent. Alternate dark and light sections in both public site themes. | Confirmed | Owner |
| D-030 | 2026-11-23 | Use Formo as the product presentation reference and use sample/pro1.png, sample/pro2.png, and sample/pro3.png. Include the studio mark in the same product display row. Use subtle motion. | Confirmed | Owner |
| D-031 | 2026-11-23 | Approve the public-site visual direction in docs/04-design/visual-direction.md. | Confirmed | Owner |
| D-032 | 2026-11-23 | Use the supplied light and dark SOLVYN7 artwork with its raised 7. The typography question remains open for site text. | Confirmed | Owner approval of the visual direction and supplied artwork |
| D-033 | 2026-11-23 | Proceed with Phase 1B-1 public website setup. | Confirmed | Owner |
| D-034 | 2026-11-23 | Host the website code in the private GitHub repository Solvyn7/solvyn7-web. Use no open-source license. | Confirmed | Owner |
| D-035 | 2026-11-23 | Host the site on Vercel project solvyn7-web in Adil's projects. Link Solvyn7/solvyn7-web with main for production and other branches for previews. | Confirmed | Owner and Vercel project verification |
| D-036 | 2026-11-23 | Use the approved public taglines: Keelix, “Find what your builder left open.” LeanLoop, “Know what every successful task cost.” Keep Careers accessible by direct URL and leave applications closed for now. | Confirmed | Owner |
| D-037 | 2026-11-23 | Use Resend for form alerts, acknowledgments, and newsletter confirmation. Use Vercel Web Analytics after opt-in. Hosted activation depends on environment configuration. | Confirmed | Owner delegated provider choices |
| D-038 | 2026-11-23 | Use pull requests and the existing CI on GitHub Free. Defer paid private-repository branch protection. Keep provisional prices on protected staging, unlinked and noindex, pending final pricing. | Confirmed | Owner delegated Phase 1B tradeoffs |
| D-039 | 2026-11-23 | Use protected staging with local integration verification for Phase 1B. Hosted MongoDB, Resend, and analytics activation remain follow-up configuration. | Confirmed | Owner |
| D-040 | 2026-11-23 | Approve the protected Phase 1B staging preview of commit 7c614c6. No changes requested. | Confirmed | Owner |
| D-041 | 2026-11-24 | Implement the private dashboard using invite-only Better Auth with mandatory Owner/Admin authenticator enrollment, MongoDB transactions for records and activity, private Vercel Blob, and Resend contact sync. Use a protected preview and local integration checks pending hosted credentials. | Confirmed | Owner approved the verification approach. Implementation choices follow the existing dashboard requirements. |
| D-042 | 2026-11-24 | Approve Phase 1C based on the protected Vercel preview and authenticated local verification. | Confirmed | Owner approved 1C.22. Hosted activation remains tracked in Q-027. |
| D-043 | 2026-11-24 | Approved legal text is unavailable. Keep the Privacy, Terms, and Cookie drafts marked and leave the legal launch gates open. | Confirmed | Owner clarified the approval status. |
| D-044 | 2026-11-24 | Launch with the three products marked Coming soon and omit early-access calls to action. | Confirmed | Supersedes the early-access CTA in D-017 and closes Q-008 for launch. |
| D-045 | 2026-11-24 | Approve the completed Phase 1 design package, including public wireframes, component states, dashboard screens, and accessibility review. | Confirmed | Owner approved 1A.11. |
| D-046 | 2026-11-24 | Refine the public site with a centered wordmark, compact navigation, a right-side menu, search, three appearance modes, the supplied small studio mark, and a more detailed portfolio and editorial page copy. | Confirmed | Owner requested the public-site revision using the supplied reference screenshots. |
| D-047 | 2026-11-24 | Use direct header links and centered search and menu dialogs. Show provisional pricing, Careers, and other draft destinations in the review menu in local development and Vercel Preview. | Confirmed | Owner requested temporary visibility for design and content review. |
| D-048 | 2026-11-24 | Keep the main destinations as direct header links and group the remaining destinations in Portfolio, Studio, Policies, and Preview dropdowns. | Confirmed | Owner requested that the full navigation also be available directly from the header. Preview links keep their existing environment scope. |

## Contradictions and resolutions
- First brief wrote "SOLVYN&" and "WorkUp". Later answers say "SOLVYN7" and "Workup". Resolved to SOLVYN7 and Workup (D-022).
- Plan says Workup is not launched, while the demo site is live with sign-up and prices. Resolved by the "Coming soon" label. Early access is out of launch scope (D-044).
- "Mobile" service versus "not iOS". Resolved as Android only.
