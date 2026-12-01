export const workupCaseStudy = {
  path: "/products/workup/case-study",
  headline: "The freelance lead inbox that explains every match.",
  description:
    "Workup brings freelance and contract listings from permitted sources into one feed, scores them against your rules, and shows what each source actually told you.",
  socialTitle: "Workup: every freelance lead, scored and explained",
  updatedOn: "2026-12-01",
  tags: ["workup", "freelancetools", "productdesign", "ai", "jobalert"],
  sections: [
    {
      id: "the-problem",
      title: "Which leads are worth pursuing?",
      paragraphs: [
        "A freelancer can spend the first part of the day reopening the same job boards, comparing duplicate posts, and reading listings that omit a rate or a requirement. A small agency faces the same problem across several people, with the added risk of reviewing or applying to the same lead twice.",
        "We built Workup around the decision that comes before an application. A useful inbox should show why a lead deserves attention, which preferences it misses, and where the source leaves a question unanswered.",
      ],
      image: {
        file: "sc-01-dashboard.png",
        width: 1440,
        height: 900,
        alt: "Workup demo dashboard with recent matches, summary cards, and a tracker stage breakdown",
        caption:
          "A demo account showing scored listings and application stages.",
      },
    },
    {
      id: "the-feed",
      title: "One feed with the original source attached",
      paragraphs: [
        "Workup normalizes freelance and contract listings from permitted sources, groups duplicate posts, and keeps the original listing link and fetch time. A single lead can carry several source references, so the freelancer can check where it came from before acting.",
        "Source access shapes what can appear in the feed. Upwork requires approval, and LinkedIn requires an authorized feed. The captures here use demo listings.",
      ],
      image: {
        file: "di-01-lead-decision-flow.png",
        width: 1600,
        height: 600,
        alt: "Workup workflow from source collection and deduplication through matching, notification, application, and tracking",
        caption:
          "Each listing passes through the same workflow before it reaches the tracker.",
      },
    },
    {
      id: "explained-matching",
      title: "A score you can trace back to your rules",
      paragraphs: [
        "Keywords, exclusions, rate, and freshness are evaluated as explicit rules. The match detail shows which checks passed, which failed, and which the listing could not answer. Weighted checks contribute to the score, while confidence reflects how much of the relevant data was available.",
        "An unpublished proposal count illustrates the design choice. Treating the missing number as a failure would discard otherwise useful leads. Workup records it as unknown and lets each alert decide how to handle missing information. Deterministic rules make that behavior testable and give the user a setting they can change when a match feels wrong.",
      ],
      image: {
        file: "sc-03-match-explanation.png",
        width: 1440,
        height: 900,
        alt: "Workup demo job detail with a match score, passed keyword checks, and an unknown proposal count",
        caption:
          "The match card names an unavailable proposal count and shows the signals that contributed to its score.",
      },
    },
    {
      id: "alerts",
      title: "Preview an alert before turning it on",
      paragraphs: [
        "A seven-day preview shows which recent listings would have matched while the user edits the alert. It makes broad keywords and overly strict exclusions visible before a rule starts generating notifications.",
        "Quiet hours and digests give users control over delivery. A PostgreSQL outbox records delivery attempts and supports bounded retries. Live delivery depends on the channel and its provider configuration.",
      ],
      image: {
        file: "sc-04-alert-preview.png",
        width: 1440,
        height: 900,
        alt: "Workup alert editor with a seven-day preview for a sample TypeScript and Node.js alert",
        caption:
          "The preview shows which demo jobs would match the alert before it is saved.",
      },
    },
    {
      id: "application-workflow",
      title: "Carry the decision through to an application",
      paragraphs: [
        "A lead can move from the feed into a tracker with stages, notes, reminders, and outcomes. Keeping the source and persona with the application lets freelancers review where their opportunities came from. Small teams can choose which personas and tracker items to share.",
        "With an AI provider configured, the application toolkit uses the freelancer’s profile and portfolio to draft proposals. Draft claims point back to source material, and checks flag unsupported numbers, links, and references. The freelancer reviews the draft and submits the application themselves.",
      ],
      image: {
        file: "sc-06-tracker.png",
        width: 1440,
        height: 900,
        alt: "Workup demo tracker board with application stages and cards for sample listings",
        caption:
          "The tracker keeps demo opportunities visible as they move through application stages.",
      },
    },
    {
      id: "the-build",
      title: "One API for the workspace and its clients",
      paragraphs: [
        "The TypeScript monorepo uses Next.js, React, and PostgreSQL. The web app, Chrome extension, desktop client, and mobile build use a shared API. A background worker handles ingestion, alert evaluation, and notification delivery using the same services and database as the web tier.",
        "The worker claims scheduled rows in PostgreSQL and uses a transactional outbox to keep delivery work tied to committed events. Keeping scheduling and delivery state in one database avoided a separate queue service for the initial build.",
      ],
      image: {
        file: "ar-01-system-architecture.png",
        width: 1600,
        height: 900,
        alt: "Workup clients sharing an API and PostgreSQL with a background worker for ingestion, matching, and delivery",
        caption:
          "The web tier and background worker share services and a PostgreSQL database.",
      },
    },
    {
      id: "launch",
      title: "Where Workup stands before launch",
      paragraphs: [
        "The build covers the core workflow from feed and explained matching through alert previews, application tracking, and team sharing. AI drafting requires a configured provider. Live source coverage, billing, some notification channels, and client distribution still depend on approvals or production setup.",
        "The first release is designed to help freelancers make a smaller, better-informed shortlist. Post-launch evidence will show how well that workflow holds up with live sources and real applications.",
      ],
    },
  ],
} as const;
