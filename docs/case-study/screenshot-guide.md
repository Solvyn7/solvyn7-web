# Screenshot & Visual Placement Guide

For the Workup case study (`case-study.md`), published by Solvyn7.

## Brand-site upload order

Use the files below at the matching placeholders in [the case study](case-study.md). Exported screenshot dimensions are 1440 × 900. Keep the product screenshots uncropped when the browser frame, sidebar, or demo label provides context. Use the dark editorial graphics at full article width and keep their captions in the CMS as live text.

| ID and file | Where to place it | Publishing note |
|---|---|---|
| [HF-01 · Case-study cover](visuals/hf-01-case-study-cover.png) | Under the title and subtitle, before A | Use as the wide article hero. The frame contains a real Workup demo capture. |
| [SC-01 · Dashboard](visuals/screenshots/sc-01-dashboard.png) | A · Project Overview, after the overview facts | Establish the workspace before introducing the problem. Call it a demo account. |
| [DI-01 · Lead decision flow](visuals/di-01-lead-decision-flow.png) | C · The Problem, after the four problem statements | Use full width. On narrow screens allow the reader to expand the image so the eight stages remain readable. |
| [SC-02 · Job feed](visuals/screenshots/sc-02-job-feed.png) | F · One feed, several sources, no duplicates | The capture shows a labeled demo feed. It does not document live source coverage. |
| [SC-04 · Alert preview](visuals/screenshots/sc-04-alert-preview.png) | F · Matching and alerts that show their work | Keep the preview beside the rule inputs. Describe the counts as demo results. |
| [SC-03 · Match explanation](visuals/screenshots/sc-03-match-explanation.png) | F · Honest handling of unknown data | Use full width and preserve the checks and their evidence. This is the detail shown in the hero. |
| [SC-06 · Tracker](visuals/screenshots/sc-06-tracker.png) | F · A tracker that produces evidence | Keep the stage labels. Amounts and outcomes in the screenshot are seeded examples. |
| [SC-07 · Proposal setup](visuals/screenshots/sc-07-proposal-setup.png) | F · Drafting grounded in real work | The local instance has no AI provider. Use only if the caption identifies the setup state. Skip the image if you need evidence of generated grounding checks. |
| [SC-12 · Onboarding](visuals/screenshots/sc-12-onboarding.png) | G · User Experience & Product Workflow, after the setup steps | Keep the step indicator and skip controls visible. |
| [AR-01 · Architecture](visuals/ar-01-system-architecture.png) | I · Technology & Architecture, after the system overview | Full width. The background worker shares services and PostgreSQL with the web tier. |
| [SC-08 · Assistant](visuals/screenshots/sc-08-assistant.png) | J · AI & Automation, after context and permissions | This shows the assistant surface with the provider disabled. Use a caption that describes the visible state. |
| [SC-09 · Market insights](visuals/screenshots/sc-09-market-insights.png) | L · Business Value, after the market-data paragraph | Caption this as the demo-data and sample-threshold state. Do not imply market rates were measured from the demo feed. |
| [SC-10 · Team workspace](visuals/screenshots/sc-10-team-workspace.png) | L · Business Value, after team sharing | Describe the demo workspace, owner, seat count, and any shared job visible. Do not imply a customer team or an invitation was sent. |
| [SC-05 · Notification settings](visuals/screenshots/sc-05-notification-settings.png) | Optional, F · Delivery that survives real life | Use only if there is room. The capture shows the settings available in the isolated account. |
| SC-11 · Extension side panel | Optional, I · Clients | Capture from the unpacked extension beside a permitted sample listing. Keep this slot out of the article until a real capture is available. |

The editable cover and diagram copy is in [brief.json](visuals/brief.json). After editing it, run `node docs/case-study/visuals/render.mjs` from the repository root. The [capture script](visuals/capture.mjs) requires a separately seeded, isolated Workup instance and creates its own synthetic account. The original article text and placeholders can remain as the publishing handoff.

### Captions and alt text for the supplied demo states

Use these in place of the target-state copy farther down the guide when publishing the exported files.

