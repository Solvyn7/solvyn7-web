# Dashboard Requirements

Confirmed: a private admin dashboard, built in two phases. Advanced features go to Phase 2. Phase assignment below is Recommended, owner approves.

Legend for source: **Native** (built in our app), **Integration** (third-party, needs account), **API** (needs external API access, approval or paid plan). Check requirements in [integrations](../08-technical/integrations.md).

## 1. Phase 1 (Recommended scope)

| Module | Purpose | Source |
|---|---|---|
| Auth and admin users | Sign in, roles | Native |
| Inquiries | Contact and Start a Project submissions, status, notes | Native |
| Products | Manage product records shown on the site | Native |
| Journal | Create, edit, schedule posts | Native |
| Careers | Roles and general interest submissions | Native |
| Newsletter subscribers | Collect, export, sync to email provider | Native plus Integration |
| Media library | Upload logos, images, brand assets | Native plus storage provider |
| Settings | Site switches (Coming Soon mode), contact details, SEO defaults | Native |
| Activity log | Who changed what | Native |
| Analytics summary | Link-outs or embedded summary from analytics tool | Integration |
| Notifications | Email alerts for new inquiries | Native plus email provider |

## 2. Phase 2 (Recommended)

| Module | Purpose | Source |
|---|---|---|
| Website analytics and SEO | In-dashboard traffic, queries, performance | API (Search Console, analytics) |
| Users and visitors engagement | Funnel and event views | Integration |
| Social media | Post planning, profile stats | API (each platform, verify access and cost) |
| Product performance | Per-product metrics | Integration or API from each product |
| Marketing goals and campaigns | Goals, campaigns, results | Native |
| Calls and bookings | Calendar sync, appointments | Integration |
| Customers, orders and service pipeline | Leads to quotes to projects to invoices | Native |
| Email campaigns and workflows | Sequences, newsletters | Integration |
| Reports | Weekly and monthly summaries | Native |
| Automation | Triggers and actions | Native plus Integration |
| Granular permissions | Custom roles | Native |

## 3. Recommended additional modules
- **Service pipeline (CRM-lite):** lead, call, quote, won or lost, project. Phase 2.
- **Quote and proposal generator:** from package templates. Phase 2.
- **Project tracker:** client projects, milestones, payments due. Phase 2.
- **Testimonials manager:** permission status, publish control. Phase 2.
- **Roadmap and changelog manager:** feeds Journal. Phase 2.
- **Legal and compliance center:** policy versions, consent log. Phase 2.
- **Uptime and error monitoring view:** Phase 2 integration.
- **Backups and export:** Phase 1 minimum export of key collections.

## 4. Principles
Private by default. Least privilege. Every change logged. Mobile-friendly. Fast tables with search and filters. Export to CSV for core records.

## 5. Non-goals (Phase 1)
No billing engine, no full CRM, no social posting, no automated workflows, no public user accounts.
