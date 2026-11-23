import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteName } from "@/lib/seo";
import { readStudioSettings } from "@/lib/studio-settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { seoDefaults } = await readStudioSettings();
  return {
    title: seoDefaults?.title || siteName,
    description: seoDefaults?.description || undefined,
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
