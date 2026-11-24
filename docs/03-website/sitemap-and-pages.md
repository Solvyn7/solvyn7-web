# Website Sitemap and Page Specifications

Status: structure Confirmed by the owner's page list. Section contents Recommended.
Dummy content on any page must carry the placeholder flag. See [placeholder register](../10-project/placeholder-register.md).

## 1. Sitemap

```
/                      Home
/about                 About Us
/services              Services
/process               Process / How We Work
/pricing               Pricing (linked, noindex, omitted from XML sitemap)
/start                 Start a Project (intake form, Recommended addition)
/careers               Careers
/contact               Contact
/journal               News / Journal
/journal/[slug]        Article
/products              Products directory
/products/[slug]       Product detail
/products/[slug]/case-study   Case study (workup, leanloop, keelix)
/press                 Media kit (Recommended addition)
/privacy  /terms  /cookies     Legal
/coming-soon           Coming Soon
/404                   Not found
/admin/*               Private dashboard (noindex, auth)
```

## 2. Global rules

- Header: logo, Products, Services, Process, About, Journal, Contact, primary CTA "Start a project". Pricing is never in the header.
- Footer: products with endorsement line, company links, legal links, social links, newsletter form. Careers placement is Pending (Recommended: footer only).
- The shared shell lives in `app/(site)/layout.tsx`. Careers stays direct-URL only with intake disabled by default (D-036). The footer shows newsletter signup when configured.
- Every page: one H1, meta title and description, canonical URL, Open Graph image, skip link, keyboard focus states.
- Forms: server validation, spam protection, success and error states, consent text, no data stored without purpose.
- Performance and accessibility targets: see [testing](../09-delivery/testing-quality.md).
- Product status uses "Coming soon" and "Early access" (Confirmed).

## 3. Page specifications

### Home `/`
- Purpose: route to products, route to services. Prove we ship.
- Sections: hero ("We build products. Then we build yours."), product row (3 cards with status), what we do (services summary), how we work (4 steps), studio principles (4 values), journal highlights (when posts exist), final CTA, newsletter.
- UX: two clear paths above the fold, products first. No fake logos or counters.
- Functions: CTA tracking, newsletter signup.

### About `/about`
- Purpose: who we are, why, what we believe.
- Sections: story (honest, short), mission and vision, ten values, how products and services connect, team (founder now, placeholders for two future members flagged), contact CTA.
- Pending: founder name, title, bio, photo. No invented bios.

### Services `/services`
- Purpose: list what we build and who it fits. Generate leads.
- Services (Confirmed, no iOS): Brand identity, Product design, Web apps and sites, Android apps, Desktop apps, AI integrations and automation, Google Play launch, Payments and subscriptions. See [services](../06-business/services-and-pricing.md).
- Sections: intro, service cards, what you get (ownership, fixed price, weekly builds), proof (flagged placeholders), FAQ, CTA to `/start`.
- Note: no prices and no link to Pricing on this page.

### Process `/process`
- Purpose: reduce risk for buyers.
- Sections: five steps (Discover, Design, Build, Launch, Grow) with timeline ranges, what we need from you, what you receive, communication cadence, FAQ.

### Pricing `/pricing` (Confirmed: page exists, no links anywhere)
- Purpose: a shareable page for proposals and calls.
- Rules: no internal links to it, excluded from `sitemap.xml`, `noindex, nofollow`, excluded from search within the site, not in analytics funnels as a navigation step. Direct URL only. Pending: confirm noindex.
- Sections: four packages, inclusions, timeline, payment terms, what changes the price, FAQ, CTA to `/start`.
- Content: see [pricing](../06-business/services-and-pricing.md). All numbers Recommended until the owner approves.

### Start a Project `/start` (Recommended)
- Purpose: structured intake that creates an inquiry and optionally a booking.
- Fields: name, email, company, service type, budget range, timeline, description, links, consent.
- Result: record in dashboard, email to owner, auto-reply, booking link.

### Careers `/careers`
- Purpose: honest recruiting channel.
- Content: studio intro, how we work, current roles (or "No open roles right now"), general interest form with CV link or upload.
- Pending: open roles. Do not invent roles.

### Contact `/contact`
- Purpose: general, partnership, press and support inquiries.
- Sections: form with topic selector, direct email, booking link, response time promise (Recommended: one business day), social links.

### Journal `/journal` and `/journal/[slug]`
- Purpose: announcements, product updates, build notes, SEO.
- Features: categories (Announcements, Product updates, Engineering, Studio), reading time, author, share links, related posts, RSS (Recommended), newsletter CTA.
- Launch content: pending. Dummy posts flagged.

### Products `/products`
- Purpose: directory of all products.
- Card: logo, name, one-line description, status badge, link out.
- Filter: none at three products. Add status filter later (Future).

### Product detail `/products/[slug]`
- Sections: hero, problem, what it does, key features (true to the product site), status and early access form, link to the product domain, case study link, endorsement line.
- Data source: dashboard product record. See [portfolio](../05-products/portfolio.md).

### Case studies `/products/[slug]/case-study`
- Workup, LeanLoop, Keelix. Template in [case studies](../05-products/case-studies.md).
- Dummy content is flagged until real data exists.

### Legal `/privacy`, `/terms`, `/cookies`
- Drafts only, flagged for lawyer review. See [legal](../06-business/legal-requirements.md).

### 404
- Calm, light, playful copy. Links: Home, Products, Contact. Search box (Future).

### Coming Soon `/coming-soon`
- Use: launch gate for the whole site or any product. Content: logo, one line, email capture, social links. Controlled by a dashboard switch (Recommended).

### Press `/press` (Recommended)
- Logo downloads, boilerplate text, founder bio, product facts, contact. Facts only.
