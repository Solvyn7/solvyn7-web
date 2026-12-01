# Publishing Metadata & Marketing Copy

For the Workup case study by Solvyn7. All copy is written to be published as-is; replace `{{BASE_URL}}` with the live origin (`https://useworkup.com` is named as the production origin in `docs/deploy-vercel.md` — confirm it before publishing).

---

## 1. Page identity

| Field | Value |
|---|---|
| **SEO page title** | Workup by Solvyn7 — a freelance lead inbox that explains every match |
| **Title length** | 68 characters (trim to "Workup: a freelance lead inbox that explains every match" at 58 if the CMS counts the company suffix) |
| **Meta description** | Workup brings freelance and contract listings from permitted sources into one deduplicated feed, scores each one against your rules, and shows exactly why it matched — including what the source never told us. |
| **Meta description length** | 197 characters (trim the last clause if the CMS enforces 160) |
| **Suggested URL slug** | `/case-studies/workup` |
| **Canonical URL** | `{{BASE_URL}}/case-studies/workup` |
| **Primary keyword** | freelance job matching tool |
| **Secondary keywords** | explained job matching; freelance job aggregator; contract job alerts; AI proposal writer for freelancers; freelance pipeline tracker; multi-source job feed; job alert automation |
| **Search intent served** | Commercial investigation — a freelancer comparing tools that filter and explain contract work |
| **Reading time** | About 11 minutes |

**Keyword guidance.** Use the primary phrase once in the H1 area, once in the first 100 words, and once in a subheading. Do not repeat it in every section; the secondary phrases belong naturally in the features, workflow and comparison paragraphs. No keyword lists, no city/agency stuffing.

---

## 2. Open Graph & social

| Field | Value |
|---|---|
| **OG title** | Workup: every freelance lead, scored and explained |
| **OG description** | One deduplicated feed across permitted job sources. Every match carries the rules it passed, the rules it failed, and how much the source actually told you. A case study by Solvyn7. |
| **OG type** | `article` |
| **OG image** | `sc-01-dashboard.png` or the HF-01 hero composite, 1200 × 630, with the product name bottom-left and no more than six words of overlay text |
| **OG image alt** | Workup dashboard showing match counts, latest scored listings and tracker stages |
| **Twitter/X card** | `summary_large_image` |
| **Twitter title** | Workup: every freelance lead, scored and explained |
| **Twitter description** | A freelance lead inbox where every match shows its reasoning — and admits what it could not verify. Case study by Solvyn7. |

### Social sharing summary (LinkedIn / general)

> Most freelance job tools give you volume. Workup gives you an argument.
>
> It pulls contract listings from sources whose terms permit it, merges duplicates, and scores every listing against rules you wrote. Each match shows the checks it passed, the ones it failed, and the ones the source made impossible to verify — with a confidence level built from that gap. From there, proposal drafts can only cite your own profile and portfolio, and a tracked pipeline tells you which sources actually pay.
>
> We wrote up how it works, what we chose not to build, and what is still waiting on someone else's API key.

### Short case study excerpt (for a listing page or newsletter)

> Workup is a freelance opportunity workspace built on one unfashionable idea: a lead inbox should be able to explain itself. It merges listings from permitted sources, scores them against explicit rules, and reports not just why a job matched but what the source never told it. This case study covers the product's reasoning, its architecture, the trade-offs behind its matching engine, and the features that are deliberately not finished yet.

### One-line teaser (for a homepage card)

> How we built a freelance lead inbox that argues its case — and says so when it cannot.

---

## 3. Product card

**Card title:** Workup

**Card subtitle:** Freelance leads, scored and explained

**Card description (short, 118 characters):**
> One deduplicated feed of freelance work. Every match scored, explained, and honest about the data it never received.

**Card description (longer, 240 characters):**
> Workup collects contract and freelance listings from permitted sources into one feed, evaluates each against your own rules, and shows the checks behind every match. Draft applications grounded in your real work, then track what actually converts.

**Card CTA:** Read the case study

---

## 4. Calls to action

Primary CTA, used three times in the case study and once in the closing band:

| Placement | Label | Target |
|---|---|---|
| Top of page (sticky or hero) | Start free | `/signup` |
| End of Section E | See how the matching works | `/how-it-works` |
| End of Section L | Compare plans | `/pricing` |
| Closing band | Start free — no card required | `/signup` |

Supporting CTA variants, if the page needs softer secondary actions:

