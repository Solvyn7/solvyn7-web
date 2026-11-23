# Deploy SOLVYN7 with Vercel and Cloudflare Registrar

The private GitHub repository is connected to the Vercel project `solvyn7-web`. Use `phase-1c-staging` for protected previews and `main` for production. Keep the preview protected while legal copy, content, and production services are being finalized. Verify the team is on a plan that permits commercial use, such as Pro. [Vercel deployment protection](https://vercel.com/docs/deployment-protection) · [Vercel plans](https://vercel.com/docs/plans)

## 1. Buy and connect the domain

1. In Cloudflare, go to **Domain Registration → Register Domains**, search for the studio domain, confirm the renewal price, and register it. Verify the registrant email. Keep the Cloudflare nameservers assigned by Registrar. [Cloudflare domain registration](https://developers.cloudflare.com/registrar/get-started/register-domain/)
2. In Vercel, open **solvyn7-web → Settings → Domains** and add the apex and `www` hostnames. Choose one canonical hostname, for example the apex, and configure the other to redirect to it. Do this at release time if adding the domain would expose the current production deployment.
3. In Cloudflare **DNS → Records**, enter the exact A, CNAME, or verification TXT records shown by Vercel for those hostnames. Set the web records to **DNS only** while verifying. Remove conflicting records for the same hostnames only after checking what they serve. Leave unrelated email records in place.
4. Wait for Vercel to show valid DNS and an issued TLS certificate. Confirm both hostnames resolve and the preferred origin responds over HTTPS. Use that preferred origin for both production `SITE_URL` and `ADMIN_AUTH_URL`, with no path. [Vercel custom domain setup](https://vercel.com/docs/domains/set-up-custom-domain)

## 2. Provision the services

- **MongoDB Atlas:** Create a production replica set, a dedicated database such as `solvyn7_prod`, and an app user scoped to that database. Configure Atlas Network Access for your Vercel deployment’s egress and the trusted workstation used for seeding. Check your Vercel project’s egress capabilities before choosing the access rules. Use a separate replica set or database and user for protected Preview. [Atlas connection setup](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/)
- **Resend:** Add a sending domain such as `mail.your-domain.example`. In Cloudflare DNS, add the exact SPF and DKIM records Resend provides, plus any required return-path records. Keep a single SPF policy per hostname. Configure DMARC for the chosen sending domain or align with its parent policy. Verify the domain in Resend and send a test message before relying on it. Set `MAIL_FROM` to a verified sender and use a monitored mailbox for `INQUIRY_NOTIFICATION_EMAIL`. Resend sending does not provision that mailbox. [Resend sending domains](https://resend.com/docs/dashboard/domains/introduction)
- **Vercel Blob:** Create a **private** Blob store for production. Scope its `BLOB_READ_WRITE_TOKEN` to Production. Use a separate store for Preview uploads. [Vercel private Blob storage](https://vercel.com/docs/vercel-blob/private-storage)
- **Optional Resend contacts sync:** Use a separate key for `RESEND_CONTACTS_API_KEY` with Contacts API access. Create a signed `contact.updated` webhook for `https://<canonical-host>/api/webhooks/resend` and copy its signing secret to `RESEND_WEBHOOK_SECRET`. Verify an opt-out on a test contact. Keep live webhooks pointed at the production domain.

## 3. Set environment variables and seed

In **Vercel → Settings → Environment Variables**, scope each value to the correct environment and redeploy after changes. The variable names are listed in [`.env.example`](.env.example). Use different random secrets and service credentials for Preview and Production.

| Variables                                                   | Production configuration                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `MONGODB_URI`                                               | Atlas URI that names the production database                                          |
| `SITE_URL`, `ADMIN_AUTH_URL`                                | Canonical HTTPS origin                                                                |
| `FORM_RATE_LIMIT_SECRET`, `ADMIN_AUTH_SECRET`               | Two independent random secrets, at least 32 characters each                           |
| `RESEND_API_KEY`, `MAIL_FROM`, `INQUIRY_NOTIFICATION_EMAIL` | Verified sending settings and monitored recipient                                     |
| `BLOB_READ_WRITE_TOKEN`                                     | Production private store token                                                        |
| `SITE_MODE`                                                 | Omit for dashboard control, or set `coming_soon` to force the holding page            |
| `CAREERS_INTAKE_ENABLED`                                    | `0` until hiring is approved                                                          |
| `ENABLE_WEB_ANALYTICS`                                      | `1` only after Web Analytics is enabled in Vercel and analytics use has been approved |
| `ENABLE_WEB_ANALYTICS_CUSTOM_EVENTS`                        | `0` unless enabled on a supported plan                                                |

For protected Preview, use its branch URL for `ADMIN_AUTH_URL` and, when testing links, `SITE_URL`. Set Preview secrets, DB, and Blob separately. Browse the preview from that same URL when redeeming Owner invites.

Run the following from the repository against the intended environment. Store the three explicit values below in an ignored `.env.production.seed` file on a trusted workstation. Substitute the production credentials and confirmed Owner email. Prefer a shell with no existing seed variables, because shell variables take precedence over the file.

```dotenv
MONGODB_URI=<production-database-uri>
ADMIN_AUTH_URL=https://<canonical-host>
ADMIN_OWNER_EMAIL=<owner-email>
```

```powershell
node --env-file=.env.production.seed scripts/seed-products.mjs
node --env-file=.env.production.seed scripts/seed-owner.mjs
```

Run the same commands with a different ignored file for Preview if needed. Product seeding preserves existing records. Review the three existing product records if the target database is already populated. Redeem the single-use Owner invite privately on the matching origin and save the authenticator recovery codes. Keep demo seed data out of production. Remove the temporary seed file from the workstation after use.

## 4. Verify on protected preview and plan recovery

- Test Contact and Start a Project, the notification inbox, newsletter confirmation and unsubscribe, the Owner invitation and 2FA, authorized media upload/download, and anonymous dashboard redirects. Use synthetic test data. Verify the three products show **Coming soon**, Careers intake stays off, and production pricing is unavailable. Check the review items in [testing-quality.md](docs/09-delivery/testing-quality.md).
- Choose an uptime monitor and error-alert route. Configure a production HTTPS homepage check and alerts to a monitored address. Use tagged test requests or a protected preview for form monitoring so routine checks do not create real inquiries. Trigger and acknowledge a test alert.
- Enable Atlas backups or schedule an encrypted MongoDB Database Tools backup if the selected tier needs it. Record cadence, retention, ownership, and storage access. Restore into a separate cluster or database, verify the records and indexes, and record the date and result. A DB snapshot does not contain Blob files. Keep a separate encrypted copy of private files and test recovery with their database references. [Atlas backup and restore](https://www.mongodb.com/docs/atlas/backup-restore-cluster/)

## 5. Release, smoke test, and index

1. Obtain approved legal copy, final pricing and placeholder decisions, and written go-live approval. Confirm the app has production configuration and the protected preview passes validation. Use a pull request from staging into `main`, wait for the GitHub `verify` check, and merge after approval. Confirm that Vercel deploys that commit to Production.
2. Check the canonical hostname, redirect from the alternate hostname, home, all three products, legal pages, Contact and Start a Project, newsletter, and dashboard sign-in. Verify a test inquiry reaches the dashboard and inbox. Confirm `/pricing` returns 404, `/admin` requires sign-in, and `/sitemap.xml` excludes both paths.
3. When the full site is public, add a **Domain** property in Google Search Console, add its verification TXT record in Cloudflare, verify ownership, and submit the canonical `/sitemap.xml`. Confirm the sitemap contains the live domain. Enable Vercel Web Analytics on the project when approved, accept analytics in a test browser, and verify a visit appears. Test rejection in a fresh session. [Search Console ownership](https://support.google.com/webmasters/answer/9008080) · [Vercel Web Analytics](https://vercel.com/docs/analytics/quickstart)
4. Record the deployed commit, smoke-test results, alert test, and backup restore evidence. Publish the owner-approved launch post and share it.

If the smoke test fails, roll back to the previous known-good Vercel Production deployment and verify the canonical hostname again. If no suitable deployment exists, protect access while investigating. Deployment rollback does not restore MongoDB records or Blob files. Recover data separately using the tested backups and avoid restoring over a live database without a recovery plan.
