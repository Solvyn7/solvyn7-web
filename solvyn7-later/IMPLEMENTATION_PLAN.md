# SOLVYN7 Implementation Plan

Last updated: 2026-11-20
Audience: AI agents (primary), the owner (progress tracking).
Source of truth for scope: `docs/`. This file is the source of truth for order and progress.

## 0. Agent instructions (read first)

1. Read `CLAUDE.md`, then this file, then `docs/00-index.md`.
2. Pick the **first unchecked task** in priority order (P0, then P1, then P2, then P3) whose dependencies are all checked and which is not marked `BLOCKED`.
3. Read every doc listed in the task's `Docs:` field before acting.
4. Do the work. Meet the task's `Done when:` line.
5. Tick the box `[x]`. Add a one-line note with the date if useful.
6. If the work created a decision, add a row to `docs/10-project/decisions-log.md`. If it opened or closed a question, update `docs/10-project/open-questions.md`. If it added dummy content, update `docs/10-project/placeholder-register.md`.
7. Run `bash scripts/plan-progress.sh` and paste the result into section 1.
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

Run `bash scripts/plan-progress.sh` to refresh. Last recorded (2026-11-25):

| Phase | Done | Total |
|---|---|---|
| Phase 0. Foundation and owner decisions (P0) | 4 | 20 |
| Phase 1A. Design (P1) | 0 | 11 |
| Phase 1B. Public website (P1) | 0 | 42 |
| Phase 1C. Dashboard Phase 1 (P1) | 0 | 22 |
| Phase 1D. Launch readiness (P1) | 0 | 15 |
| Phase CS. Content sync with docs (P0, content only) | 0 | 24 |
| Phase 2. Advanced operations (P2) | 0 | 21 |
| Phase 3. Content and growth (P2 and P3, continuous) | 0 | 11 |
| Future (P3, not scheduled) | 0 | 7 |
| Document maintenance tasks (any time, P1) | 0 | 5 |
| **Overall** | **4** | **178 (2%)** |

Note: the owner reports the website UI and styling are finished. Tasks stay unchecked until the agent finds evidence in the repo (see Phase CS, task CS.20).

---

## Owner next steps (the agent keeps this section current)

1. Run the content sync prompt in `CONTENT_SYNC_PROMPT.md` with your coding agent.
2. Read `docs/10-project/content-audit.md` when the agent finishes.
3. Answer the review flags and open questions the agent lists.
4. Merge the content branch (CS.24).
5. Continue with Phase 1D launch readiness.

---

## Phase 0. Foundation and owner decisions (P0)

### 0A. Completed
- [x] 0.1 Discovery batch 1 (company foundation). AGENT. 2026-11-19
- [x] 0.2 Discovery batch 2 (brand and offer). AGENT. 2026-11-19
- [x] 0.3 Starter kit generated (README, CLAUDE, docs). AGENT. 2026-11-19
- [x] 0.4 Implementation plan created. AGENT. 2026-11-20

### 0B. Owner inputs (P0)
- [ ] 0.5 OWNER Upload the `UI/` folder. Docs: `docs/04-design/design-system.md`. Q-003. Done when: files exist in `UI/` and the agent lists them.
- [ ] 0.6 OWNER Confirm legal entity status and jurisdiction. Q-001. Docs: `docs/06-business/legal-requirements.md`. Done when: answer logged.
- [ ] 0.7 OWNER Confirm which domains are owned (solvyn7, workup, leanloop, keelix). Q-002. Docs: `docs/01-brand/domain-and-handles.md`.
- [ ] 0.8 OWNER Provide founder name, title, bio, photo. Q-004.
- [ ] 0.9 OWNER Approve or edit package prices. Q-005. Docs: `docs/06-business/services-and-pricing.md`.
- [ ] 0.10 OWNER Answer Q-006 to Q-014 (desktop framework, Workup spelling, early access offer, product descriptions, logos and fonts, pricing indexing, Careers link, project cap, currency).
- [ ] 0.11 OWNER Answer Q-015 to Q-022 (dashboard scope, stack, booking, email, analytics, socials, budget, competitors).
- [ ] 0.12 OWNER Approve the stack in `docs/08-technical/architecture.md`. Q-016. Done when: decisions log row D-021 changes to Confirmed.
- [ ] 0.13 OWNER Approve `docs/09-delivery/roadmap.md` and this plan.
- [ ] 0.14 OWNER Give explicit "start coding" approval. Done when: logged in decisions log. **Unlocks all 1B tasks.**

