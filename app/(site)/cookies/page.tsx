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
      policy="cookies"
      title="Cookie policy"
      description="Browser storage and analytics choices."
      sections={[
        [
          "Theme preference",
          "The site remembers your light, dark, or system theme preference in your browser.",
        ],
        [
          "Analytics preferences",
          "When optional analytics are enabled on the site, the preference control lets you allow or reject them. Your browser saves that choice and you can change it at the bottom of the site.",
        ],
        [
          "External booking",
          "If you open the Google Calendar booking page or load the inline calendar, you’re using Google’s service. It can use its own browser storage.",
        ],
      ]}
    />
  );
}
