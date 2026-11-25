# SOLVYN7 Implementation Plan

Last updated: 2026-11-25
Audience: AI agents (primary), the owner (progress tracking).
Source of truth for scope: `docs/`. This file is the source of truth for order and progress.

## 0. Agent instructions (read first)

1. Read `CLAUDE.md`, then this file, then `docs/00-index.md`.
2. Pick the **first unchecked task** in priority order (P0, then P1, then P2, then P3) whose dependencies are all checked and which is not marked `BLOCKED`.
3. Read every doc listed in the task's `Docs:` field before acting.
4. Do the work. Meet the task's `Done when:` line.
5. Tick the box `[x]`. Add a one-line note with the date if useful.
6. If the work created a decision, add a row to `docs/10-project/decisions-log.md`. If it opened or closed a question, update `docs/10-project/open-questions.md`. If it added dummy content, update `docs/10-project/placeholder-register.md`.
7. Run `bash scripts/plan-progress.sh` and paste the result into section 2.
8. Report to the owner: what changed, what is next, what is blocked.

Rules:
- Tasks tagged `OWNER` need the owner. Ask. Do not guess or fake the result.
- Tasks tagged `BLOCKED(Q-xxx)` wait for that open question. Ask the owner, then continue with unblocked tasks.
- Do not write website code (any task from 1B onward) until task 0.14 is checked.
- Do not invent visuals, company facts, metrics, prices, legal claims or integrations. See `CLAUDE.md` section 4.
- Never link the Pricing page from anywhere. Never add iOS. Write the name as SOLVYN7.
- If a task is unclear, ask one focused question. Do not skip ahead to avoid it.
- Do not tick a box for partial work. Split the task instead.

Priority meaning: **P0** blocks everything after it. **P1** required for launch. **P2** wanted at launch, can slip. **P3** after launch.

Tag legend: `OWNER` needs the owner. `AGENT` the agent does it. `BOTH` shared. `BLOCKED(Q-xxx)` waits on an open question.

## 1. Quick status

Current checklist totals, counted on 2026-11-25. The supplied counter is available at `solvyn7-later/scripts/plan-progress.sh`. Phase 1B and 1C approvals refer to staging. Production acceptance is tracked in 1D.

| Phase | Done | Total |
|---|---|---|
| 0. Foundation and owner decisions | 6 | 20 |
| 1A. Design | 12 | 12 |
| 1B. Public website | 42 | 42 |
| 1C. Dashboard Phase 1 | 22 | 22 |
| 1D. Launch readiness | 1 | 15 |
| 2. Advanced operations | 0 | 21 |
| 3. Content and growth | 0 | 11 |
| Future | 0 | 7 |
| Document maintenance | 1 | 5 |
| **Overall** | **84** | **155 (54%)** |

---

## Owner next steps

1. Confirm the legal entity and jurisdiction (Q-001), then send the three legal drafts for qualified review (1D.1).
2. Confirm domain ownership and the canonical production domain (Q-002, Q-026). This enables DNS, sender verification and Search Console setup.
3. Approve the four package prices (Q-005) and decide whether Pricing belongs in the public header (1D.10). The site and launch checklist currently differ.
4. Confirm which placeholder entries may ship (1D.4) and review the shared content rules before accepting the final copy. The content sync is still open.
5. Configure the production services and dashboard owner access (Q-026, Q-027). Verify inquiry delivery, newsletter confirmation, backups, monitoring and final QA before the go/no-go decision.

## Phase 0. Foundation and owner decisions (P0)

### 0A. Completed
- [x] 0.1 Discovery batch 1 (company foundation). AGENT. 2026-11-19
- [x] 0.2 Discovery batch 2 (brand and offer). AGENT. 2026-11-19
- [x] 0.3 Starter kit generated (README, CLAUDE, docs). AGENT. 2026-11-19
- [x] 0.4 Implementation plan created. AGENT. 2026-11-20

