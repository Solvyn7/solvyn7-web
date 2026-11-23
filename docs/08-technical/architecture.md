# Technical Architecture

Status: **Recommended**, pending owner approval. Chosen to match the owner's MERN and Next.js experience and keep Phase 1 small.

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router), TypeScript strict | Public site and admin in one app |
| Styling | Tailwind CSS with design tokens | Shared tokens are in `app/globals.css`. The `section-alternate` class applies the opposite palette to a major section. |
| Database | MongoDB Atlas with Mongoose | Alternative: Postgres. Pending |
| Auth | Better Auth, invite-only email and password | MongoDB sessions with mandatory authenticator-app 2FA for Owner and Admin (D-041) |
| Validation | Zod | Shared client and server schemas |
| Email | Transactional provider (Resend, Postmark or similar) | Domain DNS required |
| Storage | Object storage for media (Vercel Blob, Cloudflare R2 or S3) | Verify cost |
| Hosting | Vercel | Verify plan limits, commercial use terms |
| Analytics | Privacy-friendly tool or GA4 plus Search Console | Consent rules apply |
| Monitoring | Error tracking and uptime check | Provider Pending |
| CI | GitHub Actions: lint, type check, test, build | |

Verify every provider's current pricing, limits and terms before commitment.

## 2. App structure (Recommended)
```
app/
  (site)/        public routes
  admin/         protected routes
  api/           route handlers (forms, webhooks)
components/      ui, site, admin
lib/             db, auth, email, validation, analytics
models/          Mongoose models
content/         static content where not in the database
tests/           unit, integration, e2e
```

## 3. Data flow
- Public pages read products and posts from the database, cached and revalidated on publish.
- Forms post to route handlers. Handlers validate, rate limit, store, notify.
- Admin actions call server actions or route handlers behind role checks and write the activity log.

## 4. Product sites
Each product keeps its own repo, domain and deploy. SOLVYN7 does not host product code. Product metrics flow in Phase 2 through APIs or manual entry (Pending).

## 5. Environments
Local, preview (per pull request), production. Separate databases and keys per environment. Secrets in provider environment settings.

## 6. Performance and scaling
Static and cached pages, image optimization, minimal client JavaScript, indexes on query fields. Expected load is low. Do not over-engineer.

## 7. Decision records
Record any stack change in [decisions log](../10-project/decisions-log.md).
