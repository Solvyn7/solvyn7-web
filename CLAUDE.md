# CLAUDE.md

Instructions for Claude and any AI agent working in this repository.

## 1. Project context

SOLVYN7 is a product studio. It builds and owns its products (Workup, LeanLoop, Keelix) and sells fixed-price services. The owner is a solo founder who plans to add two people later. The owner authorized the initial scaffold and tooling tasks 1B.1 through 1B.9.

Read in this order: `docs/00-index.md`, `docs/10-project/decisions-log.md`, then the doc for your task.

## 2. Brand rules

- Write the name as **SOLVYN7**. Never "SOLVYN&", "Solvyn" or "Solvyn7". The ampersand version is retired.
- Voice: "we", US English, plain language, short copy by default. Personality: premium, playful, calm, bold. Playfulness lives in microcopy. Layout stays calm.
- Products use the endorsed model: the product leads, with "A SOLVYN7 company" in small type.
- Product names: Workup, LeanLoop, Keelix. Do not alter capitalization.

## 3. Status vocabulary

Tag claims in docs with one of: **Confirmed** (owner said so), **Recommended** (Claude's proposal, awaiting approval), **Pending** (needs an answer), **Future** (not in scope now).

## 4. Never assume

- Never invent company facts, customers, metrics, testimonials, awards, certifications, legal entities, addresses or team members.
- Use the confirmed black and white themes, supplied wordmarks, and Anthropic typography and accent references in the design system. Verify exact font names and accent before treating them as final.
- Never assume an integration is free or available. Check the provider's current requirements and cost, and list them in `docs/08-technical/integrations.md`.
- Never present legal text as final. Flag jurisdiction needs and require review by a qualified lawyer.
- Never add iOS as a service. It is excluded.
- Never link the Pricing page from navigation, footer, sitemap or other pages.
- Never show dummy data without the placeholder flag.
- Never start website code before the owner approves the roadmap.

## 4b. Technical conventions (Recommended, pending approval)

- TypeScript strict mode. Next.js App Router. Tailwind CSS. MongoDB with Mongoose. Zod for validation. The private dashboard uses Better Auth with invite-only sign-in.
- One repository, one app. Public site at `/`, admin at `/admin`.
- Server-side validation on every write. No secrets in client code. Environment variables only.
- Components: small, typed, documented with props. No inline magic numbers. Design tokens only, once defined.

## 5. Architecture guidelines

Follow `docs/08-technical/architecture.md`. Public pages are statically generated or cached where possible. Admin routes are server-rendered and protected. Product data lives in the database, so the owner edits products without a deploy.

## 6. Coding standards

- ESLint and Prettier are required. Commits pass lint, type check and tests.
- Conventional Commits (`feat:`, `fix:`, `docs:`).
- Accessibility: WCAG 2.2 AA target. Semantic HTML first.
- Performance: see budgets in `docs/09-delivery/testing-quality.md`.

## 7. UI and UX requirements

Modern, responsive, accessible, consistent. Details wait for the UI folder. See `docs/04-design/design-system.md`.

## 8. Documentation rules

- Specific over generic. Cross-reference other docs by path.
- Update `docs/10-project/decisions-log.md` with each decision.
- Update `docs/10-project/open-questions.md` when a question opens or closes.
- Keep dummy content listed in `docs/10-project/placeholder-register.md`.

## 9. Workflow

1. Read the relevant docs. 2. Check for contradictions. 3. Ask the owner when a decision is Pending. 4. Make the change. 5. Update docs and logs. 6. Report what changed and what remains open.
