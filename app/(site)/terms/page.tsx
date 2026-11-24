import { LegalDraft } from "@/components/site/legal-draft";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms Draft | SOLVYN7",
  description:
    "Draft outline of terms for the SOLVYN7 studio website and project inquiries.",
  path: "/terms",
  index: false,
});

export default function TermsPage() {
  return (
    <LegalDraft
      policy="terms"
      title="Terms and conditions"
      description="How the studio site and project inquiries work."
      sections={[
        [
          "Website and inquiries",
          "The studio site describes our products, services, and availability. Sending an inquiry or booking an intro call starts a conversation about scope and fit.",
        ],
        [
          "Project quotes",
          "The packages describe typical deliverables. We confirm the price, milestones, and boundaries of the work in a written quote for your project.",
        ],
        [
          "Project agreements",
          "A separate written agreement covers payment, delivery, ownership, and changes to the agreed scope.",
        ],
        [
          "Product availability",
          "Product pages show the current release status. Details for products in development can change as the work progresses.",
        ],
      ]}
    />
  );
}
