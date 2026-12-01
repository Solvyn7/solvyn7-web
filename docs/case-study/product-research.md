# Product Research — Workup (Solvyn7)

Internal research record for the Workup case study. Everything below was derived from the repository: source files, migrations, services, route handlers, tests and project documentation. Each finding names where it came from so a reviewer can re-check it.

Research date: 27 November 2026. Repository state: working tree as found, no source changes made.

---

## 1. Product overview

| | |
|---|---|
| **Name in the product** | Workup (`Workup`, `@workup/*` package scope, `workup://` deep-link scheme, `useworkup.com` named in deployment docs as the production origin) |
| **Company** | Solvyn7 — supplied by the client. **No occurrence of "Solvyn7" exists anywhere in the repository** (verified by case-insensitive search across `apps`, `packages`, `docs`, `scripts`, `e2e`). The company brand and the product brand are therefore separate, and the published page should confirm which one owns the domain |
| **Category** | Freelance/contract opportunity discovery plus application workspace. Closest mental model: an explainable job inbox with a pipeline and an AI drafting layer attached |
| **Runtime** | Next.js 16 web app + separate Node worker + Chrome MV3 extension + Tauri 2 desktop shell + Expo mobile app |
| **Data** | PostgreSQL (PGlite for local development), 41 tables, 21 migrations |
| **Surface size** | 92 page routes, 125 API route handlers under `apps/web/app/api` (counted) |

**One-sentence positioning, derived from the code rather than marketing copy:** Workup collects freelance listings from sources whose terms permit it, merges duplicates, evaluates each listing against user-written rules with an explanation, notifies the user through their chosen channels, and carries the job through a tracked pipeline with grounded AI drafting along the way.

---

## 2. What was inspected

| Area | Evidence |
|---|---|
| Product docs | `README.md`, `docs/requirements.md`, `docs/architecture.md`, `docs/FEATURES.md`, `docs/progress.md`, `docs/integrations.md`, `docs/pricing-strategy.md`, `docs/job-sources.md`, `docs/notifications.md`, `docs/plans-and-billing.md`, `docs/deployment.md`, `docs/evolution-roadmap.md` |
| App structure | `apps/web/app/**` (marketing, `(auth)`, `app/**`, `api/v1/**`), `apps/web/components/**`, `apps/web/lib/**` |
| Business logic | `packages/core/src/{plans,matching,jobs,alerts,skills,workspace,schedule,resume,careerArc}.ts`; `packages/server/src/services/**`; `packages/server/src/ai/**` |
| Data model | `packages/server/src/db/schema.ts`, `packages/server/drizzle/*.sql` |
| Sources | `packages/server/src/sources/{hn,himalayas,remoteok,freelancer,upwork,linkedin,jobicy?,weworkremotely?,demo}.ts` (adapters present for HN, Himalayas, Remote OK, Freelancer, Upwork, LinkedIn, demo; We Work Remotely and Jobicy are declared platform IDs with environment toggles) |
| Clients | `apps/extension/**`, `apps/mobile/**`, `apps/desktop/**` |
| Configuration | `.env.example` variable **names only**, read without values |

**Runtime check performed.** `pnpm dev` was started from the repository root; the web app compiled and `GET /` returned **HTTP 200** on `http://localhost:3000`. The server was stopped afterwards. A visual pass in a browser was attempted but the local browser panel did not attach, so **no page was inspected visually**; all UI descriptions below come from JSX and from the project's own browser-test records.

---

## 3. Verified feature inventory

Status vocabulary: **Verified** = implemented and covered by automated tests per the repository's own test records; **Implemented, unverified live** = code exists and is unit-tested against fakes, but has never run against the real third-party service; **Placeholder** = a labelled preview screen, no functionality; **Absent** = documented as planned only.

### 3.1 Marketing and public site — Verified
Landing page with product tour video, features, how-it-works, pricing with comparison table, solutions (freelancers, developers, agencies), integrations, apps/extension, free tools (rate calculator, quote estimator, proposal checklist), docs (35 guides claim in `FEATURES.md`; the docs content is served from `apps/web/lib/articles` and route content, not a `lib/docs` directory), FAQ, blog (3 posts), library (2 guides), changelog, security, data-sources page, privacy, terms, contact. Light/dark/system theme.

