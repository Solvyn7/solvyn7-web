# Phase 1 Functional Specifications

Status: Recommended. Cross-refs: [data models](../08-technical/data-models.md), [permissions](../08-technical/admin-permissions.md).

## 1. Auth
- Invite-only email and password using Better Auth. Owners and Admins must complete authenticator-app 2FA before dashboard access. See [dashboard setup](setup.md).
- Session expiry, sign-out everywhere, rate-limited login, lockout after repeated failures.
- No public registration. Owner invites admin users by email.

## 2. Inquiries
- Sources: Contact form, Start a Project form, Press, Partnership topic.
- Fields shown: name, email, topic, service, budget range, message, source page, created time, status.
- Statuses: new, in progress, replied, qualified, won, lost, spam, archived.
- Actions: assign, add private note, change status, reply by email link, export CSV, delete (Owner and Admin).
- On submit: save record, notify owner by email, send an auto-reply, record consent.
- Spam: honeypot field, rate limit, optional bot challenge (Pending provider).

## 3. Products
- CRUD for the product record. Draft and published states.
- Status field uses the public vocabulary: coming_soon, early_access, live.
- Placeholder flag per product and per case study block. Publish warns when a flagged item is public.
- Reorder products. Preview before publish.

## 4. Journal
- Markdown editor, slug, excerpt, cover image, category, tags, author, SEO fields, scheduled publication, and authenticated draft preview.
- Versions: keep last 10 (Recommended).

## 5. Careers
- Role CRUD: title, type, location, description, status open or closed.
- Applications and general interest: name, email, links, optional file, consent, status.
- File upload limits: type and size checks, malware scan if available (Pending).

## 6. Newsletter
- Collect email, consent text, timestamp, source. Double opt-in (Recommended).
- Sync to the email provider. Unsubscribe handled by the provider and mirrored back.
- Export CSV.

## 7. Media library
- Upload, rename, tag, delete, copy URL. Image optimization on delivery.
- Folders: logos, product, journal, press, brand.

## 8. Settings
- Site mode: live, coming soon. Contact email, social URLs, default SEO text, analytics ID, legal page last-updated dates.

## 9. Activity log
- Record: actor, action, entity, before and after summary, time, IP hash (Recommended). Read-only. Retention Pending.

## 10. Notifications
- Email to owner on new inquiry, application and subscriber milestones (Pending). In-app notice list.

## 11. Acceptance baseline
Each module has: validation, empty state, error state, loading state, permission checks, audit log entry, tests. See [testing](../09-delivery/testing-quality.md).
