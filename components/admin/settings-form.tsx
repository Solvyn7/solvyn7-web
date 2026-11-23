"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/settings-actions";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";
import type { StudioSettings } from "@/lib/studio-settings";

const channels = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["x", "X"],
  ["youtube", "YouTube"],
  ["discord", "Discord"],
] as const;

export function SettingsForm({ settings }: { settings: StudioSettings }) {
  const [state, action, pending] = useActionState(saveSettings, {});
  return (
    <form action={action} className="grid max-w-reading gap-5">
      {state.message && (
        <p role={state.success ? "status" : "alert"}>{state.message}</p>
      )}
      <Select
        name="siteMode"
        label="Public site mode"
        defaultValue={settings.siteMode ?? "live"}
      >
        <option value="live">Live</option>
        <option value="coming_soon">Coming Soon</option>
      </Select>
      <Input
        name="contactEmail"
        label="Public contact email"
        type="email"
        defaultValue={settings.contactEmail}
      />
      <fieldset className="grid gap-4 rounded-panel border border-border p-4">
        <legend className="font-semibold">Public social links</legend>
        {channels.map(([key, label]) => (
          <Input
            name={key}
            label={label}
            type="url"
            defaultValue={settings.socialUrls?.[key]}
            key={key}
          />
        ))}
      </fieldset>
      <Input
        name="seoTitle"
        label="Default SEO title"
        maxLength={100}
        defaultValue={settings.seoDefaults?.title}
      />
      <Input
        name="seoDescription"
        label="Default SEO description"
        maxLength={320}
        defaultValue={settings.seoDefaults?.description}
      />
      <Input
        name="analyticsId"
        label="Analytics reference"
        maxLength={120}
        defaultValue={settings.analyticsId}
      />
      <fieldset className="grid gap-4 rounded-panel border border-border p-4">
        <legend className="font-semibold">Legal update dates</legend>
        {(["privacy", "terms", "cookies"] as const).map((key) => (
          <Input
            name={key + "Date"}
            label={key[0].toUpperCase() + key.slice(1)}
            type="date"
            defaultValue={settings.legalDates?.[key]}
            key={key}
          />
        ))}
      </fieldset>
      <Button className="w-fit" pending={pending} type="submit">
        Save settings
      </Button>
    </form>
  );
}