### 0C. Company setup (P0, owner actions)
- [ ] 0.15 OWNER Verify domain availability at a registrar. Docs: `domain-and-handles.md`.
- [ ] 0.16 OWNER Register the SOLVYN7 domain with 2FA, privacy and auto-renew.
- [ ] 0.17 OWNER Reserve handles: LinkedIn, X, YouTube, GitHub org, Discord, Instagram.
- [ ] 0.18 OWNER Trademark search for SOLVYN7 and product names. Docs: `naming-and-usage.md`.
- [ ] 0.19 OWNER Create business mailboxes (hello, support, careers, legal, press). BLOCKED(Q-018 for provider).
- [ ] 0.20 OWNER Create accounts: GitHub org, Vercel, MongoDB Atlas, email provider, analytics, Search Console.

---

## Phase 1A. Design (P1)

Dependency: 0.5 done.

- [ ] 1A.1 AGENT Review the `UI/` folder. Write findings to `docs/04-design/ui-review.md`. Done when: references catalogued with what each shows.
- [ ] 1A.2 AGENT Ask the design questions in `design-system.md` section 2 and record answers.
- [ ] 1A.3 AGENT Propose a visual direction from the references. Done when: owner approves in writing.
- [ ] 1A.4 AGENT Define tokens: color roles, type scale, spacing, radius, elevation, motion. Update `design-system.md`.
- [ ] 1A.5 OWNER Provide or approve the SOLVYN7 wordmark and treatment of the "7". BLOCKED(Q-010).
- [ ] 1A.6 AGENT Define product logo framing rules and the "A SOLVYN7 company" endorsement style.
- [ ] 1A.7 AGENT Wireframes for: Home, About, Services, Process, Pricing, Start, Careers, Contact, Journal list, Article, Products, Product detail, Case study, Press, Legal, 404, Coming Soon. Docs: `sitemap-and-pages.md`.
- [ ] 1A.8 AGENT Define component set in `design-system.md` section 4 with states (default, hover, focus, disabled, error, loading).
- [ ] 1A.9 AGENT Design admin dashboard layout and tables (Phase 1 modules).
- [ ] 1A.10 AGENT Accessibility review of the design (contrast, focus, motion).
- [ ] 1A.11 OWNER Sign off on design. Done when: decisions log row added.

---

## Phase 1B. Public website (P1)

Dependency: 0.14, 0.12 and 1A.11 done unless the task says otherwise.

### 1B-1. Setup
- [ ] 1B.1 AGENT Create the repo, `.gitignore`, license decision (ask owner), branch rules.
- [ ] 1B.2 AGENT Scaffold Next.js App Router with TypeScript strict. Docs: `docs/08-technical/architecture.md`.
- [ ] 1B.3 AGENT Configure ESLint, Prettier, commit lint (Conventional Commits).
- [ ] 1B.4 AGENT Configure Tailwind with design tokens from 1A.4.
- [ ] 1B.5 AGENT Set up GitHub Actions: lint, type check, test, build.
- [ ] 1B.6 AGENT Add `.env.example` and environment handling. No secrets committed.
- [ ] 1B.7 AGENT Connect to MongoDB. Create Mongoose models for Phase 1. Docs: `data-models.md`.
- [ ] 1B.8 AGENT Set up Vitest and Playwright.
- [ ] 1B.9 AGENT Set up preview deploys on Vercel.

### 1B-2. Shared UI
- [ ] 1B.10 AGENT Build base components (button, input, select, checkbox, badge, card, modal, toast, accordion, tabs).
- [ ] 1B.11 AGENT Build header, footer, skip link, mobile menu. Pricing page never linked. Careers placement per Q-012.
- [ ] 1B.12 AGENT Build SEO utilities: metadata helper, Open Graph, JSON-LD, sitemap, robots.
- [ ] 1B.13 AGENT Build form utilities: Zod schemas, rate limit, honeypot, consent text.
- [ ] 1B.14 AGENT Build email utilities and templates (inquiry notice, auto-reply). BLOCKED(Q-018).
- [ ] 1B.15 AGENT Build analytics wrapper with consent gating. BLOCKED(Q-019).