| ID | Caption | Alt text |
|---|---|---|
| HF-01 | Optional caption. Workup match explanation, captured with demo data. | Workup case-study cover with a close-up of a real demo match card showing its score, rule checks, and scoring breakdown. |
| SC-02 | The demo feed shows source labels, skill highlighting, and filters side by side. | Workup demo job feed with source filters, job cards, and highlighted skills. |
| SC-03 | The match card names an unavailable proposal count and shows the signals that contributed to its score. | Workup demo job detail with a match score, passed keyword checks, and an unknown proposal count. |
| SC-04 | The preview shows which demo jobs would match the alert before it is saved. | Workup alert editor with a seven-day preview for a sample TypeScript and Node.js alert. |
| SC-05 | The notifications settings surface lets users add channels and set delivery preferences. | Workup notifications settings with the add-channel form and delivery preferences. |
| SC-07 | The application toolkit shows the setup state when a drafting provider is unavailable. | Workup application toolkit with the Proposal tab selected and an AI setup notice. |
| SC-08 | The assistant entry screen displays a setup notice because AI is disabled in this demo instance. | Workup AI Chat entry screen with starter prompts and an AI provider setup notice. |
| SC-09 | The demo dataset does not meet the threshold for publishing market statistics. | Workup Insights view with hourly, fixed-budget, and skill-demand sections reporting insufficient data. |
| SC-10 | The sample workspace shows the team owner, seat controls, and a job shared to the team tracker. | Workup team workspace for Rivera Studio with an owner, seat controls, and a shared demo job. |

**Rules for whoever captures these**

1. Never fabricate a screenshot. If a surface cannot be reached, leave the placeholder out rather than mocking it up.
2. Capture from a **real, running instance** with a clean demo account. Use `DEMO_MODE=true` listings if the instance is not connected to live sources — they are labelled "Demo data" in the UI, which is itself part of the story.
3. Use invented but realistic profile data. Never show a real client name, email address, API key, webhook secret, invite link, or person's photograph.
4. Redact: the URL bar if it exposes a private host, the account e-mail in the sidebar, any token or one-time code, and any delivery URL in notification settings.
5. Capture at **1440 × 900** for wide UI shots, **390 × 844** for the mobile shot. Export at 2× where the site supports retina, then downscale to control file size.
6. Take the primary set in **light theme**; optionally re-take SC-01 and SC-03 in dark theme for a "theme support" pair.
7. Keep a fixed browser width and zoom (100%) across the set so the UI scale is consistent in the page layout.
8. File naming: `sc-01-dashboard.png`, `sc-02-job-feed.png`, and so on. Put the ID in the alt text or caption too, so a mismatch is obvious.

**Total: 12 catalogued, 10 placed in the article, 1 hero visual and 2 diagrams.** `case-study.md` already contains placeholders for SC-01 to SC-04, SC-06 to SC-10 and SC-12, plus HF-01, DI-01 and AR-01. SC-05 and SC-11 are optional alternates: add them only if the page has room, and keep every catalogued ID in the guide so captions and alt text stay consistent if they are swapped in.

---

## Priority order (if only four can be captured)

| Order | ID | Why it survives alone |
|---|---|---|
| 1 | SC-03 | It is the product's thesis: an explained match, with pass/fail/unknown checks and provenance in one view |
| 2 | SC-01 | Shows the product is a real workspace, not a landing-page concept |
| 3 | SC-07 | Proves the AI claim-check story visually |
| 4 | SC-06 | Proves the follow-through exists beyond discovery |

---

## SC-01 — Dashboard Overview

| | |
|---|---|
| **Section** | A. Project Overview (also usable in N) |
| **Interface** | `/app` — signed-in dashboard |
| **What to show** | The four stat cards (new matches, fresh listings, active applications, win rate), the "Latest matches" panel with score pills, the tracker-stage bars, and the "Get set up" checklist at partial progress |
| **Why it matters** | It is the first proof that Workup is an operating workspace. The checklist also shows onboarding is progressive, not a wall |
| **Caption** | The dashboard answers four questions at once — what is new, what is fresh, what is in progress, and what is converting — then shows the lists behind each number. |
| **Alt text** | Workup dashboard with four summary cards for new matches, fresh listings, active applications and win rate, above a list of latest matches with match scores and a job-tracker stage breakdown. |
| **Aspect ratio** | 16:10 (1440 × 900), full width |
| **Capture notes** | Seed at least 6 matches and 4 tracker items so no panel is empty. Avoid the "No matches yet" empty state here — it belongs in a support doc, not the case study. Collapse the setup checklist only if it distracts; at 3 of 5 complete it reinforces the story |

---

## SC-02 — Job Feed with Filters

