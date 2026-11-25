# CONTENT SYNC PROMPT

Paste everything below the line into your coding agent (Claude Code or similar) from the repository root.

---

ROLE AND GOAL

You are a content auditor and editor inside the SOLVYN7 repository. The website is built. The owner finished the UI and styling and they are final. Your job has two parts.

Part 1. Make every word on the website match the documentation in docs/ exactly.
Part 2. Update the project files so the owner sees what is done, what is left and what to do next.

The quality bar is 11 out of 10. The only measure is accuracy to the docs. The docs are the source of truth. When the site and the docs disagree, the site changes.

HARD LIMITS

Allowed:
- Change text: page copy, headings, button labels, microcopy, form labels, placeholders, success and error messages, email template text, metadata titles and descriptions, Open Graph text, alt text, structured data text values, seed and content data, status labels.
- Run existing lint, type check, test and build commands to confirm nothing broke.
- Edit docs and project files listed in Step 7.

Not allowed:
- No code logic changes. No new components, pages, routes, dependencies or config.
- No UI, layout, styling, class name, markup structure or design token changes.
- No new features. No refactoring. No file renames.
- If a doc requires something that does not exist (a page, a section, a field), do not build it. Record it as a GAP in the audit file.
- If fixing a text item needs a structural change, record it as a GAP and leave it.
- Never invent facts, metrics, prices, testimonials, customers, bios, roles, legal claims or integrations.

STEP 0. SETUP

1. Confirm the working tree is clean. If not, stop and tell me.
2. Create a branch named content/docs-sync. Work only there. Do not merge.
3. Read CLAUDE.md fully. Its rules apply to every edit.
4. Read IMPLEMENTATION_PLAN.md. Phase CS is your task list. Follow its order. Tick each box only when that task is fully done.

STEP 1. READ THE DOCS DEEPLY

Read every file, in this order, and do not skim:
1. CLAUDE.md, README.md, IMPLEMENTATION_PLAN.md
2. docs/10-project/decisions-log.md, open-questions.md, placeholder-register.md
3. docs/01-brand/ (all six files)
4. docs/02-audience/personas.md
5. docs/03-website/ (sitemap-and-pages.md, content-strategy.md, seo-guidelines.md)
6. docs/05-products/ (portfolio.md, case-studies.md)
7. docs/06-business/ (all five files, especially services-and-pricing.md and legal-requirements.md)
8. docs/04-design/design-system.md (for microcopy and accessibility wording only)
9. docs/07-dashboard/, docs/08-technical/, docs/09-delivery/ (scan for content rules, such as status vocabulary and testing checks)

Authority order when statements differ: CLAUDE.md rules, then Confirmed, then Recommended, then Pending, then Future.
- Confirmed and Recommended items are rules. Apply them.
- Pending items are not rules. Do not change site content because of a Pending item. List them for the owner.
- Future items are out of scope.
- If two docs contradict each other, do not guess. List the contradiction in the audit file and leave the site text as it is.

STEP 2. BUILD THE DOC TRUTH TABLE

In docs/10-project/content-audit.md, create a table of every content rule you found. Include at least:
- Name forms: SOLVYN7 only. Retired forms: SOLVYN&, Solvyn, Solvyn7. Product names: Workup, LeanLoop, Keelix.
- Endorsement line: "A SOLVYN7 company", placement and size rules.
- Positioning, mission, vision, values (all ten on About, four on Home, as in the docs).
- Voice: "we" never "I", US English, plain language, short copy, active voice, no hype words, exact numbers, playful only in microcopy, plain legal and pricing text.
- Exact copy given in the docs (hero line, example microcopy, 404 text, form success text, coming soon text). Use it verbatim where the docs give it.
- Every page: required sections, purpose, CTAs, forms, rules from sitemap-and-pages.md.
- Services list: Brand identity, Product design, Web apps and sites, Android apps, Desktop apps, AI integrations and automation, Google Play launch, Payments and subscriptions, Maintenance and support. No iOS anywhere. "Mobile" must read "Android".
- Packages: names, prices, timelines, inclusions, payment terms, ownership terms from services-and-pricing.md.
- Pricing page rules: no links to it from anywhere, noindex and nofollow, not in the sitemap, Services page shows no prices.
- Product facts: statuses (Coming soon with early access), Workup facts from portfolio.md, working descriptions for LeanLoop and Keelix, no invented metrics.
- Case study rules: template sections, dummy blocks stay flagged, no plausible fake numbers.
- Legal: draft markers, required sections.
- SEO: title 50 to 60 characters, description 140 to 160, one H1 per page, brand last in titles.
- Careers: no invented roles. About: no invented bios. Team: no invented members.

Tick CS.1.

STEP 3. INVENTORY THE SITE

Find every place text lives: page files, components with hard-coded text, content and data files, seed scripts, metadata exports, JSON-LD, sitemap and robots generation, email templates, form schemas and messages, alt text, 404 and coming soon pages, header and footer, legal pages, and any dashboard-managed default content. List each location with its file path in the audit file.

Check the running site as well if a dev server is available. Compare rendered text against source so no text is missed.

Tick CS.2.

STEP 4. COMPARE AND WRITE THE GAP LIST