### 3.2 Accounts — Verified
Email + password signup with a local common-password check; scrypt hashing; sessions stored as SHA-256 token hashes; HttpOnly, SameSite=Lax cookie; 30-day sliding expiry; password reset by single-use hashed token; change password (revokes other sessions); change email (password + 24-hour confirmation to the new address); signed-in device list with revoke; JSON export; account deletion with cascade. Postgres-backed rate limits, Origin check on cookie-authenticated writes, CSP and security headers. Bearer tokens for extension and mobile sessions.

> **Discrepancy to resolve:** `FEATURES.md` lists "Sign in with Google / social login" as **Later**, but `apps/web/app/api/v1/auth/google/*`, `.../auth/github/*`, `services/googleSignIn.ts`, `services/githubSignIn.ts` and `components/google-signin.tsx` all exist. The case study says only "Google and GitHub sign-in are supported where configured", which is the safe reading, but the feature-status doc and the code disagree and one of them should be corrected before publication.

### 3.3 Onboarding — Verified
`/app/onboarding`, four skippable steps (about you; skills and rates; resume; first alert), browser time-zone suggestion, independent saving, "Skip setup" at any point, completion summary. Covered by an e2e spec.

### 3.4 Feed and deduplication — Verified
`/app/jobs`: search-as-you-type, hideable filter sidebar, active-filter chips, all-filters dialog (platforms, job types, budget/rate ranges, pay stated, posted within, experience, proposals, client country/payment/rating/spend/hires, skills to include, excluded words, listing flags, saved), skill relevance toggle, skill highlighting, sorts (newest, most relevant, fewest proposals), four layouts remembered per browser, infinite scroll, saved tab. Cross-source dedupe collapses duplicates and lists every source on the job page. Cursor-paginated API.

### 3.5 Explained matching — Verified
`packages/core/src/matching.ts`, pure function. Hard checks: source, excluded terms, required terms, keywords, optional regex (validated), job type, fixed budget floor, hourly floor, max proposals, posted-within, payment verified, minimum client rating, remote. Skill overlap with minimum count. Score components and weights: skill fit 50, keyword fit 20, rate/budget fit 15, freshness 10, competition 5 — re-normalised over the components that are available. Every check returns `pass | fail | unknown`; `unknownPolicy` decides whether an unknown blocks. Confidence = known ÷ considered signals (≥0.75 high, ≥0.4 medium, else low). Rejections are recorded as human-readable strings and surfaced on the job page when no alert matched. Deterministic, no model involvement.

### 3.6 Alerts — Verified
CRUD, pause/resume, per-alert delivery mode (instant | digest), channel selection, seven-day preview (`/api/v1/alerts/preview`), backfill of recent matches on create/update, plan limits (3 / 25 / 100). Plain-English → rule conversion via AI, validated and sanitised, with the user confirming before save.

### 3.7 Notifications — Verified locally, unverified against most live providers
Channel types in `CHANNEL_TYPES`: email, slack, discord, webhook, telegram, whatsapp, web_push, mobile_push. Outbox in `notification_deliveries` with a unique dedupe key per user × job × channel, `next_attempt_at`, `FOR UPDATE SKIP LOCKED` claiming, retries at 1 min / 5 min / 30 min / 2 h, dead-letter after 5 attempts, hourly per-channel caps, quiet hours in the profile time zone, daily digests at the user's hour, reminder routing with email fallback, and a "send test" that performs a real send. Webhook payloads are HMAC-signed (`X-Workup-Signature: t=…,v1=…`) and documented in `docs/integrations.md`. SSRF guard: HTTPS in production, private/loopback/link-local ranges refused, no redirects, 10 s timeout. Per `docs/progress.md`, the generic webhook path and SMTP (local catch-all) are tested end to end; Slack, Telegram, Resend, WhatsApp, web push and Expo push have only been exercised against local fakes or stubs.

> **Known gap recorded by the project:** the SSRF guard has a DNS-rebinding window between the address check and the connection.

### 3.8 Job tracker — Verified
`/app/pipeline`: board with drag-and-drop and a list view, search and source filter, archived toggle, seven statuses (saved, drafting, applied, interviewing, won, lost, archived), notes, reminder date, persona, outcome value, status history with actor, win rate overall and by source, won-value total. Custom stages are **absent** (pending).

