"use client";

import { useActionState } from "react";
import { updateUserAccess } from "@/app/admin/user-actions";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/fields";

export function UserAccess({
  id,
  role,
  suspended,
}: {
  id: string;
  role: string;
  suspended: boolean;
}) {
  const [state, action, pending] = useActionState(
    updateUserAccess.bind(null, id),
    {},
  );
  return (
    <form
      action={action}
      className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
    >
      <Select name="role" label="Role" defaultValue={role}>
        <option value="viewer">Viewer</option>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </Select>
      <Select
        name="access"
        label="Access"
        defaultValue={suspended ? "suspended" : "active"}
      >
        <option value="active">Active</option>
        <option value="suspended">Suspended</option>
      </Select>
      <Button type="submit" pending={pending}>
        Update access
      </Button>
      {state.message && (
        <p role={state.success ? "status" : "alert"} className="sm:col-span-3">
          {state.message}
        </p>
      )}
    </form>
  );
}
