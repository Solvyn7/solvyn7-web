"use client";

import Link from "next/link";
import { useActionState } from "react";
import { acceptInvitation, inviteUser } from "@/app/admin/invitation-actions";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";

export function InvitationForm({ token }: { token?: string }) {
  const [state, action, pending] = useActionState(
    token ? acceptInvitation : inviteUser,
    {},
  );
  return (
    <form action={action} className="grid max-w-reading gap-4">
      {state.message && (
        <p role={state.success ? "status" : "alert"}>{state.message}</p>
      )}
      {state.inviteUrl && (
        <input
          aria-label="Private invitation link"
          className="w-full rounded-control border border-control-border p-2"
          readOnly
          value={state.inviteUrl}
        />
      )}
      {token && state.success ? (
        <Link href="/admin/sign-in" className="underline">
          Go to sign-in
        </Link>
      ) : token ? (
        <>
          <input type="hidden" name="token" value={token} />
          <Input
            name="name"
            label="Name"
            maxLength={100}
            required
            autoComplete="name"
          />
          <Input
            type="password"
            name="password"
            label="Password"
            minLength={14}
            maxLength={128}
            required
            autoComplete="new-password"
            hint="Use at least 14 characters."
          />
          <Button type="submit" pending={pending} className="w-fit">
            Accept invitation
          </Button>
        </>
      ) : (
        <>
          <Input
            type="email"
            name="email"
            label="Email"
            required
            maxLength={254}
          />
          <Select name="role" label="Role" defaultValue="viewer">
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </Select>
          <Button type="submit" pending={pending} className="w-fit">
            Invite teammate
          </Button>
        </>
      )}
    </form>
  );
}
