import { z } from "zod";
import { adminDatabase } from "@/lib/admin/invitations";
import { contactProvider } from "@/lib/admin/resend-contacts";

const contactEvent = z.object({
  type: z.literal("contact.updated"),
  created_at: z.string().datetime({ offset: true }),
  data: z.object({ email: z.email(), unsubscribed: z.literal(true) }),
});

export async function POST(request: Request) {
  const provider = contactProvider();
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!provider || !secret) return new Response(null, { status: 503 });
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 64 * 1024) return new Response(null, { status: 413 });
  const payload = await request.text();
  if (payload.length > 64 * 1024) return new Response(null, { status: 413 });

  let verified;
  try {
    verified = provider.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp: request.headers.get("svix-timestamp") ?? "",
        signature: request.headers.get("svix-signature") ?? "",
      },
      webhookSecret: secret,
    });
  } catch {
    return new Response(null, { status: 400 });
  }
  const parsed = contactEvent.safeParse(verified);
  if (parsed.success) {
    const database = await adminDatabase();
    const at = new Date(parsed.data.created_at);
    await database.collection("subscribers").updateOne(
      {
        email: parsed.data.data.email.toLowerCase(),
        status: { $ne: "unsubscribed" },
        "consent.at": { $lte: at },
      },
      {
        $set: { status: "unsubscribed", updatedAt: new Date() },
        $unset: { confirmationDigest: "", confirmationExpiresAt: "" },
      },
    );
  }
  return new Response(null, { status: 204 });
}
