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
      title="Terms and conditions"
      sections={[
        [
          "Website and inquiries",
          "The studio website describes our products and services. An inquiry starts a conversation about scope and availability.",
        ],
        [
          "Project work",
          "Individual projects will use a separate written agreement covering scope, price, ownership, payment, and delivery.",
        ],
        [
          "Items for legal review",
          "Confirm the operating entity, governing law, liability, intellectual property, and dispute terms before publishing a final policy.",
        ],
      ]}
    />
  );
}
