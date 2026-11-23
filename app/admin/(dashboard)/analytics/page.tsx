import { requireActor } from "@/lib/admin/auth";
import { readStudioSettings } from "@/lib/studio-settings";

export default async function AnalyticsPage() {
  await requireActor("analytics");
  const settings = await readStudioSettings();
  return (
    <div className="grid gap-5">
      <h1 className="text-h1">Analytics</h1>
      <p>
        View aggregate website traffic and consenting visitor activity in the
        Vercel project.
      </p>
      {settings.analyticsId && <p>Reference: {settings.analyticsId}</p>}
      <a
        className="w-fit underline"
        href="https://vercel.com/adils-projects-039c0548/solvyn7-web/analytics"
      >
        Open Vercel Web Analytics
      </a>
      {process.env.ENABLE_WEB_ANALYTICS !== "1" && (
        <p className="text-muted">
          Site analytics is disabled in this environment.
        </p>
      )}
    </div>
  );
}