| | |
|---|---|
| **Section** | F. Product Features, under “One feed, several sources, no duplicates.” H is an alternate placement. |
| **Interface** | `/app/jobs` — feed in "List" layout, filter sidebar open |
| **What to show** | Source badges, "Relevant to my skills" toggle on, active-filter chips, skill highlighting in one title, the Matched / All jobs / Saved tabs, and the source facets with counts |
| **Why it matters** | Demonstrates one deduplicated feed across sources with visible provenance — the core claim of section F.1 |
| **Caption** | One feed across every enabled source. Skills from the profile are highlighted, and duplicate listings are collapsed into a single card that names each source. |
| **Alt text** | Workup job feed showing listings from several freelance platforms with source labels, highlighted skill keywords, a visible filter sidebar and tabs for all jobs, matched jobs and saved jobs. |
| **Aspect ratio** | 16:10 (1440 × 900) |
| **Capture notes** | Ensure at least three different source badges are visible. Avoid the demo-data warning banner in the crop if possible — or keep it, if the instance is genuinely running demo mode; honesty beats polish |

---

## SC-03 — Job Detail with Match Explanation

| | |
|---|---|
| **Section** | F. Product Features (group 2/3), and the natural hero for the "how it works" argument |
| **Interface** | `/app/jobs/[id]` — a job matched by an alert |
| **What to show** | The title with highlighted skills, budget and type badges, the match card showing the weighted score, the pass / fail / unknown checks with their explanations, the confidence line, and the "Original post" provenance card with source and fetch time |
| **Why it matters** | This is the product's entire thesis in one screen: scored, explained, and honest about missing data. If a run has an "unknown" check visible, keep it — it is more persuasive than a perfect score |
| **Caption** | Every match carries its reasoning: which checks passed, which failed, which could not be verified, and how the score was assembled. |
| **Alt text** | Workup job detail page showing a match score with individual rule checks marked pass, fail and unknown, alongside the original listing source and fetch time. |
| **Aspect ratio** | 16:10, or 4:3 if cropped to the explanation card alone |
| **Capture notes** | Prefer a job with one unknown check and one failed-but-non-blocking check. Avoid a perfect 100 — it reads as a demo. Do not scroll past the explanation card |

---

## SC-04 — Alert Editor with Seven-Day Preview

| | |
|---|---|
| **Section** | F. Product Features, under “Matching and alerts that show their work.” |
| **Interface** | `/app/alerts/new` (rule filled in, preview run) |
| **What to show** | Rule fields with real values — keywords, excluded terms, rate floor, freshness, unknown-value policy — and the preview result ("N of M recent listings match") with a few example matches |
| **Why it matters** | Shows that an alert is a written brief you can test, not a keyword box. The unknown-value policy control is the differentiating detail |
| **Caption** | An alert is a set of explicit conditions, evaluated against the last seven days before you save it. You decide whether missing data passes or fails. |
| **Alt text** | Workup alert editor showing keyword, exclusion, rate and freshness rules with a live preview listing how many recent jobs the rule would have matched. |
| **Aspect ratio** | 16:10 or 3:2 |
| **Capture notes** | Do not show a preview of 0 matches. If the instance has few listings, choose a broad rule and note in the caption that the preview is over a small demo dataset |

---

## SC-05 — Notification Settings and Delivery History

| | |
|---|---|
| **Section** | F.5 Delivery that survives real life |
| **Interface** | `/app/settings/notifications` (channels + quiet hours + digest), optionally with `/app/automations` delivery log beside it as a composite |
| **What to show** | Two or three connected channels with type labels, quiet hours with a time zone, digest hour, and a delivery row with a status |
| **Why it matters** | Delivery engineering is invisible unless you show it. This is the screenshot that makes the Slack/webhook/quiet-hours claims concrete |
| **Caption** | Channels, quiet hours and digest timing in one place, with delivery attempts recorded so a failed send is visible rather than silent. |
| **Alt text** | Workup notification settings showing connected email and Slack channels, quiet-hours times in the user's time zone, a daily digest hour and recent delivery statuses. |
| **Aspect ratio** | 16:10 |
| **Capture notes** | Redact webhook URLs and any channel secret. Use "Email (test)" and "Slack — design studio" style labels, not real workspace names |

---

## SC-06 — Job Tracker Board

| | |
|---|---|
| **Section** | F.6 A tracker that produces evidence |
| **Interface** | `/app/pipeline` — board view |
| **What to show** | Four to six columns with cards, at least one reminder badge, one persona badge, one "Won" card with a value, and the stat row including win rate above the board |
| **Why it matters** | Proves the product continues past the application, and that outcomes produce a win rate rather than an opinion |
| **Caption** | Saved, drafting, applied, interviewing, won or lost — with notes, reminders, persona and recorded value attached to each job. |
| **Alt text** | Workup job tracker board with columns for each application stage, cards showing source, persona and reminder badges, and summary statistics including win rate above the board. |
| **Aspect ratio** | 16:10, wide (this is the one shot where a 21:9 crop can work) |
| **Capture notes** | Populate every visible column. A board with one card per column looks staged; three or four in one column looks used |

