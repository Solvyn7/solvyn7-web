# Integrations and Automation

Rule: never assume an integration is free, open or approved. Each row lists what to verify. Facts here describe typical requirements. Confirm against the provider's current documentation before building.

Type: **Native**, **Integration** (account, maybe paid), **API** (credentials, approval, quotas or paid tier possible).

| Need | Option (Pending choice) | Type | Verify before building |
|---|---|---|---|
| Booking and calendar | Cal.com, Calendly or Google Calendar API | Integration | Plan needed for webhooks and API, calendar permissions, team seats |
| Transactional email | Resend, Postmark, Brevo or similar | Integration | Domain verification (SPF, DKIM), sending limits, pricing |
| Newsletter and automated workflows | Same provider or a dedicated tool | Integration | Double opt-in support, automation features on the plan, export |
| Web analytics | Plausible, GA4 or Vercel Analytics | Integration | Consent needs, cost, data location |
| SEO data | Google Search Console API | API | Domain verification, OAuth setup, quotas |
| Performance | Core Web Vitals via analytics or monitoring tool | Integration | Cost, data retention |
| Error tracking and uptime | Sentry, uptime monitor | Integration | Free tier limits |
| LinkedIn | Company page API | API | Posting and analytics access usually need approved app or partner access. Verify |
| X | X API | API | Read and write access are tiered and can be paid. Verify current tiers |
| YouTube | YouTube Data API | API | OAuth, daily quota |
| GitHub | GitHub REST or GraphQL API | API | Token scopes, rate limits |
| Discord | Webhooks or bot | Integration | Server admin rights, bot permissions |
| Payments (for services, Phase 2) | Stripe or other | Integration | Availability for the business country, account verification |
| Forms spam protection | Turnstile, reCAPTCHA or hCaptcha | Integration | Privacy impact, consent |
| File storage | Vercel Blob, R2 or S3 | Integration | Cost, access control |
| Automation | In-app triggers, webhooks, optional Zapier or n8n | Integration | Plan limits, hosting for n8n |

## Principles
- Use official APIs only. No scraping.
- Store tokens encrypted. Request minimum scopes.
- Wrap each provider behind an internal interface so it can change.
- Log failures. Retry with backoff. Show status in the dashboard (Phase 2).
- List each provider as a processor in the [privacy policy](../06-business/legal-requirements.md).

## Phase mapping
Phase 1: email, newsletter sync, analytics, storage, spam protection, booking link (embed or link). Phase 2: Search Console, social APIs, calendar sync, payments records, automation.
