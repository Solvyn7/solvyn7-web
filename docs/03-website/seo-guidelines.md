# SEO and Content Guidelines

## 1. Technical baseline (Recommended)
- Static generation or caching for public pages. Core Web Vitals in the good range. See [testing](../09-delivery/testing-quality.md).
- `sitemap.xml` and `robots.txt` generated. Pricing, admin and Coming Soon excluded.
- Canonical URLs, clean slugs, one H1 per page, logical heading order.
- Structured data: Organization, WebSite, Article, Product or SoftwareApplication where accurate, FAQ only if the page shows the FAQ. Validate with the provider's tools.
- Open Graph and Twitter card images per page.
- Image alt text, modern formats, explicit dimensions.
- 301 redirects when slugs change.

### Environment and route configuration

- Set `SITE_URL` to the canonical production origin when it is ready for indexing. With no origin, canonical links and absolute social image URLs are omitted, the starter requests no indexing, and the sitemap is empty. Vercel preview builds also request no indexing.
- `app/sitemap.ts` lists implemented, indexable public pages and visible products with approved copy. Admin and Coming Soon are omitted and disallowed in production robots rules.
- Provisional pricing stays unlinked, noindex, and off the sitemap (D-038). Keep the page crawlable if it later relies on a page-level `noindex` directive.
- Use `createPageMetadata` for titles, descriptions, canonicals, and Open Graph and Twitter metadata. Supply a page-specific image where available. The default card is served at `/social-image`. Use `JsonLd` to serialize verified structured data.

## 2. Meta rules
- Title: 50 to 60 characters, primary phrase first, brand last: "Fixed-Price Web and Android Development | SOLVYN7".
- Description: 140 to 160 characters, one promise, one action.

## 3. Keyword approach (Pending research)
Do keyword research with a real tool before choosing targets. Candidate themes: fixed-price software development, Android app development, web app development, AI integration services. Do not state search volumes without data.

## 4. Content rules
- Write for the reader first. Answer the question in the first paragraph.
- Link related pages. Link products to their sites and back.
- No keyword stuffing. No copied text.
- Update old posts instead of duplicating topics.

## 5. Measurement
Google Search Console from day one. Track impressions, clicks, indexed pages, top queries. Review monthly. See [KPIs](../06-business/analytics-and-kpis.md).

## 6. Product sites
Each product owns its SEO. The SOLVYN7 site does not compete for product keywords. It links to the product sites.