### 3.9 AI — Implemented; live model quality unverified
`packages/server/src/ai/`: provider interface with Anthropic, Google Gemini, OpenRouter and OpenAI implementations, selected by `AI_PROVIDER`; per-user provider and key stored encrypted (`personal_ai_providers`), `aiForUser` prefers the personal key. Structured output validated with zod, streaming chat (180 s timeout), credit costs in `AI_COSTS` (proposal 1, tailor 1, alert-from-text 1, client summary 1, chat 1, Career Arc review 2), atomic monthly reservation with refund on failure, and an `unconfigured` state that surfaces a clear error rather than canned text. `grounding.ts` validates: portfolio IDs exist, claims cite known sources, numbers appear in the user's material or the job post, years match the profile, links are known, at most two portfolio items referenced. Untrusted job text is fenced and injection-checked. Prompt evals exist (`packages/server/src/ai/evals`, `eval:ai`) but per `docs/progress.md` have **never been run against a funded key**; one live attempt failed on account credit.

### 3.10 Workspace layer — Verified (unit/e2e), some UI unviewed
Goals (numeric, milestone, habit) with periods and check-ins; tasks with priorities, labels, links to goals or tracker items, and daily/weekly/monthly recurrence with month-end clamping; notes with folders (one level), tags, pin, archive, trash with restore, Markdown preview rendered as React elements, autosave, per-note "AI may read"; command palette (Ctrl/⌘ K) with global search across jobs, tracker, notes, tasks, goals and conversations; notifications centre; feedback; What's New; AI Chat with conversation management, per-conversation context switches, memory suggestions the user accepts, edits or dismisses; memories page; Master Career Arc (16 guided sections plus up to 20 custom, encrypted at rest, in key rotation and export, per-section AI permission, import/export Markdown, AI review); calendar month and agenda with Google Calendar "add" links and an optional read-only Google connection.

### 3.11 Insights, trends, reports — Verified
`/app/insights` (Pro and above): skill demand for the market or the user's matches, hourly and fixed rate percentiles (P10/P50/P90), profile suggestions, minimum samples (30 jobs, 10 rates) with `n` always shown, demo and private captures excluded. `/app/trends`: weekly listings by field, two-field comparison, hourly rates over time, rising skills. `/app/insights/reports`: date-range totals and breakdowns with CSV.

### 3.12 Team workspaces — Verified
Agency/Unlimited plan only; five seats including the owner, pending invites counted; single-use hashed invites expiring in 7 days bound to the invited address; per-persona and per-item sharing; teammates may use but not edit a shared persona; status changes record the actor; win rate per person; leaving, removal, unsharing and downgrade all clear inaccessible references without deleting data.

### 3.13 Integrations and connected accounts — Mixed
GitHub (public repos via API, optional token for rate limit), portfolio site text (private networks blocked), LinkedIn data-export CSV import read in the browser, profile links for Upwork/Fiverr/Freelancer/Toptal/Contra/PeoplePerHour/Wellfound/Dribbble/Behance (links only — those platforms expose no profile API). Google Calendar read-only connection needs `GOOGLE_CLIENT_ID`/`SECRET` and has not run against real Google. Suggested skills and portfolio items are added only when the user picks them.

### 3.14 Billing — Implemented, unverified live
Polar primary, Stripe secondary: checkout, customer portal, signature-verified idempotent webhooks, plan sync, past-due keeps the plan, cancellation returns to Free, Stripe customer deleted on account deletion. Plans in `packages/core/src/plans.ts`: Free $0, Pro $9/month ($90/year), "Unlimited" $19/month ($190/year) with plan id `agency`. 14-day trial constant. Server-side entitlement enforcement with 402 responses. When billing is unconfigured the UI says so.

> **Discrepancy to resolve:** `docs/pricing-strategy.md` (dated 2026-11-17) describes the "current code" as Pro $15 / Agency $49 and recommends Free/Pro $9/Max $19. The code now implements Pro $9 / Unlimited $19, so the strategy doc is stale relative to the code. Separately, the plan is *named* "Unlimited" but its id and several UI labels still say "Agency"/"agency plan", which the case study avoids by describing the tier as "Unlimited (team)".

