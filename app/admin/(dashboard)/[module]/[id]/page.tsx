import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RecordEditor,
  type EditorField,
} from "@/components/admin/record-editor";
import { requireActor } from "@/lib/admin/auth";
import { formatValue } from "@/lib/admin/format";
import { adminDatabase } from "@/lib/admin/invitations";
import { getModule, type Field, type ModuleName } from "@/lib/admin/modules";
import { can } from "@/lib/admin/permissions";
import { getRecord, permitsRecord, visibleColumns } from "@/lib/admin/records";
import { ApplicationAttachment } from "@/components/admin/media-upload";
import { CopyMediaLink } from "@/components/admin/copy-media-link";
import type { Document } from "mongodb";

function valueFor(field: Field, record: Document | null): string | boolean {
  if (!record) {
    if (field.key === "status") return field.choices?.[0] ?? "";
    return field.kind === "boolean" ? false : "";
  }
  if (field.key === "seoTitle") return formatValue(record.seo?.title);
  if (field.key === "seoDescription")
    return formatValue(record.seo?.description);
  if (field.key === "newNote") return "";
  if (Array.isArray(record.sections)) {
    const sectionKey = field.key.replace(/Placeholder$/, "");
    const block = record.sections.find(
      (entry: { key: string }) => entry.key === sectionKey,
    );
    if (block)
      return field.kind === "boolean"
        ? Boolean(block.isPlaceholder)
        : formatValue(block.body);
  }
  const value = record[field.key];
  if (field.kind === "boolean") return Boolean(value);
  if (field.kind === "date" && value instanceof Date)
    return value.toISOString().slice(0, 16);
  if (Array.isArray(value)) return value.map(formatValue).join("\n");
  return formatValue(value);
}

export default async function RecordPage({
  params,
}: {
  params: Promise<{ module: string; id: string }>;
}) {
  const { module, id } = await params;
  const config = getModule(module);
  if (!config?.fields) notFound();
  const actor = await requireActor(config.read);
  const name = module as ModuleName;
  const creating = id === "new";
  if (
    creating &&
    (!config.create || !config.write || !can(actor.role, config.write))
  )
    notFound();
  const record = creating ? null : await getRecord(name, actor, id);
  if (!creating && !record) notFound();

  const editable =
    creating || Boolean(record && permitsRecord(actor, name, record, true));
  const fields: EditorField[] = config.fields.map((field) => ({
    ...field,
    value: valueFor(field, record),
  }));
  if (module === "inquiries" && editable) {
    const assignees = await (
      await adminDatabase()
    )
      .collection("adminUsers")
      .find(
        {
          studioRole: { $in: ["owner", "admin"] },
          banned: { $ne: true },
        },
        { projection: { name: 1 } },
      )
      .sort({ name: 1 })
      .toArray();
    const field = fields.find(({ key }) => key === "assigneeId");
    if (field)
      field.options = assignees.map((assignee) => ({
        value: formatValue(assignee._id),
        label: formatValue(assignee.name),
      }));
  }

  const details = record && actor.role !== "viewer";
  const title = creating
    ? "New record"
    : formatValue(record?.title ?? record?.name ?? record?.filename) ||
      config.title;
  return (
    <div className="grid gap-6">
      <Link href={`/admin/${module}`} className="w-fit underline">
        Back to {config.title.toLowerCase()}
      </Link>
      <h1 className="text-h1">
        {actor.role === "viewer" &&
        ["inquiries", "applications"].includes(module)
          ? config.title
          : title}
      </h1>
      {record && (
        <dl className="grid gap-3 rounded-panel border border-border bg-surface p-4 sm:grid-cols-2">
          {visibleColumns(name, actor).map(([key, label]) => (
            <div key={key}>
              <dt className="font-semibold">{label}</dt>
              <dd className="break-words">{formatValue(record[key]) || "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      {details && module === "inquiries" && (
        <>
          <section>
            <h2 className="text-h3">Message</h2>
            <p className="mt-2 whitespace-pre-wrap break-words">
              {formatValue(record.message)}
            </p>
          </section>
          <section>
            <h2 className="text-h3">Inquiry details</h2>
            <dl className="mt-2 grid gap-2">
              {[
                ["topic", "Topic"],
                ["company", "Company"],
                ["budgetRange", "Budget"],
                ["timeline", "Timeline"],
                ["sourcePage", "Source"],
                ["links", "Links"],
              ].map(([key, label]) => (
                <div key={key}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="break-words">
                    {formatValue(record[key]) || "—"}
                  </dd>
                </div>
              ))}
            </dl>
            {editable && record.email && (
              <a
                className="mt-3 inline-block underline"
                href={`mailto:${encodeURIComponent(formatValue(record.email)).replaceAll("%40", "@")}`}
              >
                Reply by email
              </a>
            )}
          </section>
          <section>
            <h2 className="text-h3">Private notes</h2>
            {Array.isArray(record.notes) && record.notes.length ? (
              <ul className="grid gap-3">
                {record.notes.map(
                  (note: { at?: Date; body?: string }, index: number) => (
                    <li key={index}>
                      <span className="text-small text-muted">
                        {formatValue(note.at)}
                      </span>
                      <p className="whitespace-pre-wrap break-words">
                        {note.body}
                      </p>
                    </li>
                  ),
                )}
              </ul>
            ) : (
              <p>There are no private notes yet.</p>
            )}
          </section>
        </>
      )}
      {details && module === "applications" && (
        <>
          <div>
            <h2 className="text-h3">Application links</h2>
            <p className="break-words">
              {formatValue(record.links) || "No links provided."}
            </p>
          </div>
          {record.fileAssetId && (
            <a
              className="underline"
              href={`/api/admin/media/${formatValue(record.fileAssetId)}`}
            >
              Download attachment
            </a>
          )}
          {editable && <ApplicationAttachment id={id} />}
        </>
      )}
      {record && module === "media" && <CopyMediaLink id={id} />}
      {details && module === "products" && (
        <Link
          className="w-fit underline"
          href={`/admin/preview/products/${id}`}
        >
          Preview product
        </Link>
      )}
      {details && module === "journal" && (
        <>
          <Link
            className="w-fit underline"
            href={`/admin/preview/journal/${id}`}
          >
            Preview article
          </Link>
          {Array.isArray(record.versions) && record.versions.length > 0 && (
            <section>
              <h2 className="text-h3">Previous versions</h2>
              <ul className="mt-2 grid gap-2">
                {record.versions.map(
                  (
                    version: { title?: string; at?: Date; body?: string },
                    index: number,
                  ) => (
                    <li key={index}>
                      <details>
                        <summary>
                          {version.title} · {formatValue(version.at)}
                        </summary>
                        <p className="whitespace-pre-wrap break-words">
                          {version.body}
                        </p>
                      </details>
                    </li>
                  ),
                )}
              </ul>
            </section>
          )}
        </>
      )}
      {editable && (
        <RecordEditor
          name={name}
          id={id}
          fields={fields}
          archive={Boolean(config.archive)}
          warn={["products", "case-studies", "journal"].includes(module)}
        />
      )}
    </div>
  );
}
