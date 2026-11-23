import { get } from "@vercel/blob";
import { Types } from "mongoose";
import { isRecordId } from "@/lib/admin/validation";
import { connectToDatabase } from "@/lib/db";
import { privateDashboardBlob } from "@/lib/private-blob-address";
import { publishedPostFilter } from "@/lib/studio-content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (
    !isRecordId(id) ||
    !process.env.MONGODB_URI ||
    !process.env.BLOB_READ_WRITE_TOKEN
  ) {
    return new Response(null, { status: 404 });
  }
  const database = (await connectToDatabase()).connection.db;
  if (!database) return new Response(null, { status: 404 });
  const key = new Types.ObjectId(id);
  const post = await database
    .collection("posts")
    .findOne(
      { ...publishedPostFilter(), coverAssetId: key },
      { projection: { _id: 1 } },
    );
  if (!post) return new Response(null, { status: 404 });
  const asset = await database.collection("mediaAssets").findOne({
    _id: key,
    deletedAt: { $exists: false },
    folder: "journal",
    mimeType: { $in: ["image/png", "image/jpeg"] },
  });
  const url = privateDashboardBlob(asset?.url);
  if (!asset || !url) return new Response(null, { status: 404 });
  const file = await get(url, { access: "private" });
  if (!file || file.statusCode !== 200)
    return new Response(null, { status: 404 });
  return new Response(file.stream, {
    headers: {
      "Content-Type": asset.mimeType,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
    },
  });
}
