# Editorial Review & Publication Readiness

Reviewer role: senior product marketing director and editorial reviewer at an established technology company. Reviewed as (1) a potential customer seeing Workup for the first time, (2) a product designer or engineer assessing the claims, and (3) a business owner deciding whether to adopt it.

Files reviewed: `case-study.md`, `screenshot-guide.md`, `product-research.md`, `publishing-metadata.md`.

---

## 1. Verdict

The case study is **ready for human review, not yet ready to publish**. The narrative is sound, the claims are traceable to code, and the honesty framing is the strongest asset in the piece. Three things block publication: the company/product naming decision (Q1), screenshot capture, and four documentation inconsistencies in the repository that the article currently papers over (Q3–Q5).

**Overall quality:** strong on strategy and credibility; the weakest area is proof. A case study of a product with no customers cannot lean on outcomes, so it leans on mechanism — which it does well, but a reader will still ask "does it work in practice?" The only honest answers available are the verification record and the screenshots. Both need to be visible on the page.

---

## 2. What each perspective found

### A potential customer

- **Understood the product by the end of Section A.** The lead is concrete ("every match shows the rules it passed, the rules it failed, and how much the source actually told you"). Keep it exactly as is.
- **The word "workspace" appears early and risks reading as enterprise software.** Mitigated by the second paragraph, which is about mornings and tabs. Do not remove that paragraph.
- **Asked "what does it cost and can I try it?" before reaching Section L.** The CTA at the end of Section E and the pricing paragraph in L answer this, but a reader scanning will miss it. **Recommendation:** add a compact CTA row directly beneath the hero (Start free · See how it works · Pricing). No new copy needed; the links already exist.
- **Was persuaded by the honesty block in Section A.** Reading "no app-store distribution yet" early builds more trust than it costs in polish. Do not move it to the bottom.
- **The AI section was the most likely place to lose trust**, because every vendor claims grounding. The specific mechanism (fenced untrusted text, claim-to-source mapping, numeric comparison) is what made it credible. Keep the specifics.

### A product designer or engineer

- **The architecture section reads as engineering, not a technology list.** Counting route handlers and tables is a legitimate way to signal scale, provided the numbers stay current.
- **Two claims felt slightly ahead of the evidence and were softened:**
  - "Google and GitHub sign-in" — the code is real (`SocialSignIn` on the login page, `/api/v1/auth/{google,github}/*`), but `docs/FEATURES.md` still lists social login as *Later*. The article now says the buttons appear "where the server is configured for them", which is true either way.
  - The AI section now states plainly that live-model evaluation has not run against a funded key. This is the single most important caveat in the piece; do not let a marketing edit remove it.
- **Missing from the technology section:** how ingestion failure is isolated per source, and that source health is recorded and visible. It is in the product (admin source health, `ingestion_runs`, `source_state`) and is one of the more mature parts of the system. Optional addition if the article is ever expanded.
- **The "Challenges" section is the strongest evidence of judgement in the document.** The PGlite corruption incident in particular reads as a real engineering culture rather than a marketing claim. It was shortened but should not be cut.

### A business owner

- **The differentiation is clear but the value case is qualitative.** Section L says "the subscription pays for itself in one avoided low-value proposal" without a number, which is correct given no measured baseline exists. Do not add a percentage.
- **The pricing paragraph is the most fact-dense part of the article and the most likely to age badly.** It must be re-checked against `packages/core/src/plans.ts` immediately before publication.
- **The team section answers the obvious objection** (per-item sharing, owner-only editing). An agency buyer will look for that and find it.
- **One gap for this reader:** there is no statement of what data Workup stores or where it goes, beyond security mechanics. A one-line link to `/privacy` and `/about-data` near the pricing paragraph would close it. Recommended, not required.

---

## 3. Changes made in this review pass

| Change | Why |
|---|---|
| Rewrote the draft from 5,655 words to ~3,090, then tightened further | The first draft was more than double the brief's ceiling and repeated the same points in Sections A, E and L |
| Removed the "what is finished" status table and replaced it with three sentences | A table of caveats before the story starts made the opening defensive; the same information now sits after the product is introduced |
| Merged "Alerts as a written brief" into the matching section | Alerts are the input to matching; treating them separately repeated the same explanation twice |
| Cut the duplicate "Scores without reasons" and "follow-through" framing where it repeated Section F | Repetition across C, E and F was the main source of bloat |
| Softened the social sign-in claim to "where the server is configured for them" | Code and feature-status documentation disagree; the softer claim is true under both |
| Corrected the migration count from twenty to twenty-one | Counted in `packages/server/drizzle/` |
| Replaced "Agency" with "Unlimited" and updated prices to $9/$19 | `packages/core/src/plans.ts` names the third tier "Unlimited" at $19; `docs/pricing-strategy.md` is stale |
| Added explicit "not matched by AI", "no canned output", "heuristic, not a guarantee" statements | Prevents the AI section from over-claiming, which is the fastest way to lose a technical reader |
| Removed any implied breadth of source coverage | Source access is conditional; the article lists sources as adapters, not as guaranteed live coverage |
| Added the evidence note at the end | Gives a reader a way to check the work, and states that no metrics or testimonials were invented |

