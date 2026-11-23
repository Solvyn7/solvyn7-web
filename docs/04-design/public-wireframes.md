# Public Website Wireframes

**Recommended.** The blocks below are shown in reading and keyboard order. Each arrow represents the next block. Layout follows the [approved direction](visual-direction.md) and [page specifications](../03-website/sitemap-and-pages.md).

## Shared public shell

```text
[Skip to main content]
[Studio home link | Primary navigation | Theme switch | Start a project]
[Main: one page title, followed by page-specific sections]
[Footer: Products | Studio | Legal | Social | Newsletter where applicable]
```

Use a mobile disclosure for navigation. Major sections alternate surface palettes and secondary groups stay on their parent surface. Short utility pages may use one section. Place newsletter signup once per page. A route can use the newsletter in its body or the footer.

## Page layouts

### Home

`/`

[Hero and two paths] → [Product showcase] → [Services summary] → [Four-step process preview] → [Four studio principles] → [Journal highlights if published] → [Project CTA] → [Newsletter]

Products leads. Start a project remains visible above the fold on mobile.

### About

`/about`

[Studio story] → [Mission and vision] → [Products and services] → [Ten values] → [Founder and team] → [Contact CTA]

Use only verified team details on the public page.

### Services

`/services`

[Intro and Start CTA] → [Service categories] → [Ownership and delivery] → [Verified proof] → [FAQ] → [Start CTA]

Stack service cards on narrow screens. Offer Android in the mobile category. Pricing has no inbound links.

### Process

`/process`

[Overview] → [Discover → Design → Build → Launch → Grow] → [Inputs and deliverables] → [Communication cadence] → [FAQ] → [Start CTA]

Timeline reads top to bottom at every viewport.

### Pricing

`/pricing`

[Scope intro] → [Four package cards] → [Inclusions and timelines] → [Payment and scope terms] → [FAQ] → [Start CTA]

Direct URL only. On narrow screens, stack packages with consistent labels. Prices are provisional and indexing is pending.

### Start a Project

`/start`

[Intro] → [Name, email, company] → [Service, budget, timeline] → [Description and links] → [Consent] → [Submit] → [Result]

One column on mobile. After success, show acknowledgment and the booking action if configured.

### Careers

`/careers`

[Studio intro] → [Ways of working] → [Open roles or empty state] → [General interest form] → [Result]

Form includes CV link or optional upload as specified. Footer placement remains pending.

### Contact

`/contact`

[Contact intro] → [Topic and message form] → [Direct email, booking, social links] → [Result]

Wide: form beside contact details. Narrow: form first, contact details below.

### Journal

`/journal`

[Intro] → [Category links] → [Featured article if available] → [Recent articles] → [Newsletter]

One column on narrow screens. Entire title links to the article. Preserve applied filter and show an empty state.

### Article

`/journal/[slug]`

[Breadcrumb] → [Category, H1, author and reading time] → [Cover] → [Article body] → [Share] → [Related articles] → [Newsletter]

Reading column stays at 65 ch. Let headings and figures reflow.

### Products

`/products`

[Directory intro] → [Studio mark alongside three image-led product entries] → [Related studio CTA]

Use the shared showcase frame. Product links and visible status sit in the text next to each screenshot.

### Product detail

`/products/[slug]`

[Product identity and status] → [Screenshot] → [Problem and approach] → [Verified features] → [Early access and product URL] → [Case study and endorsement]

Hide unavailable destinations. Early access capture or destination follows each product's offer.

### Case study

`/products/[slug]/case-study`

[Product context] → [Problem] → [Approach] → [Solution] → [Build notes] → [Verified results] → [Lessons and next steps] → [Project CTA]

Staging can show flagged placeholder blocks. Omit unavailable proof on public pages unless approved.

### Press

`/press`

[Studio boilerplate] → [Verified founder and product facts] → [Asset downloads] → [Press contact]

Each download has a visible file label and format once available.

### Legal

`/privacy · /terms · /cookies`

[Policy title and status] → [Updated date] → [Contents] → [Policy body] → [Legal contact]

One readable column. Staging drafts carry the lawyer-review marker.

### 404

`unmatched route`

[Page title and short message] → [Home, Products, Contact]

Return a 404 status. Use clear link names and a single main landmark.

### Coming Soon

`/coming-soon`

[Wordmark] → [One-line message] → [Email capture] → [Social links]

Keep essential submission and privacy information in the compact shell.