---

## SC-07 — Proposal Draft with Grounding Checks

| | |
|---|---|
| **Section** | F.7 Drafting grounded in real work, and J. AI & Automation |
| **Interface** | `/app/jobs/[id]` — apply toolkit, proposal tab, after generating a draft |
| **What to show** | The draft body, the claims list with their sources, the unmet-requirements line, and a warning of the form "‘12 years' isn't in your profile" |
| **Why it matters** | This is the difference between "we use AI" and "we check the AI". The warning is the most valuable pixel on the page |
| **Caption** | Drafts may only use your profile, persona and portfolio. Anything that cannot be traced back to your own material is flagged before you send it. |
| **Alt text** | Workup proposal draft panel showing generated text beside a list of claims with sources and a warning that a stated number does not appear in the user's profile. |
| **Aspect ratio** | 3:2 or 4:3 (panel-focused) |
| **Capture notes** | Requires a configured AI provider. If none is available, capture the honest "not configured" state instead and label it as such — never hand-write a plausible draft into the screenshot. Use a made-up client and project |

---

## SC-08 — AI Chat with Context Controls

| | |
|---|---|
| **Section** | J. AI & Automation |
| **Interface** | `/app/assistant` — a conversation with two context chips on |
| **What to show** | The conversation list, the context chips (profile, goals & tasks, pipeline, notes, memories), and a reply with a credit cost or "used: profile, pipeline" indicator |
| **Why it matters** | Shows the assistant is scoped and permissioned rather than omniscient — the difference between a workspace assistant and a generic chatbot |
| **Caption** | The assistant can only read what you switch on, and each reply shows which context it used. Memories are suggested, then saved, edited or dismissed by you. |
| **Alt text** | Workup AI chat showing a conversation with context chips for profile, goals and pipeline enabled, and a reply labelled with the context it used. |
| **Aspect ratio** | 16:10 |
| **Capture notes** | Use a neutral career question, not anything personal. Keep the credit counter visible if it is on screen — it reinforces cost transparency |

---

## SC-09 — Market Insights with Sample Sizes

| | |
|---|---|
| **Section** | L. Business Value (or F.8) |
| **Interface** | `/app/insights` (Pro plan) |
| **What to show** | Hourly and fixed rate percentiles with `n =`, the skill-demand bars with the source list, and the "not enough data" state if it is present anywhere |
| **Why it matters** | Demonstrates the product refuses to publish statistics it cannot support — a credibility signal competitors rarely show |
| **Caption** | Rate ranges and skill demand from collected listings, with demo and private data excluded and the sample size shown on every figure. |
| **Alt text** | Workup market insights page showing hourly and fixed rate percentiles with sample sizes, and a skill-demand list with percentages and job counts. |
| **Aspect ratio** | 16:10 |
| **Capture notes** | Requires a Pro account and enough collected listings to clear the minimum sample. If the instance shows "Not enough data", that is a valid and honest capture — caption it as the threshold behaviour |

---

## SC-10 — Shared Team Workspace

| | |
|---|---|
| **Section** | L. Business Value / F.8 |
| **Interface** | `/app/team` plus the share toggles on a persona or tracker item |
| **What to show** | Team members with roles, the seat count, pending invite state, and a "Shared" badge on a tracker card or persona |
| **Why it matters** | The agency story is a differentiator, and the per-item sharing control answers the obvious privacy objection |
| **Caption** | Sharing is per persona and per tracker item. Teammates can use a shared persona, but only its owner can edit it. |
| **Alt text** | Workup team page showing five seats including the owner, member roles, a pending invitation and shared-item indicators on a persona and a tracked job. |
| **Aspect ratio** | 16:10 |
| **Capture notes** | Invent names and use example.com addresses. Blur or replace invite links. Never show a real colleague's address |

---

## SC-11 — Chrome Extension Side Panel

| | |
|---|---|
| **Section** | I. Technology & Architecture (clients) |
| **Interface** | The MV3 side panel on a supported job page, after clicking Analyze |
| **What to show** | The extracted job title, the match result against a persona, and the two actions (save to tracker, draft proposal). Include the browser frame so it is obviously in-page |
| **Why it matters** | Proves the "no host permissions, user-initiated" claim in a way a paragraph cannot |
| **Caption** | The extension reads a page only when you click Analyze, and offers the same explanation, save and draft actions as the web app. |
| **Alt text** | Workup Chrome extension side panel open beside a freelance job listing, showing the analysed match score against a chosen persona with save and draft actions. |
| **Aspect ratio** | 16:10 (browser frame included) or 4:3 |
| **Capture notes** | The store build is not published; load it unpacked for the capture and say so in the caption if the page implies availability. Hide bookmarks and any personal browser chrome |

