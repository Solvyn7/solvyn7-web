import { get } from "@vercel/blob";
import mongoose from "mongoose";
import { getActor, needsEnrollment } from "@/lib/admin/auth";
import { adminDatabase } from "@/lib/admin/invitations";
import { can } from "@/lib/admin/permissions";
import { isRecordId } from "@/lib/admin/validation";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const actor = await getActor();
  if (!actor || needsEnrollment(actor))
    return new Response(null, { status: 401 });
  if (!can(actor.role, "media")) return new Response(null, { status: 404 });
  const { id } = await params;
  if (!isRecordId(id)) return new Response(null, { status: 404 });
  const asset = await (
    await adminDatabase()
  )
    .collection("mediaAssets")
    .findOne({
      _id: new mongoose.Types.ObjectId(id),
      deletedAt: { $exists: false },
    });
  if (
    !asset ||
    (asset.folder === "applications" && !can(actor.role, "manageCareers")) ||
    typeof asset.url !== "string"
  )
    return new Response(null, { status: 404 });
  let url: URL;
  try {
    url = new URL(asset.url);
  } catch {
    return new Response(null, { status: 404 });
  }
  if (
    url.protocol !== "https:" ||
    !url.hostname.endsWith(".blob.vercel-storage.com") ||
    !url.pathname.startsWith("/solvyn7/dashboard/")
  )
    return new Response(null, { status: 404 });
  const blob = await get(url.href, { access: "private" });
  if (!blob || blob.statusCode !== 200)
    return new Response(null, { status: 404 });
  const filename = String(asset.filename ?? "attachment")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 180);
  return new Response(blob.stream, {
    headers: {
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Type": "application/octet-stream",
      "Content-Security-Policy": "sandbox",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
