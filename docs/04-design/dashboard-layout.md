# Phase 1 Dashboard Layout

**Recommended.** Screen inventory follows the [Phase 1 requirements](../07-dashboard/requirements.md), [functional specifications](../07-dashboard/functional-specs.md), and [permission matrix](../08-technical/admin-permissions.md). Provider and authorization decisions remain tracked in those specs.

## Shared shell

```text
[Skip link]
[Header: studio mark | account menu | notification indicator when configured]
[Sidebar: allowed modules] [Main: breadcrumb | title | primary action]
                           [Search and filters]
                           [Table, editor, or settings form]
                           [Result count and pagination where needed]
```

Open authenticated sessions on an overview with permitted shortcuts, recent inquiries, and content drafts. On narrow screens, use a labeled navigation disclosure and stack page actions above screen content. Use one palette per workspace theme to keep dense tables consistent. Render only permitted navigation and controls. Enforce the same permissions on the server, including for exports and direct links.

## Screen inventory

| Screen | Layout and fields | Actions and states |
|---|---|---|
| Sign-in and invitations | Focused panel with an email field, the selected sign-in method, and a separate verification step when required | Sign in, verify, resend where supported, recover from expiration. Owner invites from the admin users screen. |
| Admin users | Name, email, role, invitation status, last sign-in | Owner can invite and manage roles. Protect the last Owner on the server. |
| Inquiries | Received, name, topic, service, budget, status, assignee. Detail has message, consent, and private notes. | Filter, open, assign, change status, reply, export, or delete where authorized. Mask sensitive fields for Viewers as defined by the permission spec. |
| Products | Name, slug, public status, publication state, order, updated date | Edit, reorder with keyboard-accessible controls, preview, publish. Surface placeholder warnings beside the publish action. |
| Case studies | Product, publication state, placeholder count, updated date. Editor follows the public case-study section order. | Preview, reorder blocks, flag placeholders, publish where authorized. |
| Journal | Title, author, category, state, publish date, updated date. Editor groups content, metadata, and scheduling. | Save draft, preview, schedule, publish based on permissions, and inspect versions. |
| Careers | Roles tab shows title, type, location, and status. Applications tab shows received, applicant, role or general interest, and status. | Manage roles and applications where authorized. Show upload status and preserve field values on failure. |
| Newsletter | Email, state, source, consent date, sync state | Filter by state, export where authorized, and show provider failure separately from an empty list. |
| Media | Thumbnail, name, alt text, folder or tags, file type, size | Upload, tag, rename, copy URL, and delete within permissions. Support list view and retry failed uploads. |
| Settings | Site mode, contact and social details, SEO defaults, analytics ID, and legal dates | Save by group. Confirm site-mode changes and show the current live state. |
| Activity log | Time, actor, action, record, summary | Read-only, with filters and permitted record links. |
| Analytics summary | Provider link or summary for authorized users | Show unavailable and unconfigured states separately. |
| Notifications | Recent notices with timestamp and linked record where authorized | Read the notice and open its record. Provider setup controls email delivery. |

## Table and editor behavior

- Label tables and use column headers. Sort through header buttons with an announced direction indicator. Use one named link per row to open the record.
- Keep filters in the URL where useful. Distinguish an empty collection, no matches, loading, stale data, and a failed request. Include a limited retry or reset action where appropriate.
- On narrow screens, keep the record identifier and status visible. Put lower-priority fields in the detail view or a labeled scroll region, with essential actions reachable by keyboard.
- Keep form labels and values after a validation failure. Announce asynchronous results. Confirm destructive actions with the record name and return focus to a sensible control after completion.
