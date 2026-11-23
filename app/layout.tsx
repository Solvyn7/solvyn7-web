import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteName } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = { title: siteName };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
