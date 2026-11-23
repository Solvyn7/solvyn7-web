# SOLVYN7

> A product studio. We build and own our products, and we help other teams ship theirs.

**Status:** Phase 0, documentation only. No website code exists yet.
**Last updated:** 2026-11-19

## 1. Overview

SOLVYN7 is an independent technology company. It owns and operates its own software products and sells fixed-price build services. This repository holds the brand foundation, the website specification and the dashboard specification. Documentation is the source of truth. Code follows the docs.

## 2. Brand at a glance

| Item | Value | Status |
|---|---|---|
| Name | SOLVYN7 (all caps, with the 7) | Confirmed |
| Model | Product studio plus services | Confirmed |
| Brand relationship | Endorsed. Products lead, with an "A SOLVYN7 company" line | Confirmed |
| Mission | Build our own products and help other teams ship theirs | Confirmed |
| Vision | A known studio with several profitable products | Confirmed |
| Personality | Premium, playful, calm, bold | Confirmed |
| Voice | "We", US English, plain and precise | Confirmed |

Products: **Workup** is nearly built and prelaunch, with `useworkup.com` as its intended domain. **Keelix** and **LeanLoop** are being built, with domains undecided. The studio site will show "Coming soon" with early access.

## 3. Objectives

1. Route traffic to the products.
2. Generate qualified leads for fixed-price services.
3. Build credibility for a young studio through honest, specific content.
4. Prepare a private dashboard to run the company (two phases).

## 4. Main features (planned)

- Public website: Home, About, Services, Process, Careers, Contact, Journal, Products and case studies, legal pages, 404, Coming Soon.
- A Pricing page that exists but has no links pointing to it.
- A private admin dashboard. Phase 1 covers inquiries, content, products, media, newsletter list, careers and roles. Phase 2 adds analytics views, social, campaigns, bookings, reports and automation.

## 5. Project structure

```
solvyn7/
  README.md          This file
  CLAUDE.md          Instructions for Claude and other AI agents
  docs/
    00-index.md      Start here
    01-brand/        Strategy, architecture, voice, naming, domain registration
    02-audience/     Personas
    03-website/      Sitemap, page specs, content strategy, SEO
    04-design/       Design system and references
    05-products/     Portfolio, case studies
    06-business/     Services, pricing, marketing, KPIs, legal, operations
    07-dashboard/    Dashboard requirements and functional specs
    08-technical/    Architecture, data models, integrations, security, permissions
    09-delivery/     Roadmap, testing, deployment
    10-project/      Decisions log, open questions, placeholder register
  sample/            Design screenshots and light/dark studio wordmarks
```

## 6. Setup

There is nothing to install in Phase 0. Open the docs in any Markdown viewer.

When the scaffold starts, the recommended stack is (see `docs/08-technical/architecture.md`):

```bash
# Recommended, not yet confirmed
npx create-next-app@latest solvyn7-web --typescript --tailwind --eslint --app
```

Requirements: Node.js LTS, a MongoDB Atlas project, a Vercel account, a Resend account. Check each provider's current limits and pricing before you commit.

## 7. Development guidelines

- Read `CLAUDE.md` and `docs/00-index.md` before any task.
- Tag every statement in a doc as Confirmed, Recommended, Pending or Future.
- Mark all dummy content with the placeholder flag. See `docs/10-project/placeholder-register.md`.
- Update the decisions log in the same change as any decision.
- Do not start coding the website until the owner approves `docs/09-delivery/roadmap.md`.

## 8. Links

- Workup demo: https://workup123.vercel.app/
- Pricing structure reference: https://www.xermio.com/#pricing
- Services reference: https://www.xermio.com/#services
- Product domains: pending, see `docs/01-brand/domain-and-handles.md`
