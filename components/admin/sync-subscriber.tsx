"use client";

import { useActionState } from "react";
import { syncSubscriber } from "@/app/admin/subscriber-actions";
import { Button } from "@/components/ui/button";

export function SyncSubscriber({ id }: { id: string }) {
  const [state, action, pending] = useActionState(
    syncSubscriber.bind(null, id),
    {},
  );
  return (
    <form action={action} className="grid gap-1">
      <Button variant="secondary" type="submit" pending={pending}>
        {pending ? "Syncing…" : "Sync contact"}
      </Button>
      {state.message && (
        <p role={state.success ? "status" : "alert"}>{state.message}</p>
      )}
    </form>
  );
}
