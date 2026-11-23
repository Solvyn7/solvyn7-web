import Link from "next/link";
import { Card } from "@/components/ui/content";
import { requireActor } from "@/lib/admin/auth";
import { modules } from "@/lib/admin/modules";
import { can } from "@/lib/admin/permissions";

export default async function DashboardPage() {
  const actor = await requireActor();
  return (
    <div className="grid gap-6">
      <h1 className="text-h1">Studio overview</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(modules)
          .filter(([, module]) => can(actor.role, module.read))
          .map(([key, module]) => (
            <Card key={key}>
              <Link href={`/admin/${key}`} className="font-semibold underline">
                {module.title}
              </Link>
            </Card>
          ))}
      </div>
    </div>
  );
}