### 1B-3. Pages (build in this order)
- [ ] 1B.16 AGENT Home. Docs: `sitemap-and-pages.md`.
- [ ] 1B.17 AGENT Products directory.
- [ ] 1B.18 AGENT Product detail template and Workup page (data from DB seed, flagged dummy parts).
- [ ] 1B.19 AGENT LeanLoop and Keelix product pages with flagged dummy data. BLOCKED(Q-009 for copy).
- [ ] 1B.20 AGENT Services page. Android only, no iOS, no prices, no Pricing link.
- [ ] 1B.21 AGENT Start a Project page and form.
- [ ] 1B.22 AGENT Contact page and form.
- [ ] 1B.23 AGENT About page. BLOCKED(Q-004 for real bio, use flagged placeholders otherwise).
- [ ] 1B.24 AGENT Process page.
- [ ] 1B.25 AGENT Case study template and three flagged dummy case studies. Docs: `case-studies.md`.
- [ ] 1B.26 AGENT Journal list and article template with one flagged sample post.
- [ ] 1B.27 AGENT Careers page with general interest form.
- [ ] 1B.28 AGENT Pricing page: unlinked, noindex, nofollow, excluded from sitemap. BLOCKED(Q-005 for final numbers, use Recommended numbers flagged).
- [ ] 1B.29 AGENT Legal pages: Privacy, Terms, Cookies as drafts marked `DRAFT: pending legal review`.
- [ ] 1B.30 AGENT 404 page with calm, playful copy.
- [ ] 1B.31 AGENT Coming Soon page and site-mode switch logic.
- [ ] 1B.32 AGENT Press page and media kit downloads (P2).
- [ ] 1B.33 AGENT Newsletter signup with double opt-in. BLOCKED(Q-018).
- [ ] 1B.34 AGENT Cookie consent banner, only if non-essential cookies are used. BLOCKED(Q-019).

### 1B-4. Quality
- [ ] 1B.35 AGENT Unit and integration tests for forms, validation, permissions helpers.
- [ ] 1B.36 AGENT E2E tests: Start a Project, Contact, newsletter, 404, Coming Soon mode.
- [ ] 1B.37 AGENT Accessibility pass (automated and keyboard). Docs: `testing-quality.md`.
- [ ] 1B.38 AGENT Performance pass on mobile for key pages.
- [ ] 1B.39 AGENT Responsive check at 360, 768, 1024, 1280, 1536.
- [ ] 1B.40 AGENT SEO check: titles, descriptions, canonicals, structured data, sitemap.
- [ ] 1B.41 AGENT Content audit: retired name forms, claims, placeholders listed.
- [ ] 1B.42 OWNER Review staging site. Done when: change list logged.

---

## Phase 1C. Dashboard Phase 1 (P1)

Dependency: 1B.7 done. Docs: `docs/07-dashboard/requirements.md`, `functional-specs.md`, `admin-permissions.md`.

- [ ] 1C.1 AGENT Auth: sign in, sessions, invite flow, no public sign-up. BLOCKED(Q-016 if method undecided).
- [ ] 1C.2 AGENT 2FA for Owner and Admin.
- [ ] 1C.3 AGENT Role and permission middleware with server-side checks. Test the matrix.
- [ ] 1C.4 AGENT Admin layout, navigation, empty, loading and error states.
- [ ] 1C.5 AGENT Activity log service and viewer.
- [ ] 1C.6 AGENT Inquiries module: list, filters, detail, status, notes, assign, export CSV.
- [ ] 1C.7 AGENT Inquiry notifications to owner by email. BLOCKED(Q-018).
- [ ] 1C.8 AGENT Products module with draft and publish, status vocabulary, placeholder flags.
- [ ] 1C.9 AGENT Case study blocks editor with placeholder flag.
- [ ] 1C.10 AGENT Publish warning when placeholder content is public.
- [ ] 1C.11 AGENT Journal module: editor, slug, SEO fields, schedule, preview, versions.
- [ ] 1C.12 AGENT Careers module: roles and applications, safe file upload.
- [ ] 1C.13 AGENT Newsletter subscribers module and provider sync. BLOCKED(Q-018).
- [ ] 1C.14 AGENT Media library with storage provider and alt text. BLOCKED(Q-016 for storage).
- [ ] 1C.15 AGENT Settings module: site mode, contact details, socials, SEO defaults, legal dates.
- [ ] 1C.16 AGENT Analytics summary link-outs or embed. BLOCKED(Q-019).
- [ ] 1C.17 AGENT CSV export for core collections (backup minimum).
- [ ] 1C.18 AGENT Seed script: owner user, three products, flagged dummy content.
- [ ] 1C.19 AGENT Wire public pages to dashboard data with cache revalidation.
- [ ] 1C.20 AGENT Tests per module: validation, permissions, audit log, states.
- [ ] 1C.21 AGENT Security pass: headers, rate limits, upload tests, dependency audit. Docs: `security-privacy.md`.
- [ ] 1C.22 OWNER Review dashboard on staging. Done when: change list logged.

---

## Phase 1D. Launch readiness (P1)

