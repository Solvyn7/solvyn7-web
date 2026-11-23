import Link from "next/link";
import { notFound } from "next/navigation";
import { requireActor } from "@/lib/admin/auth";
import { formatValue } from "@/lib/admin/format";
import { getRecord } from "@/lib/admin/records";
import { ProductImage } from "@/components/site/product-showcase";
import { ArticleBody } from "@/components/site/article-body";

export default async function PreviewRecord({
  params,
}: {
  params: Promise<{ module: string; id: string }>;
}) {
  const { module, id } = await params;
  if (module !== "journal" && module !== "products") notFound();
  const actor = await requireActor(module);
  const record = await getRecord(module, actor, id);
  if (!record) notFound();
  return (
    <article className="grid max-w-reading gap-5">
      <Link href={`/admin/${module}/${id}`} className="underline">
        Return to editor
      </Link>
      <p className="font-semibold">
        Private preview · {formatValue(record.status)}
      </p>
      {record.isPlaceholder && (
        <p className="rounded-control border border-control-border p-2">
          [DUMMY] Flagged placeholder content
        </p>
      )}
      <h1 className="text-h1">{formatValue(record.title ?? record.name)}</h1>
      {(record.excerpt || record.oneLiner) && (
        <p className="text-muted">
          {formatValue(record.excerpt ?? record.oneLiner)}
        </p>
      )}
      {module === "products" && (
        <ProductImage
          slug={formatValue(record.slug)}
          name={formatValue(record.name)}
        />
      )}
      {module === "journal" ? (
        <ArticleBody text={formatValue(record.body)} />
      ) : (
        <p className="whitespace-pre-wrap break-words">
          {formatValue(record.description)}
        </p>
      )}
    </article>
  );
}
