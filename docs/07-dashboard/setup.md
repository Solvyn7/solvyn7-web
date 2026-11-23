# Dashboard setup and verification

## Environment

The dashboard is available at `/admin`. Use a MongoDB replica set, such as Atlas, so record and audit changes commit together. Set `MONGODB_URI`, an environment-specific `ADMIN_AUTH_URL`, and a separate random `ADMIN_AUTH_SECRET` of at least 32 characters. For local development, the auth URL can be HTTP on loopback. Hosted environments require HTTPS. Leave dashboard credentials scoped to the target Vercel environment.

Set `ADMIN_OWNER_EMAIL` in the local process or an ignored environment file. Run `npm run seed:owner` to generate a one-use invitation that expires in 48 hours. Open it privately to create a password, then finish authenticator setup. The script refuses to run after an Owner exists. Owners and Admins must complete authenticator enrollment before accessing dashboard data. Save the one-time recovery codes securely.

Seed the product records with `npm run seed:products`. In a dedicated local or preview database, set `ALLOW_DASHBOARD_DEMO_SEED=1` and run `npm run seed:dashboard-demo` for a flagged draft article and Workup case-study block. Both commands preserve existing records.

## Service setup

- Set a verified Resend sender and `INQUIRY_NOTIFICATION_EMAIL` to enable submission notices. The same sender can deliver dashboard invites. The Owner also has a manual private link when email is unavailable.
- Set `RESEND_CONTACTS_API_KEY` for manual newsletter contact sync. Configure a signed `contact.updated` webhook at `/api/webhooks/resend` and set `RESEND_WEBHOOK_SECRET` to mirror provider opt-outs. Provider sync preserves an existing opt-out.
- Set `BLOB_READ_WRITE_TOKEN` from a private Vercel Blob store. Media uploads accept PNG and JPEG. Restricted application attachments also accept PDF. The server checks size, declared type, and file signature and delivers files through an authorized download route. PDFs require a trusted source under this setup because there is no malware-scanning provider. Archiving removes dashboard visibility and retains the Blob for a later retention decision.
- Leave `SITE_MODE` unset for the dashboard-controlled switch. Explicit `SITE_MODE` overrides the database setting. Changes may take up to 15 seconds to reach every running instance.

## Access and verification

- The fixed role matrix is enforced on the server, including private previews, exports, and downloads. Viewers cannot access inquiry or application personal fields. Editors can edit their own draft posts. Owner-only account changes may suspend non-owner accounts and revoke their sessions.
- Setup, media, and webhook settings remain separate across preview and production. Local tests use a disposable replica set and mock provider delivery. Configure the hosted services before attempting live inbox, contact-sync, or Blob tests.
