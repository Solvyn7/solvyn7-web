import { LegalDraft } from "@/components/site/legal-draft";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Draft | SOLVYN7",
  description:
    "Draft information about how the SOLVYN7 website handles form submissions and preferences.",
  path: "/privacy",
  index: false,
});

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Privacy policy"
      sections={[
        [
          "What we collect",
          "The project, contact, and careers forms collect the fields shown before submission. We use those details to respond to your request or review your interest.",
        ],
        [
          "Site preferences and spam prevention",
          "This site stores your theme choice in your browser. We use short-lived submission counters to limit spam.",
        ],
        [
          "Items for legal review",
          "Confirm the operating entity, retention periods, service providers, and the contact process for privacy requests before publishing a final policy.",
        ],
      ]}
    />
  );
}
