"use client";

import { useActionState } from "react";
import { uploadAdminMedia } from "@/app/admin/media-actions";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";

function Upload({ applicationId }: { applicationId: string | null }) {
  const [state, action, pending] = useActionState(
    uploadAdminMedia.bind(null, applicationId),
    {},
  );
  return (
    <form
      action={action}
      className="grid max-w-reading gap-4 rounded-panel border border-border p-4"
    >
      <h2 className="text-h3">
        {applicationId ? "Add private attachment" : "Upload media"}
      </h2>
      {state.message && (
        <p role={state.success ? "status" : "alert"}>{state.message}</p>
      )}
      <Input
        name="file"
        type="file"
        label="File"
        hint="Maximum 768 KiB."
        required
        accept={
          applicationId
            ? "image/png,image/jpeg,application/pdf"
            : "image/png,image/jpeg"
        }
      />
      {!applicationId && (
        <>
          <Input name="alt" label="Alt text" maxLength={250} required />
          <Select name="folder" label="Folder" defaultValue="brand">
            {["logos", "product", "journal", "press", "brand"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </Select>
        </>
      )}
      <Button type="submit" pending={pending} className="w-fit">
        {pending ? "Uploading…" : "Upload file"}
      </Button>
    </form>
  );
}

export function MediaUpload() {
  return <Upload applicationId={null} />;
}

export function ApplicationAttachment({ id }: { id: string }) {
  return <Upload applicationId={id} />;
}