- [ ] 1D.1 OWNER Legal pages reviewed by a qualified lawyer. Docs: `legal-requirements.md`.
- [ ] 1D.2 AGENT Replace legal drafts with approved text. Remove draft markers.
- [ ] 1D.3 OWNER Final price numbers approved and loaded.
- [ ] 1D.4 BOTH Resolve every Open row in `placeholder-register.md` or record an owner override.
- [ ] 1D.5 AGENT Verify product statuses and early access links.
- [ ] 1D.6 AGENT Production environment: database, keys, domain, DNS, SPF, DKIM, DMARC. Docs: `deployment-maintenance.md`.
- [ ] 1D.7 AGENT Search Console verified, sitemap submitted, analytics live.
- [ ] 1D.8 AGENT Uptime and error monitoring live. BLOCKED(provider choice).
- [ ] 1D.9 AGENT Backups configured and a restore tested.
- [ ] 1D.10 AGENT Pricing page check: unlinked, noindex, not in sitemap.
- [ ] 1D.11 AGENT Final QA run: tests, accessibility, performance, content audit.
- [ ] 1D.12 OWNER Go or no-go decision. Logged.
- [ ] 1D.13 AGENT Production release and smoke test.
- [ ] 1D.14 OWNER Publish launch post in Journal and share on social.
- [ ] 1D.15 AGENT Update docs to reflect what shipped. Update README setup section with real commands.

---

## Phase CS. Content sync with docs (P0, content only)

Context: the owner finished the website (UI and styling final) on 2026-11-25. This phase makes every word on the site match `docs/`. Scope is content only. No code, UI, layout or styling changes. Prompt: `CONTENT_SYNC_PROMPT.md`. Report: `docs/10-project/content-audit.md`.

- [ ] CS.1 AGENT Read every file in `docs/`, `CLAUDE.md` and this plan. Build the Doc Truth Table in the audit file.
- [ ] CS.2 AGENT Inventory all site content: pages, metadata, data and seed files, emails, form text, alt text, structured data text, sitemap and robots.
- [ ] CS.3 AGENT Write the gap list in `docs/10-project/content-audit.md` (page, element, doc rule, status, severity).
- [ ] CS.4 AGENT Fix global content: name forms, header and footer labels, endorsement line, default metadata, social text.
- [ ] CS.5 AGENT Fix Home content.
- [ ] CS.6 AGENT Fix About content. No invented bios.
- [ ] CS.7 AGENT Fix Services content. Android only, no iOS, no prices, no Pricing link.
- [ ] CS.8 AGENT Fix Process content.
- [ ] CS.9 AGENT Fix Pricing page content to match `services-and-pricing.md`. Separate commit.
- [ ] CS.10 AGENT Fix Start a Project and Contact text, form microcopy, success and error messages, email templates.
- [ ] CS.11 AGENT Fix Products directory and product detail content (status labels, descriptions, Workup facts).
- [ ] CS.12 AGENT Fix case study content. Dummy blocks stay flagged. No invented metrics.
- [ ] CS.13 AGENT Fix Journal content.
- [ ] CS.14 AGENT Fix Careers content. No invented roles.
- [ ] CS.15 AGENT Check legal pages: draft markers, required sections from `legal-requirements.md`.
- [ ] CS.16 AGENT Fix 404, Coming Soon, and other microcopy to match `voice-and-tone.md`.
- [ ] CS.17 AGENT Fix SEO text: titles (50 to 60 characters), descriptions (140 to 160), Open Graph text, alt text, structured data text values.
- [ ] CS.18 AGENT Run checks: retired names, hype words, forbidden claims, lint, type check, build, existing tests.
- [ ] CS.19 AGENT Review the full diff. Confirm only text changed. Revert anything structural.
- [ ] CS.20 AGENT Tick plan tasks that code evidence proves done. Update the status table and the owner next steps.
- [ ] CS.21 AGENT Update `decisions-log.md`, `open-questions.md`, `placeholder-register.md`, README status.
- [ ] CS.22 AGENT Write the final report in the audit file and in chat.
- [ ] CS.23 OWNER Review the audit file, review flags and pricing commit.
- [ ] CS.24 OWNER Merge the content branch after review.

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

- [ ] 3.1 OWNER Launch announcement and first two Journal posts. Docs: `content-strategy.md`.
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
- [ ] D.1 AGENT After the UI review, update `design-system.md` and `README.md`.
- [ ] D.2 AGENT Keep `decisions-log.md` current. Check at every phase end.
- [ ] D.3 AGENT Keep `open-questions.md` current. Close answered rows.
- [ ] D.4 AGENT Cross-check all docs for contradictions at each phase end. Search for retired names.
- [ ] D.5 AGENT Update `docs/00-index.md` when files are added.
