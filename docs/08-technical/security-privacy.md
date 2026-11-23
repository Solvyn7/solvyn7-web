# Security and Privacy

Status: Recommended baseline. Not a certification. Do not claim compliance badges.

## 1. Security
- HTTPS everywhere, HSTS, secure headers (CSP, X-Content-Type-Options, Referrer-Policy, frame protection).
- Passwords hashed with a modern algorithm. 2FA for Owner and Admin.
- Server-side input validation. Parameterized queries via the ODM. Output encoding.
- Rate limits on forms and login. Spam protection on public forms.
- CSRF protection on state-changing requests. Secure, HTTP-only cookies.
- Secrets in environment variables only. Rotate on exposure.
- Role checks on every admin route and API. Default deny.
- File uploads: type and size allow list, random storage names, no execution.
- Dependency updates and audit in CI. Lockfile committed.
- Backups of the database with tested restore (Pending provider features).
- Activity log for admin changes.

## 2. Privacy
- Collect the minimum. State the purpose at the form.
- Consent text and time stored for newsletter and non-essential cookies.
- Cookie banner with accept, reject and settings, shown only if non-essential cookies exist. Pending tool choice.
- Data subject requests: access, correction, deletion. Process documented. Contact `legal@` (Pending).
- Processor list kept in sync with [integrations](integrations.md).
- No selling of data. No dark patterns.
- Retention schedule Pending legal review.

## 3. Incident response (Recommended)
Detect, contain, assess, notify as the law requires, fix, record, review. Keep a one-page runbook in the repo when the dashboard goes live.

## 4. Threat notes
Spam and credential stuffing on forms and login. Malicious file uploads on Careers. Account takeover of the owner account. Leaked API tokens for social integrations. Supply chain risk from dependencies.
