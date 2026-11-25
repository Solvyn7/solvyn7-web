# Database and Data Models

Status: Recommended. MongoDB collections. All documents have `_id`, `createdAt`, `updatedAt`. Phase noted.

## Phase 1

**users**: email, name, passwordHash or auth provider id, role (`owner|admin|editor|viewer`), twoFactorEnabled, lastLoginAt, status.

**inquiries**: type (`contact|project|press|partnership`), name, email, company, service, budgetRange, timeline, message, sourcePage, status, assigneeId, notes[], consent{text, version, at}, spamScore.

**subscribers**: email, status (`pending|active|unsubscribed`), source, consent{text, at}, providerId.

**products**: name, slug, oneLiner, description, status, logoAssetId, screenshots[], features[], audience, productUrl, earlyAccessUrl, order, visible, isPlaceholder, caseStudyId.

**caseStudies**: productId, sections[{key, body, isPlaceholder}], published, publishedAt.

**posts**: title, slug, excerpt, body, coverAssetId, category, tags[], authorId, status (`draft|scheduled|published`), publishAt, seo{title, description}, versions[].

**jobs**: title, type, location, description, status.

**applications**: jobId (nullable for general interest), name, email, links[], fileAssetId, consent, status.

**mediaAssets**: filename, url, mimeType, size, width, height, alt, tags[], folder, uploadedBy.

**settings**: siteMode, contactEmail, socialUrls{}, seoDefaults{}, analyticsId, legalDates{}.

**activityLogs**: actorId, action, entityType, entityId, summary, ipHash, at.

## Phase 2

**bookings**: provider, externalId, inquiryId, startAt, endAt, status.
**campaigns**: name, goal, channel, start, end, budget, results[].
**socialAccounts**: platform, handle, tokenRef (encrypted), lastSyncAt.
**customers**: name, company, email, inquiryIds[], notes.
**projects**: customerId, package, price, milestones[], status.
**invoices**: projectId, number, amount, currency, status, dueAt. (Recorded only. No card or bank data.)
**kpiSnapshots**: date, metric, value, source.
**consentLogs**: subject, type, text version, at.

## Rules
- Never store card numbers, bank accounts or government IDs.
- Hash or encrypt secrets and tokens. Store references, not raw tokens, where possible.
- Index: inquiries(status, createdAt), posts(slug unique), products(slug unique), subscribers(email unique).
- Soft delete for inquiries and posts (Recommended), hard delete on privacy requests.
- Retention periods: Pending legal review.
