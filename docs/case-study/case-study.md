# Workup

### The freelance lead inbox that explains every match

**A product case study by Solvyn7**

[HERO VISUAL: Product hero — HF-01]

---

## A. Project Overview

| | |
|---|---|
| **Product** | Workup — a freelance and contract opportunity workspace by **Solvyn7** |
| **Status** | Live web app across five milestones. Four sources verified against live public APIs; some integrations await operator credentials; no app-store distribution yet |
| **Promise** | One deduplicated feed where every match shows the rules it passed, the rules it failed, and how much the source actually told you |

Freelance work is not won by watching more job boards. It is won by noticing the right listing early, deciding quickly whether it deserves your time, and answering it with evidence from your own work. Most tools stop at step one; Workup is built around the other two.

It merges listings from permitted sources into one card naming each source, scores them against rules you wrote, and shows why each matched — including which checks the platform made impossible to answer. Drafts cite only your real profile and portfolio, and the tracker shows which sources actually pay.

[SCREENSHOT: Dashboard Overview — SC-01]

The product labels its own state: **Needs setup** for integrations awaiting credentials, **Soon** for unbuilt surfaces, *unknown* rather than zero for missing data. Working today: the feed, explained alerts, delivery, the tracker, grounded drafting, notes, goals, calendar, insights, team workspaces, a Chrome extension and a Windows desktop app. Awaiting accounts: Upwork approval, an authorised LinkedIn feed, live billing, Telegram, WhatsApp, push. Labelled previews: profile optimisers, courses, general automation.

---

## B. The Vision

The freelance job search is administration pretending to be strategy: five tabs refreshed each morning, listings that were never a fit. Existing tools deliver volume or silence, or a saved search that fires without explaining itself.

> A lead inbox should be able to argue its case: the reasons a listing was selected, the reasons others were rejected, and an honest account of what the source never told us.

That is why matching is a deterministic rule engine rather than an opaque score, why every job page carries provenance, and why drafts are checked against your own data. The problem is not information scarcity; it is **decision quality under incomplete information**.

---

## C. The Problem

**The work is scattered.** A contract developer might watch Hacker News, Himalayas, Remote OK, Upwork and Freelancer.com in one week, each with its own syntax and definition of "posted". The same role appears twice under different titles.

**Alerts deliver noise, not judgement.** "React" matches a React role and a role that mentions React once among fourteen technologies. Filters cannot express "at least $60/hour, under fifteen proposals, posted today, not a WordPress migration". So people accept the noise or stop reading — and an alert you stop reading looks like coverage while delivering none.

**Scores without reasons cannot be corrected.** If a strong fit scores 62, is the budget low, the overlap thin, or did the source never publish a budget? Without that answer you cannot tell whether to fix your profile or ignore the score.

**Follow-through lives in a spreadsheet.** Applications, reminders and outcomes sit elsewhere, so the data that matters most is never collected.

**General AI help is fluent but ungrounded.** A chat assistant will invent years of experience, a metric you never measured, and a client you never had — a credibility risk with the person about to pay you.

```text
[DIAGRAM: Lead decision flow — DI-01]
Sources → Normalise → Deduplicate → Evaluate rules → Explain → Notify → Apply → Track
```

---

## D. The Opportunity

The gap is not another feed. It is a **decision layer** between the listing and the application, and a **memory layer** after it.

Explainable matching lets users tune rules instead of guessing. Grounded drafting makes AI usable without a sentence-by-sentence audit. Connected, they close the loop from signal to submission to outcome, with the evidence kept.

---

## E. The Solution

1. **Collect.** Listings from sources whose APIs are public and whose terms allow it, with attribution and a link to every original post. One role on two boards becomes one listing naming both.
2. **Filter with readable rules.** An alert is explicit conditions — keywords, required terms, dealbreakers, skills, job type, budget floors, competition caps, freshness, sources, client signals — plus where to notify you.
3. **Explain the result.** Each evaluation returns pass, fail and unknown checks, a weighted score, and a confidence level derived from how many inputs the source supplied.
4. **Prepare the application.** A draft grounded in profile, persona and portfolio, with unmet requirements called out and unsupported claims flagged. You edit and send; Workup never submits.
5. **Track and learn.** Saved, drafting, applied, interviewing, won or lost — with notes, reminders and recorded value, producing a win rate by source and persona.

