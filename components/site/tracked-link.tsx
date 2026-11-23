"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import type { ComponentProps } from "react";
import { hasAnalyticsConsent } from "./analytics-preferences";

type TrackedLinkProps = Pick<
  ComponentProps<typeof Link>,
  "href" | "className" | "children"
> & {
  event: "Explore products" | "Start a project" | "See services";
  trackingEnabled: boolean;
};

export function TrackedLink({
  event,
  trackingEnabled,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={() => {
        if (trackingEnabled && hasAnalyticsConsent()) track(event);
      }}
    />
  );
}
