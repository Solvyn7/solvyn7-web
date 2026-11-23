import { LegalDraft } from "@/components/site/legal-draft";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Cookie Policy Draft | SOLVYN7",
  description:
    "Draft information about browser preferences and optional technologies on the SOLVYN7 site.",
  path: "/cookies",
  index: false,
});

export default function CookiesPage() {
  return (
    <LegalDraft
      title="Cookie policy"
      sections={[
        [
          "Theme preference",
          "Your browser keeps your light or dark theme selection in local storage.",
        ],
        [
          "Optional technologies",
          "The studio site does not currently load an optional analytics integration. Review hosted platform behavior and any future integrations before finalizing this policy.",
        ],
      ]}
    />
  );
}