The philosophy is a division of labour: **deterministic logic where correctness matters, language models where language matters, the human wherever judgement matters.**

**[CTA] See how the matching works → `/how-it-works`**

---

## F. Product Features & Capabilities

### One feed, several sources, no duplicates
Adapters normalise Hacker News, Himalayas, Remote OK, We Work Remotely, Jobicy, Freelancer.com, Upwork and an authorised LinkedIn feed into one contract, with provenance kept and closed listings removed. A fingerprint merges cross-source duplicates; the card names every source and the job page opens the original post. **Why it matters:** you compare opportunities rather than platforms, but the platform dictates how you apply.

[SCREENSHOT: Job feed with filters — SC-02]

### Matching and alerts that show their work
Every listing is scored 0–100 against every active alert, with the reasoning stored. Hard checks run first — source, dealbreakers, required terms, keywords, budget, competition, freshness, client signals, remote — and can block outright. Survivors score on skill fit (50), keyword fit (20), rate fit (15), freshness (10) and competition (5), re-normalised over available components. The alert editor previews a rule against the last seven days; a plain-English description can become a structured rule that you review. **Benefit:** a 74 you can interrogate is actionable.

[SCREENSHOT: Alert editor with seven-day preview — SC-04]

### Honest handling of unknown data
Every check returns pass, fail or **unknown**; each alert decides whether unknown values pass with a warning or fail, and confidence comes from the ratio of known to considered signals. **Benefit:** listings are not buried because a board omits budgets, and a job is never called a perfect fit when half its fields were missing.

[SCREENSHOT: Job detail with match explanation — SC-03]

### Delivery that survives real life
Matches go to email, Slack, Discord, signed webhooks, Telegram, WhatsApp, browser or mobile push. Each notification enters an outbox keyed per user, job and channel; retries follow one minute, five, thirty and two hours before dead-lettering; hourly caps defer rather than drop; quiet hours hold messages in your time zone; alerts send instantly or as one digest. **Benefit:** a job matching two alerts arrives once, an outage does not lose the lead, and nothing wakes anyone at 3 a.m.

### A tracker that produces evidence
Saved jobs move through drafting, applied, interviewing, won and lost, with notes, reminders, persona and recorded value. Every status change is an event with an actor, and win rate counts only decided applications. **Benefit:** after a month you can answer "which source actually pays me" with data instead of a feeling.

[SCREENSHOT: Job tracker board — SC-06]

### Drafting grounded in real work
Proposals, resume suggestions and cover letters draw on profile, persona and portfolio. Trusted material is separated from untrusted job text, which is fenced and treated as data. Output is structured, then checked: numbers, links, years and portfolio references absent from your material are flagged, and unmet requirements are listed. **Benefit:** a starting point you can send, not a liability to fact-check.

[SCREENSHOT: Proposal draft with grounding checks — SC-07]

### Between applications
Notes with folders, goals with check-ins, recurring tasks and a calendar of deadlines; a Career Arc of sixteen guided sections, encrypted at rest, with per-section permission for AI; market insights with sample sizes; a team workspace sharing personas and tracker items individually. **Benefit:** it covers the work between applications, where the discipline lives.

---
## G. User Experience & Product Workflow

**Discovery.** The marketing site explains the mechanism, not just the outcome: features, a how-it-works walkthrough, live data-source documentation at `/about-data`, and free tools that need no account.

**Sign-up and onboarding.** Email and password with a minimum length and a common-password check; no card for the Free plan; reset by single-use emailed token. Google and GitHub sign-in appear where the server is configured for them. Setup is four skippable steps — about you, work and rates, resume, first alert — each saving independently, with the browser's time zone suggested rather than assuming UTC.

[SCREENSHOT: Onboarding, step two — SC-12]

**The first useful moment.** Creating an alert previews it against the last seven days and reports how many listings match, linking into the matched feed. Value should appear before the user does any work.

**Daily use.** The dashboard answers four questions — new matches, fresh listings, active applications, win rate — then the lists behind them, with a command palette (Ctrl/⌘ K) searching everything. The job page holds what is needed to decide: skills highlighted, platform facts, client evidence with unknown values labelled, the full explanation, duplicate sources, and an apply toolkit that changes by platform. Customisation lives in settings: personas, portfolio, channels, quiet hours, connected accounts with a per-account "AI may read" switch, and the AI provider, including your own key.

---