### 0B. Owner inputs (P0)
- [x] 0.5 OWNER Supply design references and studio wordmarks. Five screenshots and two wordmark variants are in `sample/`. Q-003 closed. 2026-11-23.
- [ ] 0.6 OWNER Confirm legal entity status and jurisdiction. Q-001. Docs: `docs/06-business/legal-requirements.md`. Done when: answer logged.
- [ ] 0.7 OWNER Confirm which domains are owned (solvyn7, workup, leanloop, keelix). Q-002. Docs: `docs/01-brand/domain-and-handles.md`.
- [ ] 0.8 OWNER Provide founder name, title, bio, photo. Q-004.
- [ ] 0.9 OWNER Approve or edit package prices. Q-005. Docs: `docs/06-business/services-and-pricing.md`.
- [ ] 0.10 OWNER Answer Q-006 to Q-014 (desktop framework, Workup spelling, early access offer, product descriptions, logos and fonts, pricing indexing, Careers link, project cap, currency).
- [ ] 0.11 OWNER Answer Q-015 to Q-022 (dashboard scope, stack, booking, email, analytics, socials, budget, competitors).
- [ ] 0.12 OWNER Approve the stack in `docs/08-technical/architecture.md`. Q-016. Done when: decisions log row D-021 changes to Confirmed.
- [ ] 0.13 OWNER Approve `docs/09-delivery/roadmap.md` and this plan.
- [x] 0.14 OWNER Give explicit "start coding" approval. Done when: logged in decisions log. **Unlocks all 1B tasks.** Coding authorization recorded in `docs/10-project/decisions-log.md` (D-028, D-033). Owner confirmed the website, UI and styling complete on 2026-11-25.

### 0C. Company setup (P0, owner actions)
- [ ] 0.15 OWNER Verify domain availability at a registrar. Docs: `domain-and-handles.md`.
- [ ] 0.16 OWNER Register the SOLVYN7 domain with 2FA, privacy and auto-renew.
- [ ] 0.17 OWNER Reserve handles: LinkedIn, X, YouTube, GitHub org, Discord, Instagram.
- [ ] 0.18 OWNER Trademark search for SOLVYN7 and product names. Docs: `naming-and-usage.md`.
- [ ] 0.19 OWNER Create business mailboxes (hello, support, careers, legal, press). BLOCKED(Q-018 for provider).
- [ ] 0.20 OWNER Create accounts: GitHub org, Vercel, MongoDB Atlas, email provider, analytics, Search Console.

---

## Phase 1A. Design (P1) [Completed]

Dependency: 0.5 done.

