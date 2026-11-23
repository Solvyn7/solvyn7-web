"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  archiveAdminRecord,
  updateAdminRecord,
} from "@/app/admin/record-actions";
import { Button } from "@/components/ui/button";
import { Checkbox, Input, Select } from "@/components/ui/fields";
import type { Field, ModuleName } from "@/lib/admin/modules";

export type EditorField = Field & {
  value?: string | boolean;
  options?: { value: string; label: string }[];
};

export function RecordEditor({
  name,
  id,
  fields,
  archive,
  warn,
}: {
  name: ModuleName;
  id: string;
  fields: EditorField[];
  archive: boolean;
  warn: boolean;
}) {
  const [state, action, pending] = useActionState(
    updateAdminRecord.bind(null, name, id),
    {},
  );
  const [archiveState, archiveAction, archiving] = useActionState(
    archiveAdminRecord.bind(null, name, id),
    {},
  );

  if (archiveState.success)
    return (
      <p role="status">
        Record archived.{" "}
        <Link className="underline" href={`/admin/${name}`}>
          Return to the list
        </Link>
        .
      </p>
    );

  return (
    <div className="grid gap-8">
      <form action={action} className="grid max-w-reading gap-5">
        {state.message && (
          <p role={state.success ? "status" : "alert"}>{state.message}</p>
        )}
        {state.success && id === "new" && state.recordId ? (
          <Link className="underline" href={`/admin/${name}/${state.recordId}`}>
            Open the new record
          </Link>
        ) : (
          <>
            {fields.map((field) => {
              const value = typeof field.value === "string" ? field.value : "";
              if (field.kind === "boolean")
                return (
                  <Checkbox
                    key={field.key}
                    name={field.key}
                    label={field.label}
                    defaultChecked={field.value === true}
                  />
                );
              if (field.kind === "choice") {
                const options =
                  field.options ??
                  field.choices?.map((choice) => ({
                    value: choice,
                    label: choice.replaceAll("_", " "),
                  })) ??
                  [];
                return (
                  <Select
                    key={field.key}
                    name={field.key}
                    label={field.label}
                    defaultValue={value}
                    required={field.required}
                  >
                    <option value="">Select an option</option>
                    {options.map(({ value: option, label }) => (
                      <option key={option} value={option}>
                        {label}
                      </option>
                    ))}
                  </Select>
                );
              }
              if (field.kind === "long")
                return (
                  <div key={field.key} className="grid gap-1">
                    <label htmlFor={field.key}>{field.label}</label>
                    <textarea
                      id={field.key}
                      name={field.key}
                      defaultValue={value}
                      required={field.required}
                      maxLength={field.max ?? 10000}
                      rows={5}
                      className="rounded-control border border-control-border bg-background p-3"
                    />
                  </div>
                );
              return (
                <Input
                  key={field.key}
                  name={field.key}
                  label={field.label}
                  defaultValue={value}
                  required={field.required}
                  type={
                    field.kind === "url"
                      ? "url"
                      : field.kind === "number"
                        ? "number"
                        : field.kind === "date"
                          ? "datetime-local"
                          : "text"
                  }
                  maxLength={field.max ?? 500}
                />
              );
            })}
            {warn && (
              <Checkbox
                name="acknowledgePlaceholder"
                label="I acknowledge that this record contains placeholder content if I choose to publish it."
              />
            )}
            <Button className="w-fit" pending={pending} type="submit">
              {pending ? "Saving…" : "Save changes"}
            </Button>
          </>
        )}
      </form>
      {archive && id !== "new" && (
        <form
          action={archiveAction}
          className="grid max-w-reading gap-3 border-t border-border pt-5"
        >
          <h2 className="text-h3">Archive record</h2>
          {archiveState.message && <p role="alert">{archiveState.message}</p>}
          <Checkbox
            name="confirmArchive"
            label="Confirm archiving this record."
            required
          />
          <Button
            className="w-fit"
            variant="secondary"
            type="submit"
            pending={archiving}
          >
            Archive record
          </Button>
        </form>
      )}
    </div>
  );
}