---

## 4. Claim audit

Every factual claim in `case-study.md`, with the evidence it rests on. "Verified" means confirmed in the repository during this review; "Doc" means it comes from the project's own records and was not independently re-run.

| Claim in the article | Evidence | Status |
|---|---|---|
| Sources: HN, Himalayas, Remote OK, We Work Remotely, Jobicy, Freelancer.com, Upwork, authorised LinkedIn | `packages/core/src/jobs.ts` (`JOB_PLATFORMS`), `packages/server/src/sources/`, `.env.example` source toggles | Verified |
| "Four sources verified against live public APIs" | `docs/progress.md`, 2026-11-16 (HN 26, Himalayas 100, Remote OK 6, Freelancer 99) | Doc, point-in-time |
| Cross-source deduplication | `dedupe_fingerprint` column, adapter tests | Verified |
| Score 0–100, weights 50/20/15/10/5, re-normalised | `packages/core/src/matching.ts` | Verified |
| Pass/fail/unknown, per-alert unknown policy, confidence from known/considered | `matching.ts` (`CheckStatus`, `unknownPolicy`, `confidence`) | Verified |
| Seven-day alert preview | `/api/v1/alerts/preview`, alert editor | Verified |
| Eight notification channel types | `CHANNEL_TYPES` in `packages/core/src/plans.ts` | Verified |
| Outbox, dedupe key, retries 1m/5m/30m/2h, dead-letter, hourly caps, quiet hours, digest | `docs/integrations.md`, `docs/progress.md`, notification services | Verified (code) / Doc (timings) |
| Tracker stages and win rate from decided applications only | `PIPELINE_STATUSES`, `pipeline.pipelineStats`, `apps/web/app/app/pipeline/page.tsx` | Verified |
| Grounding: fenced job text, claim sources, numeric/link/year/portfolio checks | `packages/server/src/ai/grounding.ts`, `prompts.ts` | Verified |
| Providers: Anthropic, Gemini, OpenRouter, OpenAI; personal key | `packages/server/src/ai/providers/`, `for-user.ts`, `personal_ai_providers` table | Verified |
| Credits reserved atomically and refunded | `AI_COSTS`, usage service, `docs/progress.md` | Verified |
| Live AI eval never run against a funded key | `docs/progress.md`, `docs/integrations.md` | Doc |
| 41 tables, 21 migrations | `schema.ts` (`pgTable` count), `drizzle/*.sql` count | Verified |
| ~125 API route handlers | `find apps/web/app/api -name route.ts` | Verified |
| Sessions: scrypt, SHA-256 token hashes, HttpOnly, SameSite=Lax, 30-day sliding | `docs/architecture.md`, auth service | Verified (code) / Doc |
| AES-256-GCM channel secrets with rotation | `docs/architecture.md`, `services/keyRotation.ts` | Verified |
| SSRF guard, HTTPS-only in production, no redirects | `docs/architecture.md`, `docs/integrations.md` | Verified / Doc |
| PGlite without Docker, one process per directory, lock file | `docs/architecture.md`, `docs/progress.md`, lock implementation | Verified / Doc |
| Accessibility: axe in both themes, extension panels, five mobile screens; no manual screen-reader pass | `docs/progress.md`, `docs/FEATURES.md` | Doc |
| Extension permissions `activeTab`, `scripting`, `storage`, `sidePanel` | `apps/extension/manifest`, requirements FR-X5 | Verified |
| Team: 5 seats, per-item sharing, owner-only persona edits, actor on status changes | `services/team.ts`, `docs/architecture.md` §4, `docs/progress.md` | Verified |
| Pricing Free / Pro $9 / Unlimited $19, yearly 90/190, 14-day trial | `packages/core/src/plans.ts`, `/pricing` page | Verified |
| Google/GitHub sign-in where configured | `components/google-signin.tsx`, login page, auth routes | Verified (code); conflicts with `FEATURES.md` |
| No auto-submission, no scraping, Fiverr impossible | `docs/requirements.md` §4, `docs/FEATURES.md` | Doc |

**Claims deliberately not made:** any percentage of time saved, win-rate improvement, customer count, revenue, market size, competitor ranking, uptime, latency figure, or "trusted by". None is supported by the repository.

---

## 5. Open questions — human decision required

**Q1. Company and product naming (blocking).** The repository contains no occurrence of "Solvyn7". The product is branded Workup throughout (`@workup/*`, `workup://`, `useworkup.com` in deployment docs). The article is titled "Workup — a product case study by Solvyn7".
*Decision needed:* is the site publishing "Workup by Solvyn7", or is Workup being renamed to Solvyn7 (in which case dozens of in-product strings and the package scope are now inconsistent), or is Solvyn7 the studio brand with Workup as its first product? The case study works for the first and third; it would need a sweep for the second.