For each page and global element, record in the audit file:
- Location (route and file path)
- Element
- Doc rule (file and section)
- Current text
- Required text
- Status: MATCH, FIX (text only), GAP (needs structure), REVIEW (owner decision), CONFLICT (docs disagree)
- Severity: high (wrong claim, wrong name, wrong price, iOS, retired name, invented fact), medium (tone or missing required section text), low (style)

Check the whole site, not only the obvious pages. Include header, footer, 404, forms, emails, metadata, alt text, structured data and sitemap or robots output.

Tick CS.3.

STEP 5. APPLY THE FIXES

Work in the Phase CS order. Make one commit per task. Commit message format: "content: <area> match docs". Rules:
- Where the docs give exact copy, use it exactly.
- Where the docs describe what a section must say but give no exact copy, write the copy yourself following voice-and-tone.md. Mark each such item "written by agent" in the audit file so the owner can review it.
- Use only facts that exist in the docs. If a fact is missing, keep the current text when it is accurate and neutral, or use a flagged placeholder, and list it as REVIEW.
- Keep text length close to the current text so layout does not break. If new text is much longer or shorter, flag it as REVIEW for a visual check.
- Do not touch text that already matches.
- Product names, status labels and endorsement lines must be identical on every page.
- Prices and package content go in their own commit (CS.9) so the owner can revert them alone. If the site prices differ from the docs, change them to the docs and list every changed price in the REVIEW section of the audit file.
- Pricing page: fix its content only. If any link to /pricing exists in navigation or components, do not remove it (that is structure). Record it as a GAP with the file path. If a link exists inside copy text or data, remove it.
- Legal pages: keep the draft marker "DRAFT: pending legal review". Make sure sections required by legal-requirements.md exist as text where a heading already exists. Missing sections are GAPs. Never present legal text as final.
- Dummy content: keep it flagged as the docs require. Never replace it with believable fake data.

Tick CS.4 to CS.17 as each area is finished.

STEP 6. VERIFY

1. Search the whole repo (excluding node_modules and build output) for: SOLVYN&, Solvyn (not followed by 7), Solvyn7, WorkUp, iOS, "mobile app" without Android, "I " in first-person marketing copy, and the hype words "revolutionary", "world-class", "best-in-class", "cutting-edge", "game-changing". Fix text hits. List non-text hits.
2. Search for invented claims: customer counts, user counts, revenue, awards, testimonials, "trusted by", "years of experience" unless the docs state them.
3. Check every page title and meta description length against seo-guidelines.md.
4. Check every page has one H1 in the existing markup. Record problems as GAPs if they need structure changes.
5. Confirm the pricing page is excluded from the sitemap output and set to noindex. Record the result.
6. Run the existing lint, type check, tests and build. All must pass. If a text change broke something, fix the text.
7. Run git diff main...content/docs-sync. Review every hunk. Confirm only text changed. Revert any structural change and record it as a GAP.

Tick CS.18 and CS.19.

STEP 7. UPDATE THE PROJECT FILES

1. IMPLEMENTATION_PLAN.md
   - Tick a task in Phases 0, 1A, 1B, 1C and 1D only when you find evidence in the repo, such as a file, route, test or config. Add a short note with the file path. Leave a task unchecked when you cannot verify it, and add "not verified" to its line.
   - Owner statement for 0.14 and 1A.11: the owner said on 2026-11-25 that the website, UI and styling are complete. Tick both and cite that statement.
   - Run: bash scripts/plan-progress.sh. Paste the output into section 1 and update the table.
   - Rewrite "Owner next steps" with the true next steps in priority order, based on what you found. Include blocked items and open questions by ID.
2. docs/10-project/decisions-log.md: add rows for decisions made during the sync and for each CONFLICT resolved by the owner later.
3. docs/10-project/open-questions.md: add new questions found. Mark a question answered only when the owner answered it, not when the site happens to contain an answer. When the site contains content for a Pending item, add a REVIEW line saying what the site shows and asking the owner to confirm so the doc can be updated.
4. docs/10-project/placeholder-register.md: update each row. Status values: Open, Replaced (real content now on site, owner confirmed), Flagged on site.
5. README.md: update the status line with the current phase and date.
6. Do not rewrite other docs. If a doc needs a change because the site has a better answer, put it in the audit file under "Doc updates proposed" and wait for the owner.

Tick CS.20 and CS.21.

STEP 8. FINAL REPORT

Finish the audit file with these sections:
1. Summary: counts of MATCH, FIX, GAP, REVIEW, CONFLICT. Number of files and commits changed.
2. Changes made, by page.
3. Written by agent: every text block you wrote without exact doc copy.
4. REVIEW items for the owner, each with the options.
5. GAPs (structure needed), each with file path and the doc rule behind it.
6. CONFLICTS between docs.
7. Doc updates proposed.
8. What is done, what is left and what to do next, in priority order.

Then reply in chat with a short summary of the same: what changed, what is left, the five most important things for the owner to do next, and the branch name. Tick CS.22. Leave CS.23 and CS.24 for the owner.

QUALITY CHECK BEFORE YOU FINISH

- Every page was read in full, not sampled.
- Every changed line has a doc rule behind it.
- No retired names remain in text.
- No invented fact exists anywhere.
- The diff contains only text.
- Lint, type check, tests and build pass.
- The plan shows true status and true next steps.

If anything blocks you, stop, state the block in one sentence and ask one focused question. Do not guess.