- [x] 1A.1 AGENT Review the `sample/` folder. Seven assets catalogued in [UI reference review](docs/04-design/ui-review.md). 2026-11-23.
- [x] 1A.2 AGENT Record the owner's answers in [design-system.md](docs/04-design/design-system.md), section 2. 2026-11-23.
- [x] 1A.3 AGENT Propose a [visual direction](docs/04-design/visual-direction.md) from the references. 2026-11-23.
- [x] 1A.3a OWNER Approve the proposed visual direction in writing. Q-024 closed in D-031. 2026-11-23.
- [x] 1A.4 AGENT Define color, type, spacing, radius, elevation, and motion tokens in [design-system.md](docs/04-design/design-system.md#3-design-tokens). 2026-11-23.
- [x] 1A.5 OWNER Supply and approve the SOLVYN7 wordmark and raised "7" treatment. D-032.
- [x] 1A.6 AGENT Define product logo framing and the endorsement in [design-system.md](docs/04-design/design-system.md#wordmark-and-endorsement).
- [x] 1A.7 AGENT Document all 17 public page templates in [public-wireframes.md](docs/04-design/public-wireframes.md). Docs: `sitemap-and-pages.md`.
- [x] 1A.8 AGENT Define component states in [design-system.md](docs/04-design/design-system.md#4-component-inventory-recommended).
- [x] 1A.9 AGENT Design Phase 1 admin screens and tables in [dashboard-layout.md](docs/04-design/dashboard-layout.md).
- [x] 1A.10 AGENT Review contrast, keyboard focus, reflow, and motion in [accessibility-review.md](docs/04-design/accessibility-review.md).
- [x] 1A.11 OWNER Sign off on the completed Phase 1 design package. Q-025 closed by owner approval on 2026-11-24 (D-045). Owner reconfirmed completion on 2026-11-25.

---

## Phase 1B. Public website (P1)

**Completed on November 23, 2026.** Owner approved the protected staging preview (D-040). Hosted service activation follows D-039.

Dependency: 0.14, 0.12 and 1A.11 done unless the task says otherwise.

### 1B-1. Setup

2026-11-23: The owner authorized setup (D-028, D-033) and selected the private `Solvyn7/solvyn7-web` repository with no open-source license (D-034). The MongoDB connection passed against a temporary local MongoDB 8.0 instance. Hosted environments need their own URI. Production and Git-driven preview deployments are Ready in Vercel (D-035). Paid private GitHub branch enforcement is deferred (D-038). Phase 1B uses protected staging and locally verified service flows (D-039).
- [x] 1B.1 AGENT Private GitHub repository, `.gitignore`, and proprietary licensing. Pull-request conventions documented. Paid branch enforcement deferred (D-038).
- [x] 1B.2 AGENT Scaffold Next.js App Router with TypeScript strict. Docs: `docs/08-technical/architecture.md`.
- [x] 1B.3 AGENT Configure ESLint, Prettier, commit lint (Conventional Commits).
- [x] 1B.4 AGENT Configure Tailwind with the 1A.4 design tokens. Verified section palette reversal in Chrome.
- [x] 1B.5 AGENT Configure GitHub Actions for lint, type checking, tests, and build. Hosted execution verified.
- [x] 1B.6 AGENT Add `.env.example` and environment handling. No secrets committed.
- [x] 1B.7 AGENT Connect to MongoDB and define Phase 1 Mongoose models. Verified against a local MongoDB instance. Docs: `data-models.md`.
- [x] 1B.8 AGENT Set up Vitest and Playwright.
- [x] 1B.9 AGENT Set up preview deploys on Vercel. Verified Ready from the `setup/vercel-preview` Git branch.

### 1B-2. Shared UI (Completed)
- [x] 1B.10 AGENT Build base components in `components/ui/` (button, input, select, checkbox, badge, card, modal, toast, accordion, tabs).
- [x] 1B.11 AGENT Build the public header, footer, skip link, mobile menu, and theme switch. Pricing stays unlinked. Careers placement is pending Q-012.
- [x] 1B.12 AGENT Build SEO utilities: metadata helper, Open Graph and Twitter card, JSON-LD, sitemap, and robots. Canonical production origin is configured through `SITE_URL`.
- [x] 1B.13 AGENT Public form Zod schemas, MongoDB rate limits, honeypot, and consent records.
- [x] 1B.14 AGENT Resend submission notifications and acknowledgments. Hosted activation deferred (D-039).
- [x] 1B.15 AGENT Vercel Web Analytics wrapper with explicit opt-in and optional supported-plan CTA tracking.

### 1B-3. Public pages (Completed)
- [x] 1B.16 AGENT Home with studio introduction, product showcase, services, process, values, and project actions.
- [x] 1B.17 AGENT Products directory with approved screenshots and published data.
- [x] 1B.18 AGENT Product detail template and seeded Workup copy. Early-access destinations appear when supplied (Q-008).
- [x] 1B.19 AGENT Keelix and LeanLoop product pages using the approved taglines (D-036).
- [x] 1B.20 AGENT Services page with Android work, fixed-scope positioning, and project intake.
- [x] 1B.21 AGENT Start a Project form with server-side validation and inquiry persistence.
- [x] 1B.22 AGENT Contact form with topics, server-side validation, and inquiry persistence.
- [x] 1B.23 AGENT About page with confirmed studio copy. Founder information is a flagged staging placeholder (Q-004).
- [x] 1B.24 AGENT Process page outlining the five project stages.
- [x] 1B.25 AGENT Case study template and three flagged, staging-only drafts.
- [x] 1B.26 AGENT Journal and article template with a flagged, staging-only sample article.
- [x] 1B.27 AGENT Direct-URL Careers page and general-interest form. Intake is disabled by default (D-036).
- [x] 1B.28 AGENT Unlinked and noindex provisional Prices page on protected staging only (D-038). Final pricing stays open in Q-005.
- [x] 1B.29 AGENT Privacy, Terms, and Cookies drafts marked for legal review.
- [x] 1B.30 AGENT Custom 404 with Home, Products, and Contact links.
- [x] 1B.31 AGENT Coming Soon holding page with deployment-mode switch and conditional email capture.
- [x] 1B.32 AGENT Press page and downloadable approved wordmark assets.
- [x] 1B.33 AGENT Newsletter double opt-in and unsubscribe. Verified locally against MongoDB with mocked Resend delivery (D-039).
- [x] 1B.34 AGENT Optional-analytics consent banner with rejection and withdrawal controls.

### 1B-4. Quality and staging review (Completed)
- [x] 1B.35 AGENT Form validation and MongoDB integration tests, with existing role-validation coverage. Dashboard permission tests are tracked in 1C.3.
- [x] 1B.36 AGENT End-to-end project and contact submissions, newsletter confirmation, 404, and Coming Soon redirect.
- [x] 1B.37 AGENT Automated accessibility and manual keyboard checks on representative public flows.
- [x] 1B.38 AGENT Mobile Chrome lab performance pass on Home, Products, and Start a Project.
- [x] 1B.39 AGENT Responsive browser checks at 360, 768, 1024, 1280, and 1536 CSS px.
- [x] 1B.40 AGENT SEO check for titles, canonicals, structured data, sitemap exclusions, robots, and social image.
- [x] 1B.41 AGENT Content audit and staging-only placeholder tracking.
- [x] 1B.42 OWNER Approve protected staging. No changes requested. D-040.

---

## Phase 1C. Dashboard Phase 1 (P1) [Completed]

Dependency: 1B.7 done. Docs: `docs/07-dashboard/requirements.md`, `functional-specs.md`, `admin-permissions.md`.

- [x] 1C.1 AGENT Invite-only Better Auth sign-in, revocable database sessions, and expiring invitations. No public registration.
- [x] 1C.2 AGENT Authenticator enrollment required for Owner and Admin, with one-use backup codes.
- [x] 1C.3 AGENT Server-side role and record checks for dashboard pages, mutations, exports, and downloads.
- [x] 1C.4 AGENT Responsive admin shell, permission-aware navigation, and loading, empty, and error states.
- [x] 1C.5 AGENT Transactional activity log and restricted viewer.
- [x] 1C.6 AGENT Inquiry search, filters, detail, status, notes, assignment, reply links, archive, and CSV.
- [x] 1C.7 AGENT Owner email notifications through the Resend adapter, verified with mocked delivery.
- [x] 1C.8 AGENT Product editing, public status vocabulary, ordering, draft previews, and publication controls.
- [x] 1C.9 AGENT Case-study block editor with per-block placeholder flags.
- [x] 1C.10 AGENT Server-enforced acknowledgment before publishing flagged records. Unapproved copy is withheld publicly.
- [x] 1C.11 AGENT Journal Markdown editor, slugs, SEO, cover media, scheduling, authenticated previews, and ten versions.
- [x] 1C.12 AGENT Careers role and application tools with restricted attachments. Public intake stays disabled by default.
- [x] 1C.13 AGENT Newsletter subscriber list, CSV, Resend contact sync, and signed opt-out webhook. Hosted activation deferred.
- [x] 1C.14 AGENT Media library, required alt text, private Vercel Blob, and authorized downloads. Hosted storage activation deferred.
- [x] 1C.15 AGENT Settings for site mode, public contact and social links, SEO defaults, analytics reference, and legal dates.
- [x] 1C.16 AGENT Permission-aware link to Vercel Web Analytics.
- [x] 1C.17 AGENT Streamed, formula-safe CSV export of core records.
- [x] 1C.18 AGENT Owner invitation bootstrap, product seed, and flagged dashboard demo drafts.
- [x] 1C.19 AGENT Public product, journal, case-study, Careers, site settings, and sitemap integration with revalidation.
- [x] 1C.20 AGENT Local unit, MongoDB integration, and authenticated browser tests.
- [x] 1C.21 AGENT Verified private response headers, login lockout, upload validation, and dependency audit.
- [x] 1C.22 OWNER Review protected staging and authenticated local evidence. Done when: approval or requested changes recorded. Approved November 24, 2026 (D-042).

---

## Phase 1D. Launch readiness (P1)

See [manual setup](MANUAL_SETUP.md) and [deployment](DEPLOYMENT.md) for launch prerequisites, service configuration, release, and recovery.

- [ ] 1D.1 OWNER Legal pages reviewed by a qualified lawyer. Docs: `legal-requirements.md`. Approved legal copy unavailable (D-043).
- [ ] 1D.2 AGENT Replace legal drafts with approved text. Remove draft markers after legal sign-off.
- [ ] 1D.3 OWNER Final price numbers approved and loaded.
- [ ] 1D.4 BOTH Resolve every Open row in `placeholder-register.md` or record an owner override.
- [x] 1D.5 AGENT Verify all three products are Coming soon with no early-access calls to action (D-044). Verified on the local production build on 2026-11-24. All three seed records still have that status in `content/products.json`. Only Workup is currently public (`lib/public-content.ts`).
- [ ] 1D.6 AGENT Production environment: database, keys, domain, DNS, SPF, DKIM, DMARC. Docs: `deployment-maintenance.md` and `DEPLOYMENT.md`. Pending domain purchase and production credentials.
- [ ] 1D.7 AGENT Search Console verified, sitemap submitted, analytics live. Pending the production domain and Vercel analytics activation.
- [ ] 1D.8 AGENT Uptime and error monitoring live. BLOCKED(provider choice).
- [ ] 1D.9 AGENT Backups configured and a restore tested. Pending production MongoDB and Blob storage.
- [ ] 1D.10 AGENT Pricing page check: unlinked, noindex, not in sitemap. Reopened 2026-11-25. The header offers Pricing (`components/site/site-header.tsx`), while `app/(site)/pricing/page.tsx` disables indexing and `app/sitemap.ts` omits the route. Confirm the intended link policy before release.
- [ ] 1D.11 AGENT Final QA run: tests, accessibility, performance, content audit. [Local preflight passed](docs/09-delivery/testing-quality.md#8-phase-1d-local-preflight). Recheck with approved content and configured hosted services before release.
- [ ] 1D.12 OWNER Go or no-go decision. Logged.
- [ ] 1D.13 AGENT Production release and smoke test.
- [ ] 1D.14 OWNER Publish launch post in Journal and share on social.
- [ ] 1D.15 AGENT Update docs to reflect what shipped. README setup and handoff guides are ready. Production release record is pending 1D.13.

---

## Phase 2. Advanced operations (P2)

Dependency: Phase 1D done. Docs: `docs/07-dashboard/requirements.md` section 2, `integrations.md`.
Before each integration task: verify the provider's current requirements and cost, record them in `integrations.md`, then ask the owner.

- [ ] 2.1 AGENT Search Console API in dashboard (SEO views).
- [ ] 2.2 AGENT Analytics and engagement views (funnels, events).
- [ ] 2.3 AGENT Booking integration and calendar sync, bookings collection.
- [ ] 2.4 AGENT Service pipeline: lead, call, quote, won, lost, project.
- [ ] 2.5 AGENT Quote and proposal generator from package templates.
- [ ] 2.6 AGENT Project tracker: milestones, payments due.
- [ ] 2.7 AGENT Customers and invoice records (no card or bank data).
- [ ] 2.8 AGENT Email campaigns and automated workflows.
- [ ] 2.9 AGENT Marketing goals and campaign tracking module.
- [ ] 2.10 AGENT Social: GitHub and YouTube stats first (simpler APIs), then LinkedIn and X after access is verified.
- [ ] 2.11 AGENT Social content planner.
- [ ] 2.12 AGENT Product performance views per product (API or manual entry).
- [ ] 2.13 AGENT Reports: weekly and monthly summaries.
- [ ] 2.14 AGENT Notifications center.
- [ ] 2.15 AGENT Automation triggers and actions.
- [ ] 2.16 AGENT Custom roles and granular permissions.
- [ ] 2.17 AGENT Testimonials manager with permission status.
- [ ] 2.18 AGENT Roadmap and changelog manager feeding Journal.
- [ ] 2.19 AGENT Legal and consent center: policy versions, consent log.
- [ ] 2.20 AGENT Uptime and error view in dashboard.
- [ ] 2.21 AGENT Tests and security review for each Phase 2 module.

---

## Phase 3. Content and growth (P2 and P3, continuous)

- [ ] 3.1 OWNER Launch announcement and first two Journal posts. Two posts exist in `content/journal.ts`. Public launch announcement and distribution still need owner confirmation. Docs: `content-strategy.md`.
- [ ] 3.2 BOTH Keyword research with a real tool. Update `seo-guidelines.md`.
- [ ] 3.3 BOTH Set KPI targets after 60 days of data. Docs: `analytics-and-kpis.md`.
- [ ] 3.4 OWNER Replace dummy case studies with real ones after each product launches.
- [ ] 3.5 OWNER First client case study with written permission.
- [ ] 3.6 BOTH Product launch playbook per product. Docs: `marketing-strategy.md`.
- [ ] 3.7 OWNER Newsletter monthly cadence.
- [ ] 3.8 OWNER Decide on the first hire and update Careers.
- [ ] 3.9 BOTH Monthly review: dependencies, SEO, performance, backups. Docs: `deployment-maintenance.md`.
- [ ] 3.10 BOTH Quarterly review: security, permissions, restore test, legal pages, docs.
- [ ] 3.11 OWNER Review pricing and packages quarterly.

## Future (P3, not scheduled)
- [ ] F.1 Client portal.
- [ ] F.2 Localization and extra currencies.
- [ ] F.3 Public changelog and status page.
- [ ] F.4 Search on the site and 404 search box.
- [ ] F.5 RSS feed and podcast or video content.
- [ ] F.6 New products added through the procedure in `brand-architecture.md`.
- [ ] F.7 Open-source components and GitHub presence.

---

## Document maintenance tasks (any time, P1)
- [x] D.1 AGENT After the UI review, update `design-system.md` and `README.md`. Verified 2026-11-25 in `docs/04-design/design-system.md` §2 and the Phase 1 status in `README.md`.
- [ ] D.2 AGENT Keep `decisions-log.md` current. Check at every phase end.
- [ ] D.3 AGENT Keep `open-questions.md` current. Close answered rows.
- [ ] D.4 AGENT Cross-check all docs for contradictions at each phase end. Search for retired names.
- [ ] D.5 AGENT Update `docs/00-index.md` when files are added.
