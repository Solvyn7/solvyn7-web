# SOLVYN7 manual setup

## Local website and dashboard

1. Install Git, Node.js 22.13 or newer, and npm. With access to the private repository, run:

   ```powershell
   git clone --branch phase-1c-staging https://github.com/Solvyn7/solvyn7-web.git
   cd solvyn7-web
   npm ci
   Copy-Item .env.example .env.local
   ```

   Use `cp .env.example .env.local` in Bash. If you already have a checkout, update the staging branch and keep your existing `.env.local`.

2. For the public UI alone, run `npm run dev` and open `http://localhost:3000`. To enable data-backed pages, forms, and dashboard writes, create a **separate development MongoDB replica set**. An Atlas development deployment works. Create a database user with read/write access to the development database, allow your current IP, and copy the connection URI with an explicit database name such as `solvyn7_dev`. A local MongoDB installation must be initialized as a replica set for transactions.
3. Put these values in `.env.local`. Run the generator twice and assign a different result to each secret.

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

   | Variable                 | Local value                                                |
   | ------------------------ | ---------------------------------------------------------- |
   | `MONGODB_URI`            | Development database URI                                   |
   | `ADMIN_AUTH_URL`         | `http://localhost:3000`                                    |
   | `ADMIN_AUTH_SECRET`      | First generated secret                                     |
   | `FORM_RATE_LIMIT_SECRET` | Second generated secret                                    |
   | `ADMIN_OWNER_EMAIL`      | Your Owner email, used by the seed command                 |
   | `SITE_URL`               | `http://localhost:3000` when testing generated email links |

4. Run `npm run seed:products`, then `npm run dev`. In another terminal in the same directory, run `npm run seed:owner`. Open the printed invitation privately within 48 hours, set a password, enroll an authenticator, and store the recovery codes securely. Always use the same hostname as `ADMIN_AUTH_URL`. The seed command refuses to create a second Owner.
5. To exercise real email delivery, add `RESEND_API_KEY`, a verified sender in `MAIL_FROM`, and a test recipient in `INQUIRY_NOTIFICATION_EMAIL`. Newsletter confirmation links generated with a localhost origin only work on your machine. To test uploads, set `BLOB_READ_WRITE_TOKEN` from a **private development** Vercel Blob store. Restart the dev server after changing variables.
6. Confirm an inquiry appears in the dashboard, the three products show **Coming soon**, and a signed-out browser is redirected from `/admin` to the sign-in page. If email or Blob is configured, verify delivery and upload/download using test data.

Keep credentials and invitations out of Git and chat. For automated checks, use a disposable test database where needed. Never pass production credentials to the test suite.

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Owner actions before production

- Supply lawyer-approved Privacy, Terms, and Cookie copy. Finalize service prices and terms. Supply missing content or record a written override by ID for each remaining [placeholder](docs/10-project/placeholder-register.md).
- Buy the domain and keep control of the registrar, GitHub, Vercel, MongoDB, mail, and monitoring accounts. Pick and fund plans where required. Follow the [deployment guide](DEPLOYMENT.md) to connect production and set up verified email, storage, Search Console, analytics, monitoring, and backups.
- Keep development, protected preview, and production credentials separate. Create a fresh production database and private store, then seed only the three products and the Owner account. Use the production seeding procedure in the deployment guide.
- Approve go-live after staging verification and the final QA pass. After the production smoke test, publish the Journal announcement and share it on your chosen channels.

The current release status and task owners are in the [implementation plan](IMPLEMENTATION_PLAN.md).

## Google Calendar intro calls

Create an appointment schedule on the studio’s Google Calendar. Use Pakistan time (Asia/Karachi) and set weekday starts at 6, 7, 8, and 9 p.m. For 30-minute calls, add four separate 30-minute availability periods each weekday so Calendar offers only those four starts. Enable calendar conflict checks and choose Google Meet if calls should use it.

Set `GOOGLE_CALENDAR_BOOKING_URL` to the schedule’s public booking link. To show the slot picker on the Contact page, also set `GOOGLE_CALENDAR_BOOKING_EMBED_URL` to the iframe `src` from Google Calendar’s inline booking page option. Set the variables before building or deploying. With neither value set, Contact accepts call requests by message.

[Create an appointment schedule](https://support.google.com/calendar/answer/10729749) · [Share or embed the booking page](https://support.google.com/calendar/answer/10733297)
