import { SettingsForm } from "@/components/admin/settings-form";
import { requireActor } from "@/lib/admin/auth";
import { deploymentSiteMode, readStudioSettings } from "@/lib/studio-settings";

export default async function SettingsPage() {
  await requireActor("settings");
  const settings = await readStudioSettings();
  const override = deploymentSiteMode();
  return (
    <div className="grid gap-6">
      <h1 className="text-h1">Settings</h1>
      {override && (
        <p className="text-muted">
          The deployment currently overrides site mode to{" "}
          {override.replaceAll("_", " ")}.
        </p>
      )}
      <SettingsForm settings={settings} />
    </div>
  );
}
