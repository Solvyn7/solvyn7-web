# Deployment and Maintenance

Status: Recommended.

## 1. Environments
Local, preview per pull request, production. Production deploys from `main` after checks pass.

## 2. Release steps
1. Merge to main with green checks. 2. Deploy preview and review. 3. Promote to production. 4. Smoke test: home, forms, admin login, sitemap. 5. Record the release in the changelog.

## 3. Rollback
Redeploy the previous build. Database changes use additive migrations where possible. Keep a rollback note per release.

## 4. Domain and DNS
See [domain and handles](../01-brand/domain-and-handles.md).

## 5. Monitoring
Uptime check on home and forms. Error tracking. Email alerts to the owner. Review monthly.

## 6. Backups
Scheduled database backups. Test a restore each quarter. Export key collections monthly (Recommended).

## 7. Maintenance rhythm
- Weekly: check inquiries, errors, uptime.
- Monthly: dependency updates, performance and SEO review, backup export.
- Quarterly: security review, permission review, restore test, docs review, legal page review.
- Yearly: domain and certificate renewals, provider plan and cost review.

## 8. Ownership
Owner holds registrar, hosting, database, email and analytics accounts. Document account locations in a password vault, not in the repo.
