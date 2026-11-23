import { InvitationForm } from "@/components/admin/invitation-form";
import Link from "next/link";

export default async function AdminInvitePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  return (
    <main className="mx-auto grid max-w-lg gap-6 px-gutter py-section">
      <h1 className="text-h1">Accept your invitation</h1>
      {typeof token === "string" && /^[a-f0-9]{64}$/.test(token) ? (
        <InvitationForm token={token} />
      ) : (
        <p>This invitation link is invalid.</p>
      )}
      <Link href="/admin/sign-in" className="underline">
        Back to sign-in
      </Link>
    </main>
  );
}
