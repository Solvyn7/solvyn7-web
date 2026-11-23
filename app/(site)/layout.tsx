import type { ReactNode } from "react";
import { AnalyticsPreferences } from "@/components/site/analytics-preferences";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { readSiteMode } from "@/lib/studio-settings";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const comingSoon = (await readSiteMode()) === "coming_soon";
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to main content
      </a>
      {!comingSoon && <SiteHeader />}
      {process.env.ENABLE_WEB_ANALYTICS === "1" && <AnalyticsPreferences />}
      <main id="main-content" tabIndex={-1} className="public-content">
        {children}
      </main>
      {!comingSoon && <SiteFooter />}
    </>
  );
}
