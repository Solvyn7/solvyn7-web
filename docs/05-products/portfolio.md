# Product Portfolio

Confirmed: three products, none launched. The site shows "Coming soon" with early access. Product pages use dummy data where real data is missing. Every dummy value is flagged. See [placeholder register](../10-project/placeholder-register.md).

Descriptions below are working descriptions. The owner confirms or edits each before publishing.

## 1. Workup
- Status: Coming soon, early access (Confirmed). Demo: https://workup123.vercel.app/
- One line (from the product site): the freelance lead inbox that explains every match.
- What it does (from the demo site): brings freelance and contract listings from several sources into one feed, scores each against your skills and dealbreakers, shows why each matched, sends alerts, tracks a pipeline and drafts proposals from your own portfolio.
- Sources named on the demo: Hacker News, Himalayas, Remote OK, Upwork through its official API (setup required). Freelancer.com off by default.
- Plans on the demo: Free $0, Pro $9 per month, Unlimited $19 per month. Prices may change. Confirm before publishing.
- Other facts on the demo: Chrome extension, desktop app marked beta, mobile app marked soon.
- Audience: freelancers, indie developers, small agencies.
- Confirmed development status: nearly built, prelaunch. Intended domain: `useworkup.com`. Registration ownership is Pending.
- Fact check required: the demo site is live and accepts sign-up while the plan says not launched. Pending: confirm what the early access offer is.

## 2. LeanLoop
- Status: Coming soon, early access (Confirmed).
- Working description (Pending owner approval): an AI efficiency and agent optimization platform for developers and companies. Guiding idea: optimize cost per successful task, not cost per token.
- Audience: developers and companies running AI agents.
- Confirmed development status: building. Domain undecided.
- Features, screenshots, pricing: dummy until supplied.

## 3. Keelix
- Status: Coming soon, early access (Confirmed).
- Working description (Pending owner approval): AI security for apps built with AI builders and coding agents.
- Audience: builders shipping AI-generated apps.
- Confirmed development status: building. Domain undecided.
- Features, screenshots, pricing: dummy until supplied.

## 4. Product record fields (feeds the dashboard)
Name, slug, one-liner, description, status, logo, screenshots, features list, audience, product URL, early access URL, case study link, launch date (optional), order, visible flag, placeholder flag. See [data models](../08-technical/data-models.md).

## 5. Directory card rules
Logo, name, one-liner, status badge, link. No metrics until real. No user counts until real.

## 6. Dummy data policy
Dummy text starts with a visible marker in the dashboard (`[DUMMY]`) and sets `isPlaceholder: true`. Production build fails if a published page contains placeholder content unless the owner sets an explicit override.