## H. Design & User Experience Decisions

**Navigation and disclosure.** The sidebar groups into Work, Plan, Settings and Help and collapses to icons, state applied before paint so there is no flash. Basic filters sit in a hideable sidebar; the full set lives in a dialog, so anyone who wants simplicity never meets the complexity.

**Status as language.** Features carry explicit tags: *Needs setup*, *Soon*, *Beta*, *Pro*, *Unlimited*. The same rule governs pass/fail/unknown and market-trend arrows: colour is never the only carrier of meaning. Tables and boards reflow to 390 px without sideways scrolling, the tracker swaps board for list rather than shrinking cards, and a JSON export precedes account deletion.

**Accessibility as a build step.** The end-to-end suite runs axe against public and signed-in pages in both themes, the extension panels and five mobile screens; contrast failures were fixed in the tokens, not per component. Automated checks are not a screen-reader pass, and none has been recorded.

---

## I. Technology & Architecture

Workup is a TypeScript monorepo split between browser and server.

**Frontend and backend.** Next.js 16 (App Router), React 19 and Tailwind CSS v4, with design tokens in a shared core package. One deployment serves about 125 REST route handlers under `/api/v1` for web, extension, desktop and mobile, with business logic in a server package so the API can split from the web tier later.

**Data and background work.** PostgreSQL with Drizzle ORM and plain SQL migrations reviewable in git: 41 tables across 21 migrations, with full-text search on a generated `tsvector`. A separate worker runs ingestion, matching, the outbox, digests and reminders. Scheduling uses Postgres rather than a queue — rows carry `next_attempt_at` and are claimed with `FOR UPDATE SKIP LOCKED` — so the transactional outbox needs no Redis.

**Security.** First-party sessions with scrypt hashes and 256-bit tokens stored only as SHA-256 hashes, plus bearer tokens for extension and mobile tied to their own session kind, so revoking a device actually stops it. Every service scopes queries by user ID, with cross-user access covered by tests. Mutations check origin, zod validates each boundary, channel credentials are encrypted with AES-256-GCM, webhooks are HTTPS-only in production and refuse private addresses, and job HTML becomes plain text on ingest.

**Development and operations.** With PGlite — Postgres compiled to WebAssembly — the stack runs without Docker, keeping the SQL dialect identical but allowing one process per directory; a lock file now makes a second process fail loudly rather than corrupt the log. `/api/health` returns non-200 when the database is unreachable.

**Clients.** The Chrome extension uses only `activeTab`, `scripting`, `storage` and `sidePanel`, extracting on an explicit click; the Tauri desktop shell pins navigation to its origin. Store listing and code signing are not done.

[DIAGRAM: System architecture — AR-01]

---

## J. AI & Automation

AI appears in five defined places: proposal drafting with resume suggestions and cover letters, plain-English alert creation, summaries limited to source-provided fields, an assistant that reads only the workspace areas you switch on, and a Career Arc review.

**How it works.** The provider layer is an interface with Anthropic, Google Gemini, OpenRouter and OpenAI implementations, chosen by configuration, with structured output validated by schemas; you can connect your own key, encrypted and used only for your requests. Grounding is enforced three ways: trusted profile material is separated from fenced, injection-checked job text; claims must cite a valid source; and a validator compares numbers, links, years and portfolio references against your material.

[SCREENSHOT: AI Chat with context controls — SC-08]

**What it does not do.** It does not match jobs. It does not send, write to your profile, save a memory or edit the Career Arc without an explicit action, and it produces no canned output when unconfigured. Credits are reserved atomically and refunded on failure.

**Limitations.** The grounding check is a heuristic — it catches invented numbers, links, years and references, not every false claim — and the product says to review drafts. Live-model evaluation has not run against a funded key.

---

## K. Challenges & Engineering Decisions

**Sources that do not want to be scraped.** Workup builds only on permitted paths: public APIs, an approved Upwork connection, an operator-supplied authorised LinkedIn feed, Freelancer.com off by default pending a terms review. Fewer sources than a scraper would yield; in exchange the feed is defensible and attributable.

**Explainability over semantic matching.** Embeddings would catch "React engineer" against "front-end specialist" more gracefully. Deterministic rules won because explanations must be exact, testable and free to compute. Short keywords over-match and semantic re-ranking is not yet layered on; the gain is that any score can be corrected by editing a rule.