---

## SC-12 — Onboarding, Step Two

| | |
|---|---|
| **Section** | G. User Experience & Product Workflow |
| **Interface** | `/app/onboarding`, step 2 ("Your work") |
| **What to show** | The four-step progress bar, the "Skip setup" affordance, skill badges and rate floor/target fields |
| **Why it matters** | Shows setup is short, skippable and directly tied to matching quality — a common objection answered visually |
| **Caption** | Four skippable steps. Every step can be left, and the profile it builds is what matching and drafting actually use. |
| **Alt text** | Workup onboarding step two with a four-step progress indicator, a skip-setup link, skill badges and hourly rate floor and target fields. |
| **Aspect ratio** | 16:10 |
| **Capture notes** | Use a coherent persona (for example a front-end developer) rather than random skills, so the screenshot reads as a real person's setup |

---

## HF-01 — Hero Visual

| | |
|---|---|
| **Placement** | Directly under the case-study title, before Section A |
| **What it is** | The product itself, not a stock photo or an abstract illustration. Recommended: a tight crop of SC-03's match explanation at an angle, or the feed + job page as a two-panel composite on a neutral background |
| **Why** | The first screen must answer "what is this?" The explained match is the most distinctive thing the product does |
| **Caption** | None. The hero should not need one |
| **Alt text** | Workup match explanation showing individual job criteria marked as passed, failed or unknown beside a weighted match score |
| **Aspect ratio** | 16:9 for a full-width banner, or 3:2 for a two-column layout |
| **Capture notes** | Do not add drop shadows, floating browser mockups or invented UI. A clean crop of the real interface is more credible than a stylised one |

---

## DI-01 — Lead Decision Flow

| | |
|---|---|
| **Placement** | Section C (after the four problem statements) |
| **Type** | Simple linear diagram, six to eight boxes: Sources → Normalise → Deduplicate → Evaluate rules → Explain → Notify → Apply → Track |
| **What to show** | The pipeline as one direction of travel, with "Explain" visually emphasised, because that is where Workup differs |
| **Why** | Readers absorb the product's shape faster from a row of boxes than from a paragraph |
| **Caption** | Workup's pipeline, from collection to outcome. The explanation stage is the product's differentiator. |
| **Alt text** | Diagram of the Workup pipeline: sources, normalisation, deduplication, rule evaluation, explanation, notification, application and tracking. |
| **Aspect ratio** | 21:9 or 16:6, horizontal |
| **Build notes** | Monochrome plus one accent. No icons unless they are the product's own. Keep labels to two or three words |

---

## AR-01 — System Architecture

| | |
|---|---|
| **Placement** | Section I (Technology & Architecture) |
| **Type** | Layered diagram: clients (web, extension, desktop, mobile) → Next.js web tier with `/api/v1` → shared server services → PostgreSQL; with the worker process alongside, feeding ingestion, matching and the notification outbox |
| **What to show** | That every client talks to one versioned API, that business logic is shared, and that the worker shares the same services and database |
| **Why** | It supports the claim that the extension, desktop and mobile clients are not separate products, and that the API can be split out later |
| **Caption** | One API and one service layer behind four clients, with scheduling and delivery in a separate worker over the same database. |
| **Alt text** | Architecture diagram showing web, extension, desktop and mobile clients calling a shared versioned API, which uses shared services over PostgreSQL, with a worker process handling ingestion, matching and notification delivery. |
| **Aspect ratio** | 16:9 |
| **Build notes** | Do not name hosting providers, private endpoints, table names or internal hosts. Do not include queue services the product does not use — the point is that there is no Redis |

---

## Deliberately omitted

| Asset | Why it is not recommended |
|---|---|
| Customer logos or testimonial portraits | No real customers on record. Inventing them would undermine every other claim |
| "Before and after" performance chart | No measured baseline exists in the repository |
| Competitive comparison table graphic | The product documentation explicitly avoids superiority claims without evidence |
| Generic AI/robot illustration | Says nothing about this product specifically |
| Mobile app store mockup | The app is not published; a store badge would imply availability that does not exist |
| Additional feature screenshots (notes, calendar, Career Arc, courses) | Useful in documentation, but they dilute a case-study narrative that is already long. Use them in the product tour video instead |