### 3.15 Clients — Mixed
Chrome MV3 extension: popup + side panel, one-time-code connect, user-initiated extraction with `activeTab`/`scripting` only, analyze/save/draft, expired and unsupported states, deterministic store zip with safety checks. Not submitted to the Chrome Web Store. Tauri 2 desktop (Windows): origin-pinned window, external links to the browser, `workup://` deep links, native notifications, unsigned MSI/NSIS installers, no auto-update. Expo mobile: sign-in, feed, job explanation, save/status, tracker, alerts toggle, settings, push registration tied to the session; tested as a web build in a phone-sized Chromium and through Metro bundles, **not on a real device or emulator**; not in any store.

### 3.16 Admin — Verified
Source health, forced ingest, plan assignment, activity and audit views, feedback list, AI proposal review, user list/detail. Enforced server-side by role.

### 3.17 Labelled placeholders (no functionality)
`/app/profile-tools` and `/app/courses` render `FeaturePreview` mockups. `docs/FEATURES.md` also lists a resume studio as pending, but `/app/studio` and `components/resume-manager.tsx` implement resume upload (up to three) and per-job tailoring — so the status doc is behind the code here too. The calendar week view, custom tracker stages, general-purpose scheduled automations, density settings and custom shortcuts do not exist.

### 3.18 Explicitly not possible
Fiverr listings (no public job API; Briefs are private), any scraping, auto-submission of proposals, Upwork data without an approved key, LinkedIn without an operator-supplied authorised feed.

---

## 4. Data model summary (verified from `schema.ts`)

41 `pgTable` definitions. Core relationships: `users` → `sessions`, `profiles` (1:1), `portfolio_items`, `personas`, `alerts` → `alert_matches` → `jobs`; `saved_jobs` → `saved_job_events`, `proposals`; `notification_channels` → `notification_deliveries`; `workspaces` → `workspace_members` / `workspace_invites` with nullable `workspace_id` on personas and saved jobs; `goals` → `tasks`; `notes`, `conversations` → `conversation_messages`, `memories`; `career_arc_sections`, `career_reviews`; `usage_counters`, `rate_limits`, `audit_log`, `ingestion_runs`, `source_state`, `newsletter_subscribers`, `personal_ai_providers`, `stripe_events`.

Notable modelling choices worth using in the case study: client signals and job details are nullable throughout with the documented meaning "the source did not say" — never a default; `alert_matches` has a unique constraint on alert + job; `notification_deliveries.dedupe_key` is unique; demo listings carry `is_demo` and are excluded from insights; captured (extension) jobs carry an owner and are excluded from other users' alerts and market statistics.

Indexes: `jobs(posted_at desc)`, `jobs(source)`, `jobs(dedupe_fingerprint)`, GIN on the generated search vector, `alert_matches(alert_id, created_at)`, `notification_deliveries(status, next_attempt_at)`, `saved_jobs(user_id, status)`.

---

## 5. User workflows (as implemented)

**First run.** Landing → `/signup` → onboarding wizard (4 steps, each skippable) → dashboard with a setup checklist → alert editor with seven-day preview → matched feed → job page with explanation → save to tracker → proposal draft → mark applied.

