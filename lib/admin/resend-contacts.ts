import "server-only";
import { Resend } from "resend";

export function contactProvider() {
  const key = process.env.RESEND_CONTACTS_API_KEY;
  return key ? new Resend(key) : null;
}

export async function syncContact(
  email: string,
  localStatus: "active" | "unsubscribed",
) {
  const provider = contactProvider();
  if (!provider) throw new Error("Contact sync is not configured.");
  const lookup = await provider.contacts.get({ email });
  if (lookup.data) {
    const providerId = lookup.data.id;
    if (lookup.data.unsubscribed) return { providerId, unsubscribed: true };
    if (localStatus === "unsubscribed") {
      const updated = await provider.contacts.update({
        email,
        unsubscribed: true,
      });
      if (updated.error) throw new Error("Could not update the contact.");
    }
    return { providerId, unsubscribed: localStatus === "unsubscribed" };
  }
  if (lookup.error?.statusCode !== 404)
    throw new Error("Could not retrieve this contact.");
  if (localStatus === "unsubscribed") return { unsubscribed: true };
  const created = await provider.contacts.create({
    email,
    unsubscribed: false,
  });
  if (!created.data) throw new Error("Could not create the contact.");
  return { providerId: created.data.id, unsubscribed: false };
}
