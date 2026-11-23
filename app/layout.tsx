import type { Metadata } from "next";
import type { ReactNode } from "react";
import lightMark from "@/sample/Gemini_Generated_Image_docvk9docvk9docv.jpeg";
import darkMark from "@/sample/Gemini_Generated_Image_lpay3xlpay3xlpay.jpeg";
import { siteName } from "@/lib/seo";
import { readStudioSettings } from "@/lib/studio-settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { seoDefaults } = await readStudioSettings();
  return {
    title: seoDefaults?.title || siteName,
    description: seoDefaults?.description || undefined,
    icons: {
      icon: [
        { url: lightMark.src, type: "image/jpeg" },
        {
          url: darkMark.src,
          type: "image/jpeg",
          media: "(prefers-color-scheme: dark)",
        },
      ],
      apple: lightMark.src,
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
