import { redirect } from "next/navigation";
import { AdminAuthForm, SignOut } from "@/components/admin/auth-form";
import { getActor, needsEnrollment } from "@/lib/admin/auth";

export default async function AdminSecurityPage() {
  const actor = await getActor();
  if (!actor) redirect("/admin/sign-in");
  if (!needsEnrollment(actor)) redirect("/admin");

  return (
    <main className="mx-auto grid max-w-lg gap-6 px-gutter py-section">
      <h1 className="text-h1">Set up two-factor authentication</h1>
      <p>
        Use an authenticator app to finish setting up your dashboard access.
      </p>
      <AdminAuthForm enrollment />
      <SignOut />
    </main>
  );
}