**Daily loop.** Workers ingest on an interval (10 minutes by default) → new jobs evaluated against all active alerts → matches stored with explanation → outbox queues deliveries → channels send (instant, or digest at the user's hour after quiet hours) → dashboard and notifications centre reflect the same stored data.

**Extension loop.** Settings → Extension → one-time code → paste into popup → bearer token → open a supported job page → click Analyze → match against a chosen persona → save to tracker or draft a proposal.

**Team loop.** Admin assigns the Unlimited plan → owner creates a workspace → invites by email (single-use, 7 days) → invitee signs up from the link and joins → owner shares a persona and a tracker item → member uses the persona, moves the item to Applied → member leaves → shared items become private again.

**Planning loop.** Goals with check-ins → tasks with due dates and recurrence → calendar shows task dates, follow-ups and goal end dates → weekly review template from the library.

---

## 6. Target audience (evidence-based)

- `docs/requirements.md` names four personas explicitly: solo freelancer, independent developer, agency, operator/admin.
- The marketing site's `/solutions` set covers freelancers, developers and agencies.
- Plan packaging implies three buying moments: try the inbox (Free), pitch weekly across niches (Pro), run several niches or a small team (Unlimited).

Inferred (not documented): the product fits consultants and fractional specialists who apply to a handful of high-value engagements rather than high-volume applicants. This is an interpretation, flagged as such, and should not be presented as validated segment research.

---

## 7. Differentiators that the code actually supports

1. Explanation as a first-class object: `alert_matches.explanation` stores checks, components, confidence, summary and rejections; the job page renders them.
2. Tri-state matching with a user-chosen unknown policy and a derived confidence level.
3. Multi-source provenance: duplicates listed, fetch time and external ID shown, attribution links preserved.
4. Grounded drafting with a post-generation claim checker and explicit unmet requirements.
5. Delivery engineering normally absent from tools at this price: dedupe, backoff, dead-letter, hourly caps, quiet hours, digests, HMAC-signed webhooks, SSRF guard.
6. Operational honesty encoded in the UI: `Needs setup` / `Soon` / `Beta` tags, unknown instead of zero, demo listings labelled, "not configured" instead of fake output.
7. Bring-your-own AI provider key, encrypted per user.

Claims **not** supported by the repository and therefore excluded from the case study: any conversion rate, time saved, customer count, revenue, market size, competitor benchmark, award, or user testimonial.

---

## 8. Quality and verification evidence found in the repository

| Evidence | Source | Note |
|---|---|---|
| 286 unit/integration tests passing | `docs/progress.md`, 2026-11-16 | Last recorded full run; not re-run during this research |
| Focused Playwright run 9/9, earlier suites 17/17 | `docs/progress.md` | Production build, Chromium, axe WCAG 2.1 AA in light and dark |
| Rust desktop tests 4/4; Tauri build produced EXE/MSI/NSIS | `docs/progress.md` | Unsigned |
| Live public source checks: HN 26, Himalayas 100, Remote OK 6, Freelancer.com 99 listings | `docs/progress.md`, 2026-11-16 | Point-in-time counts, not a market statistic |
| Live AI evaluation | `docs/progress.md` | **Never successfully run** (insufficient credit). Prompt quality against a real model is unverified |
| Store publishing, code signing, real push | `docs/FEATURES.md`, `docs/progress.md` | Not done |

---

## 9. Unknowns and assumptions

1. **Company/brand relationship.** "Solvyn7" does not appear in the repository. Assumption: Solvyn7 is the operating company and Workup is the product name. Open question for the client: is Workup being renamed, or published as "Workup by Solvyn7"?
2. **Production URL.** `docs/deploy-vercel.md` uses `https://useworkup.com` as the Workup production origin. This research did **not** verify that the domain is live or serves this build. All CTAs in the case study are therefore relative paths.
3. **Whether the deployment is publicly available at all.** Billing, AI and most notification channels require operator credentials; a public instance may exist in a partially configured state. The case study describes the product, not a specific deployment's configuration.
4. **Live AI quality.** Prompt behaviour, refusal handling and grounding accuracy against a real model are untested. Section J is written to claim mechanism, not quality.
5. **Real-device mobile behaviour and push.** Untested outside a web build.
6. **Data coverage of the feed.** Source availability changes; the case study deliberately avoids listing counts.
7. **Screenshots.** None were captured for this research (browser panel unavailable). The screenshot guide specifies how to capture them from a live instance.
8. **Feature-status docs lag the code** in at least three places (social sign-in, resume studio, pricing). The case study follows the code; the docs should be reconciled.

---

## 10. Evidence index (files a reviewer should open)

- Matching and scoring: `packages/core/src/matching.ts`
- Plans, entitlements, AI credit costs: `packages/core/src/plans.ts`
- Source IDs, labels, platform apply methods: `packages/core/src/jobs.ts`
- Schema: `packages/server/src/db/schema.ts`; migrations: `packages/server/drizzle/`
- AI providers and per-user keys: `packages/server/src/ai/provider.ts`, `.../for-user.ts`, `.../grounding.ts`
- Delivery semantics: `docs/integrations.md`, `packages/server/src/services/…` notification modules
- Feature status and verification history: `docs/FEATURES.md`, `docs/progress.md`
- Security model and trade-offs: `docs/architecture.md` §4
- Deployment and topology: `docs/architecture.md` §6, `docs/deployment.md`, `docs/deploy-vercel.md`
- Dashboard composition: `apps/web/app/app/page.tsx`
- Job page and apply toolkit: `apps/web/app/app/jobs/[id]/page.tsx`
- Tracker: `apps/web/app/app/pipeline/{page,tracker}.tsx`
- Marketing copy and positioning: `apps/web/app/{features,how-it-works,pricing}/page.tsx`, `apps/web/components/hero.tsx`