- Explore the product → `/features`
- Read the data-source policy → `/about-data`
- Take the product tour → `/` (video section)
- See what is shipping → `/changelog`

**Rules for using these.** Every CTA must resolve to a real route in this application. Do not invent a trial URL, a demo-booking link or a pricing anchor that does not exist. If a CTA points at a feature gated by credentials (for example the AI draft), the destination should still work signed-out and explain the requirement, which the product already does.

---

## 5. Image alt texts

Reuse these verbatim for the corresponding assets:

| Asset | Alt text |
|---|---|
| HF-01 | Workup match explanation showing individual job criteria marked as passed, failed or unknown beside a weighted match score |
| SC-01 | Workup dashboard with four summary cards for new matches, fresh listings, active applications and win rate, above a list of latest matches with scores and a tracker stage breakdown |
| SC-02 | Workup job feed showing listings from several freelance platforms with source labels, highlighted skill keywords and a filter sidebar |
| SC-03 | Workup job page showing a match score with individual rule checks marked pass, fail and unknown, alongside the original listing source and fetch time |
| SC-04 | Workup alert editor with keyword, exclusion, rate and freshness rules and a live seven-day preview of matching jobs |
| SC-05 | Workup notification settings with connected email and Slack channels, quiet hours, digest hour and recent delivery statuses |
| SC-06 | Workup job tracker board with columns for each application stage and cards showing source, persona and reminder badges |
| SC-07 | Workup proposal draft panel with generated text, claims listed beside their sources, and a warning that a stated number is not in the profile |
| SC-08 | Workup AI chat with context chips for profile, goals and pipeline enabled, and a reply labelled with the context used |
| SC-09 | Workup market insights showing hourly and fixed rate percentiles with sample sizes and skill demand percentages |
| SC-10 | Workup team page showing five seats, member roles, a pending invite and shared-item indicators |
| SC-11 | Workup Chrome extension side panel beside a job listing, showing an analysed match against a persona |
| SC-12 | Workup onboarding step two with a four-step progress bar, skip link, skill badges and rate fields |
| DI-01 | Diagram of the Workup pipeline: sources, normalisation, deduplication, rule evaluation, explanation, notification, application and tracking |
| AR-01 | Architecture diagram of web, extension, desktop and mobile clients calling one shared API over PostgreSQL, with a worker handling ingestion, matching and delivery |

---

## 6. Structured data (optional)

If the site publishes Article schema, these are the accurate values:

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Workup: the freelance lead inbox that explains every match",
  "description": "A product case study of Workup, a freelance opportunity workspace with explainable job matching, grounded AI drafting and pipeline tracking.",
  "author": { "@type": "Organization", "name": "Solvyn7" },
  "publisher": { "@type": "Organization", "name": "Solvyn7" },
  "about": {
    "@type": "SoftwareApplication",
    "name": "Workup",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, Windows, Android, iOS"
  },
  "mainEntityOfPage": "{{BASE_URL}}/case-studies/workup"
}
```

Do not add `aggregateRating`, `review`, `offers` with invented prices, or `datePublished` values that misrepresent the work. Pricing, if marked up, must match `packages/core/src/plans.ts`: Free $0, Pro $9 monthly / $90 yearly, Unlimited $19 monthly / $190 yearly. App `operatingSystem` should only list platforms that are actually distributed — currently none are in a public store, so consider "Web" only.

---

## 7. Internal linking plan

| Anchor text | Target | Context |
|---|---|---|
| how the matching works | `/how-it-works` | Section E, after the five-part description |
| permitted sources and data policy | `/about-data` | Section F.1 or the evidence note |
| compare plans | `/pricing` | Section L, after the commercial model |
| the free rate calculator | `/tools` | Section G, discovery paragraph |
| product changelog | `/changelog` | Section M, roadmap paragraph |
| start free | `/signup` | Closing band |

---

## 8. Publishing checklist

- [ ] Confirm the live origin and replace every `{{BASE_URL}}`
- [ ] Confirm the product/company naming decision (see `case-study-review.md`, Q1)
- [ ] Capture SC-01 to SC-12 from a live instance; remove any placeholder without a real capture
- [ ] Add captions from `screenshot-guide.md`, not invented ones
- [ ] Reconcile the feature-status docs before linking to them from the case study
- [ ] Check the page renders with images disabled: every placeholder must resolve to a caption, not a broken image icon
- [ ] Publish the OG image at 1200 × 630 and verify the preview in a link unfurler
- [ ] Do not add a "trusted by" strip, testimonial or metric until real evidence exists
