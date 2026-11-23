import { InvitationForm } from "@/components/admin/invitation-form";
import { UserAccess } from "@/components/admin/user-access";
import { requireActor } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { formatValue } from "@/lib/admin/format";

export default async function UsersPage() {
  await requireActor("users");
  const users = await (
    await adminDatabase()
  )
    .collection("adminUsers")
    .find(
      {},
      {
        projection: {
          name: 1,
          email: 1,
          studioRole: 1,
          banned: 1,
          twoFactorEnabled: 1,
        },
      },
    )
    .sort({ email: 1 })
    .limit(100)
    .toArray();
  return (
    <div className="grid gap-6">
      <h1 className="text-h1">Admin users</h1>
      <section className="grid gap-4">
        <h2 className="text-h3">Invite a teammate</h2>
        <InvitationForm />
      </section>
      <section className="grid gap-4">
        <h2 className="text-h3">Existing accounts</h2>
        {users.length === 0 && <p>No accounts found.</p>}
        {users.map((user) => {
          const id = formatValue(user._id);
          const role = formatValue(user.studioRole);
          return (
            <div
              key={id}
              className="grid gap-3 rounded-panel border border-border p-4"
            >
              <div>
                <h3 className="font-semibold">{formatValue(user.name)}</h3>
                <p className="text-small break-words">
                  {formatValue(user.email)} · {role} ·{" "}
                  {user.twoFactorEnabled ? "2FA active" : "2FA pending"}
                </p>
              </div>
              {role !== "owner" && (
                <UserAccess
                  id={id}
                  role={role}
                  suspended={user.banned === true}
                />
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
