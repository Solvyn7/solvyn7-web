"use client";

import { useActionState } from "react";
import {
  subscribeToNewsletter,
  updateNewsletter,
} from "@/app/(site)/newsletter-actions";
import { Button } from "@/components/ui/button";
import { Checkbox, Input } from "@/components/ui/fields";
import type { FormResult } from "@/lib/forms";

const initialState: FormResult = { status: "idle" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(
    subscribeToNewsletter,
    initialState,
  );
  if (state.status === "success") return <p role="status">{state.message}</p>;

  return (
    <form action={action} className="grid max-w-reading gap-4">
      {state.message && <p role="alert">{state.message}</p>}
      <Input
        type="email"
        name="email"
        label="Email"
        autoComplete="email"
        required
        maxLength={254}
      />
      <Checkbox
        name="consent"
        label="I agree to receive occasional email updates from SOLVYN7."
        required
      />
      <div hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Button className="w-fit" type="submit" pending={pending}>
        {pending ? "Sending…" : "Subscribe"}
      </Button>
    </form>
  );
}

export function NewsletterConfirmation({
  mode,
  token,
}: {
  mode: "confirm" | "unsubscribe";
  token: string;
}) {
  const [state, action, pending] = useActionState(
    updateNewsletter.bind(null, mode),
    initialState,
  );
  if (state.status === "success") return <p role="status">{state.message}</p>;
  if (!token) return <p role="alert">This link is invalid or has expired.</p>;

  return (
    <form action={action} className="grid gap-4">
      {state.message && <p role="alert">{state.message}</p>}
      <input name="token" type="hidden" value={token} />
      <Button className="w-fit" type="submit" pending={pending}>
        {pending
          ? "Saving…"
          : mode === "confirm"
            ? "Confirm subscription"
            : "Unsubscribe"}
      </Button>
    </form>
  );
}
