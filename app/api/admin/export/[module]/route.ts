import { getActor, needsEnrollment } from "@/lib/admin/auth";
import { getModule, type ModuleName } from "@/lib/admin/modules";
import { can } from "@/lib/admin/permissions";
import { columnValue, exportRecords } from "@/lib/admin/records";
import { csvCell } from "@/lib/admin/format";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ module: string }> },
) {
  const actor = await getActor();
  if (!actor || needsEnrollment(actor))
    return new Response(null, { status: 401 });
  const { module } = await params;
  const descriptor = getModule(module);
  if (
    !descriptor?.export ||
    !can(actor.role, "exports") ||
    !can(actor.role, descriptor.read)
  )
    return new Response(null, { status: 404 });
  const { columns, records } = await exportRecords(module as ModuleName, actor);
  const encoder = new TextEncoder();
  const iterator = records[Symbol.asyncIterator]();
  let headerSent = false;
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (!headerSent) {
        headerSent = true;
        controller.enqueue(
          encoder.encode(
            columns.map(([, label]) => csvCell(label)).join(",") + "\r\n",
          ),
        );
        return;
      }
      const item = await iterator.next();
      if (item.done) controller.close();
      else
        controller.enqueue(
          encoder.encode(
            columns
              .map(([key]) => csvCell(columnValue(item.value, key)))
              .join(",") + "\r\n",
          ),
        );
    },
    async cancel() {
      await iterator.return?.();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="solvyn7-${module}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
