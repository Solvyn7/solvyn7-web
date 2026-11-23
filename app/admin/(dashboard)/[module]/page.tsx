import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/fields";
import { requireActor } from "@/lib/admin/auth";
import { formatValue } from "@/lib/admin/format";
import { getModule, type ModuleName } from "@/lib/admin/modules";
import { can } from "@/lib/admin/permissions";
import { columnValue, listRecords } from "@/lib/admin/records";
import { MediaUpload } from "@/components/admin/media-upload";
import { SyncSubscriber } from "@/components/admin/sync-subscriber";

export default async function ModuleList({
  params,
  searchParams,
}: {
  params: Promise<{ module: string }>;
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  const { module } = await params;
  const descriptor = getModule(module);
  if (!descriptor) notFound();
  const actor = await requireActor(descriptor.read);
  const options = await searchParams;
  const query = typeof options.q === "string" ? options.q : undefined;
  const state = typeof options.status === "string" ? options.status : undefined;
  const page =
    typeof options.page === "string" && /^\d{1,5}$/.test(options.page)
      ? Number(options.page)
      : 1;
  const data = await listRecords(module as ModuleName, actor, {
    query,
    state,
    page,
  });
  const path = `/admin/${module}`;
  const write = Boolean(descriptor.write && can(actor.role, descriptor.write));

  function pageHref(next: number) {
    const queryString = new URLSearchParams({ page: String(next) });
    if (query) queryString.set("q", query);
    if (state) queryString.set("status", state);
    return path + "?" + queryString;
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-h1">{descriptor.title}</h1>
        <div className="flex flex-wrap gap-3">
          {descriptor.create && write && (
            <Link
              href={path + "/new"}
              className="rounded-control bg-primary px-4 py-2 text-on-primary"
            >
              New record
            </Link>
          )}
          {descriptor.export && can(actor.role, "exports") && (
            <a
              href={`/api/admin/export/${module}`}
              className="rounded-control border border-control-border px-4 py-2"
            >
              Export CSV
            </a>
          )}
        </div>
      </div>
      {(descriptor.search || descriptor.status) && (
        <form action={path} className="flex flex-wrap items-end gap-3">
          {descriptor.search &&
            !(
              actor.role === "viewer" &&
              ["inquiries", "applications"].includes(module)
            ) && (
              <Input
                name="q"
                label="Search"
                type="search"
                maxLength={100}
                defaultValue={query}
              />
            )}
          {descriptor.status && (
            <Select name="status" label="Status" defaultValue={state ?? ""}>
              <option value="">All statuses</option>
              {descriptor.status.map((label) => (
                <option value={label} key={label}>
                  {label.replaceAll("_", " ")}
                </option>
              ))}
            </Select>
          )}
          <Button type="submit" variant="secondary">
            Filter
          </Button>
        </form>
      )}
      {module === "media" && write && <MediaUpload />}
      {data.rows.length === 0 ? (
        <p className="rounded-panel border border-border bg-surface p-4">
          {query || state
            ? "No records match these filters."
            : "No records yet."}
        </p>
      ) : (
        <div
          className="overflow-x-auto rounded-panel border border-border"
          tabIndex={0}
          role="region"
          aria-label={descriptor.title + " table"}
        >
          <table className="w-full text-left text-small">
            <thead className="bg-surface">
              <tr>
                {data.columns.map(([key, label]) => (
                  <th className="px-3 py-3" scope="col" key={key}>
                    {label}
                  </th>
                ))}
                {(descriptor.fields || module === "subscribers") && (
                  <th className="px-3 py-3" scope="col">
                    Record
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((record) => {
                const id = formatValue(record._id);
                return (
                  <tr key={id} className="border-t border-border">
                    {data.columns.map(([key]) => (
                      <td key={key} className="max-w-72 px-3 py-3 break-words">
                        {formatValue(columnValue(record, key)) || "—"}
                      </td>
                    ))}
                    {module === "subscribers" && (
                      <td className="px-3 py-3">
                        {record.status === "pending" ? (
                          "Awaiting confirmation"
                        ) : (
                          <SyncSubscriber id={id} />
                        )}
                      </td>
                    )}
                    {descriptor.fields && (
                      <td className="px-3 py-3">
                        <Link
                          aria-label={`Open record ${id}`}
                          href={`${path}/${id}`}
                          className="underline"
                        >
                          Open
                        </Link>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {(data.page > 1 || data.hasMore) && (
        <nav aria-label="Pagination" className="flex items-center gap-4">
          {data.page > 1 && (
            <Link className="underline" href={pageHref(data.page - 1)}>
              Previous
            </Link>
          )}
          <span>Page {data.page}</span>
          {data.hasMore && (
            <Link className="underline" href={pageHref(data.page + 1)}>
              Next
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