**The unknown-data problem.** A client-rating filter originally had two outcomes, so sources that never publish ratings failed every job. The fix was a third state, a per-alert policy, and confidence from signal coverage — users choose their strictness instead of inheriting a guess.

**Reliable delivery without extra infrastructure.** An outbox with a unique key, bounded retries, dead-lettering and hourly caps solved delivery inside Postgres: more database load at volume, no second stateful service, and a history the user can inspect.

**An incident, kept visible.** Two processes wrote to one PGlite directory and corrupted the log; the damaged data was left untouched, the incident documented, and a lock file added so a second process fails loudly instead.

**Teams without a permission nightmare.** Sharing is opt-in per persona and per tracker item; teammates can use a shared persona but only its owner edits it; every change records who made it; leaving or downgrading clears unreachable references. One workspace per person, flat five seats — a model explainable in one sentence.

---

## L. Business Value & Product Differentiation

**Why someone chooses Workup** is not listing volume, which it does not claim, but visible reasoning:

1. **Explanations, including rejections.** Competitors ship a score; Workup ships the argument behind it.
2. **Unknown-aware matching with confidence.** "This matched, but two filters could not be verified" requires a model that tracks what was missing.
3. **Grounded drafting with a claim check.** The AI cannot cite work you have not recorded, and says so before you send.
**Practical value.** The workflow replaces five boards, a spreadsheet, a notes app and a chat window, and produces a record of which sources convert and which niches pay. Alerts are the intake; that record is the asset. Its real comparison is not another job board but the spreadsheet-plus-five-tabs most freelancers use today.

**Commercial model, as implemented.** Free (3 alerts, 1 persona, 10 credits monthly), Pro at $9/month ($90/year) with immediate alerts, advanced filters, 25 alerts and insights, and Unlimited at $19/month ($190/year) adding 1,000 credits and a five-seat team workspace. Paid plans include a 14-day trial; billing runs through Polar or Stripe; no card data touches Workup; unconfigured billing says so rather than failing at checkout.

[SCREENSHOT: Market insights with sample sizes — SC-09]

[SCREENSHOT: Shared team workspace — SC-10]

**[CTA] Compare plans → `/pricing`**

---

## M. Product Roadmap & Future Direction

**Shipped.** Feed, deduplication, explained matching, alerts with preview, delivery across eight channel types, tracker, grounded drafting, notes, goals and tasks, calendar, Career Arc, insights and trends, reports, team workspaces, Chrome extension, Windows desktop app, and a mobile app tested as a web build.

**Labelled previews.** Profile optimisers for LinkedIn, Upwork, Fiverr and GitHub; courses; resume studio additions such as PDF export; calendar week view; scheduled automations with approvals; custom tracker stages.

**Waiting on accounts, not code.** Upwork approval, an authorised LinkedIn feed, live billing products, Telegram, WhatsApp templates and funding, push credentials, store listings, code-signing certificates.

**Next.** Embedding-based re-ranking as an optional signal over the rules, pooled team allowances once usage is measured, cost observability per account, and a publishing rhythm for the blog and library.

**Deliberately not planned.** Scraping restricted platforms, auto-submitting proposals, promising analytics the sources cannot support.

---

## N. Final Outcome & Conclusion

The freelance job search is a decision problem dressed up as an information problem, and the tools available optimise the wrong half. Workup delivers a shorter, better-argued list — listings with provenance intact, a score you can interrogate, a draft that can claim only what you have done, and a tracker that turns applications into evidence. It is built for the freelancer who would rather send three well-aimed proposals than thirty generic ones, and for the agency that needs one shared pipeline without surrendering its positioning.

The next step is small: create a profile, write one alert with the dealbreakers you care about, and watch the preview tell you what it would have caught last week.

**[CTA] Start free — no card required → `/signup`**
**[CTA] See how the matching works → `/how-it-works`**
**[CTA] Read the data-source policy → `/about-data`**

---

### A note on evidence

Every capability here was checked against the repository: routes, services, schemas, migrations and tests. Features depending on a third-party account are described as needing setup, and labelled previews as such. No customer names, testimonials, metrics or performance improvements have been invented. The verification record, including what could not be tested, is in `product-research.md` and `case-study-review.md`.

*Screenshot placements are marked `[SCREENSHOT: … — SC-xx]`; the capture plan is in `screenshot-guide.md`.*
