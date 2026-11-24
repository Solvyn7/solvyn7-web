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
      policy="privacy"
      title="Privacy policy"
      description="How the site handles information you share."
      sections={[
        [
          "Information you submit",
          "Project and contact forms collect contact details and the information you provide about your inquiry. Careers intake, when open, also collects a portfolio or CV link.",
        ],
        [
          "What we use it for",
          "We use those details to respond to inquiries, discuss project scope, or review applications. The newsletter uses the email address you supply to confirm and manage a subscription.",
        ],
        [
          "Site preferences and spam prevention",
          "Your theme is saved in your browser. We use short-lived submission counters to help prevent spam. Optional analytics preferences are described in the cookie policy.",
        ],
        [
          "Intro calls and privacy questions",
          "If you choose to use the Google Calendar booking flow, Google handles the appointment details. Contact the studio with questions about information you’ve shared.",
        ],
      ]}
    />
  );
}
