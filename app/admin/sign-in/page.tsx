import { redirect } from "next/navigation";
import { AdminAuthForm } from "@/components/admin/auth-form";
import { getActor, needsEnrollment } from "@/lib/admin/auth";
import { readAdminAuthConfig } from "@/lib/admin/auth-config";

export default async function AdminSignInPage() {
  if (!readAdminAuthConfig()) {
    return (
      <main className="mx-auto max-w-lg px-gutter py-section">
        <h1 className="text-h1">Studio sign-in</h1>
        <p className="mt-5">
          Dashboard authentication is not configured for this environment.
        </p>
      </main>
    );
  }
  const actor = await getActor();
  if (actor) redirect(needsEnrollment(actor) ? "/admin/security" : "/admin");

  return (
    <main className="mx-auto grid max-w-lg gap-6 px-gutter py-section">
      <h1 className="text-h1">Studio sign-in</h1>
      <p>This dashboard is invite-only.</p>
      <AdminAuthForm />
    </main>
  );
}