**Q2. Production URL (blocking for CTAs).** `docs/deploy-vercel.md` names `https://useworkup.com` as the Workup production origin. This review did **not** verify that the domain serves this build. All CTAs are relative paths until confirmed.

**Q3. Pricing documentation drift.** `docs/pricing-strategy.md` (2026-11-17) states "current code: Free $0, Pro $15, Agency $49" and recommends Pro $9 / Max $19. `packages/core/src/plans.ts` implements Free / Pro $9 / Unlimited $19. The article follows the code. The strategy doc should be updated so a customer-facing page and an internal doc do not contradict each other.

**Q4. Feature-status documentation drift.** `docs/FEATURES.md` lists social sign-in as *Later* (it is implemented and surfaced), and lists the resume studio as *Pending* with mockup-style description (upload and per-job tailoring exist at `/app/studio`). Either the docs or the article will read as inaccurate to anyone who checks both. Update `FEATURES.md`.

**Q5. Live AI verification.** Prompt quality, refusal behaviour and grounding accuracy against a real model have never been measured: the one live attempt failed on account credit. The article says so. Before publishing, consider running `pnpm --filter @workup/server eval:ai` with a funded key so the AI section can be stated with confidence rather than caveated.

**Q6. Screenshot provenance.** The captures must come from a live instance. If any is taken with `DEMO_MODE=true`, say so in the caption rather than cropping the demo labels out.

---

## 6. Length

`case-study.md` is **3,090 words** including headings, table markup and screenshot placeholders, or roughly 3,000 of body prose — about 10% above the brief's 2,800 ceiling.

The overage is deliberate and defensible: the brief mandates fourteen sections, and the product has eight distinct feature groups plus architecture, AI and compliance detail that a buyer would otherwise have to take on trust. Sections C, F and K are the ones carrying that weight.

If the page must land at 2,800, these cuts cost the least:

1. Remove the A "state" paragraph (~75 words) — the same information is in the review docs, though it is the article's strongest trust signal.
2. Remove Section K's "An incident, kept visible" (~50) — good credibility, not essential to the argument.
3. Remove Section F's "Between applications" (~65) — notes, goals and calendar are also listed in Section M.
4. Drop the fourth problem in Section C (~40) — but it is the one that sets up the AI section.

Do **not** cut: the pricing paragraph, the AI limitations paragraph, the unknown-data section, or the evidence note. Those four are what separate this from a brochure.

---

## 7. Known inaccuracies and risks at the time of writing

| Item | Risk | Action |
|---|---|---|
| "Four sources verified against live public APIs" | Source availability and counts change | Phrase stays true as a historical fact; re-verify before publishing if the claim is important |
| 3,090-word count | Changes with any edit | Re-measure after the CTA row is added |
| Table/route counts (41, 21, 125) | Drift with each migration or route | Re-count in the same commit as publication if you want them exact forever, or drop the specific numbers |
| Pricing | Changeable | Re-check `plans.ts` before publishing |
| Feature states | Move quickly (a preview may ship) | Re-read Section A and M against `docs/FEATURES.md` |
| Live-model AI behaviour | Untested | Do not upgrade the caveat to a claim without running the eval |
| Team plan naming ("Unlimited", id `agency`) | UI labels still say Agency in places | Confirm which label the customer-facing site uses |

---

## 8. Pre-publication checklist

- [ ] Resolve Q1 (naming) and Q2 (URL)
- [ ] Add a CTA row beneath the hero: Start free · See how it works · Pricing
- [ ] Capture SC-01 to SC-12 per `screenshot-guide.md`; remove any placeholder without a real capture
- [ ] Redact account emails, webhook URLs, invite links and tokens in every capture
- [ ] Re-check prices, plan names and feature states against the code
- [ ] Update `docs/FEATURES.md` and `docs/pricing-strategy.md` (Q3, Q4)
- [ ] Run the live AI eval, or keep the limitation text unchanged (Q5)
- [ ] Publish the OG image at 1200 × 630 and test the link preview
- [ ] Read the page once with images disabled
- [ ] Confirm no "trusted by", testimonial, metric or logo strip has been added in the CMS

---

## 9. What this review did not do

- **No visual inspection.** The dev server started and returned HTTP 200, but the browser panel did not attach, so no page was viewed. Layout, spacing and screenshot composition are unverified.
- **No live third-party testing.** Upwork, LinkedIn feed, Stripe/Polar checkout, Telegram, WhatsApp, push services and the live AI provider were not exercised.
- **No test suite run.** The verification figures quoted (286 unit/integration tests, Playwright suites) come from the project's own progress records, not from a run performed here.
- **No legal or privacy review.** The article repeats security mechanics from the repository; it does not assess GDPR or contractual obligations.
