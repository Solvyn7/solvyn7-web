"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitPublicForm } from "@/app/(site)/form-actions";
import { Button } from "@/components/ui/button";
import { Checkbox, Input, Select } from "@/components/ui/fields";
import {
  consentText,
  contactTopics,
  serviceOptions,
  type FormKind,
  type FormResult,
} from "@/lib/forms";

const initial: FormResult = { status: "idle" };

export function PublicForm({ kind, selectedService }: { kind: FormKind; selectedService?: string }) {
  const [state, action, pending] = useActionState(
    submitPublicForm.bind(null, kind),
    initial,
  );
  const field = (name: string) => ({
    id: `${kind}-${name}`,
    name,
    defaultValue: state.values?.[name],
    error: state.fields?.[name],
  });

  if (state.status === "success") return <p role="status">{state.message}</p>;

  return (
    <form action={action} className="grid max-w-reading gap-5">
      {state.message && (
        <p role="alert" className="font-semibold">
          {state.message}
        </p>
      )}
      <Input
        {...field("name")}
        label="Name"
        autoComplete="name"
        maxLength={100}
        required
      />
      <Input
        {...field("email")}
        label="Email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
      />
      {kind === "project" && (
        <>
          <Input
            {...field("company")}
            label="Company (optional)"
            autoComplete="organization"
            maxLength={120}
          />
          <Select {...field("service")} defaultValue={state.values?.service ?? selectedService} label="Service" required>
            <option value="">Choose a service</option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </Select>
          <Input
            {...field("budgetRange")}
            label="Budget range (optional)"
            maxLength={120}
          />
          <Input
            {...field("timeline")}
            label="Timeline (optional)"
            maxLength={120}
          />
        </>
      )}
      {kind === "contact" && (
        <Select {...field("topic")} label="Topic" required>
          <option value="">Choose a topic</option>
          {contactTopics.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      )}
      {kind !== "careers" && (
        <div className="grid gap-1.5">
          <label htmlFor={`${kind}-message`} className="text-xs font-semibold uppercase tracking-wider text-muted">
            {kind === "project" ? "Project description" : "Message"}
          </label>
          <textarea
            {...{
              id: field("message").id,
              name: "message",
              defaultValue: state.values?.message,
            }}
            required
            minLength={10}
            maxLength={4000}
            rows={5}
            aria-invalid={state.fields?.message ? true : undefined}
            aria-describedby={
              state.fields?.message ? `${kind}-message-error` : undefined
            }
            className="min-h-28 w-full rounded-xl border border-control-border bg-surface-subtle/70 px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:bg-background focus:outline-none transition-all"
          />
          {state.fields?.message && (
            <p id={`${kind}-message-error`} className="text-xs font-medium text-danger">
              <strong>Error:</strong> {state.fields.message}
            </p>
          )}
        </div>
      )}
      {kind !== "contact" && (
        <Input
          {...field("link")}
          type="url"
          label={
            kind === "careers"
              ? "CV or portfolio link"
              : "Relevant link (optional)"
          }
          maxLength={500}
          required={kind === "careers"}
        />
      )}
      <div hidden>
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Checkbox
        id={`${kind}-consent`}
        name="consent"
        label={consentText[kind]}
        error={state.fields?.consent}
        defaultChecked={state.values?.consent === "on"}
        required
      />
      <Link className="w-fit text-small underline" href="/privacy">
        Read the privacy policy
      </Link>
      <Button type="submit" pending={pending} className="w-fit">
        {pending ? "Sending…" : kind === "contact" ? "Send message" : "Submit"}
      </Button>
    </form>
  );
}
