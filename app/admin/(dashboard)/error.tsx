"use client";

import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section className="grid gap-4">
      <h1 className="text-h2">The dashboard couldn’t load</h1>
      <p>
        Try again. If the issue continues, check the dashboard configuration.
      </p>
      <Button onClick={reset} className="w-fit">
        Try again
      </Button>
    </section>
  );
}
