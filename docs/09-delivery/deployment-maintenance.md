# Deployment and Maintenance

Status: Recommended.

Use the [deployment guide](../../DEPLOYMENT.md) for Cloudflare Registrar, Vercel configuration, provider setup, and production release. Use [manual setup](../../MANUAL_SETUP.md) for the owner checklist and local setup.

## 1. Environments
Local, preview per pull request, production. Production deploys from `main` after checks pass.

### GitHub and Vercel setup

1. Use the private [Solvyn7/solvyn7-web](https://github.com/Solvyn7/solvyn7-web) repository. The owner chose no open-source license. Use pull requests into `main`, wait for the GitHub Actions `verify` check, and avoid force pushes or deleting the branch. Hosted enforcement is deferred on GitHub Free (D-038).
2. The GitHub repository is linked to [Vercel project solvyn7-web](https://vercel.com/adils-projects-039c0548/solvyn7-web) with `main` as its production branch. The checked-in `vercel.json` sets the framework and build commands.
3. Set Preview and Production environment variables separately. Use a dedicated preview MongoDB database and limited credentials when database-backed routes are ready.
4. Verify through a pull request that GitHub reports the check and Vercel provides a preview URL. Open that URL and confirm the expected commit and starter page.

Private repositories require a GitHub plan that supports protected branches. See [GitHub branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), [Vercel deployment environments](https://vercel.com/docs/deployments/environments), and [Vercel plan terms](https://vercel.com/legal/terms).

## 2. Release steps
1. Verify protected preview and collect owner go-live approval.
2. Merge the staging pull request to `main` after the required checks pass.
3. Confirm the Vercel production deployment and smoke-test the canonical domain, forms, admin sign-in, and sitemap.
4. Record the release commit and smoke-test results.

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
