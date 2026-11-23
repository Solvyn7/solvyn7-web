import { afterEach, expect, it, vi } from "vitest";
import { sendSubmissionEmails } from "@/lib/email";
import { syncContact } from "@/lib/admin/resend-contacts";

const provider = vi.hoisted(() => ({
  get: vi.fn(),
  update: vi.fn(),
  create: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({
  Resend: class {
    contacts = provider;
  },
}));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("creates two independent messages for a configured inquiry notice", async () => {
  vi.stubEnv("RESEND_API_KEY", "test-key");
  vi.stubEnv("MAIL_FROM", "Studio <studio@example.test>");
  vi.stubEnv("INQUIRY_NOTIFICATION_EMAIL", "owner@example.test");
  const fetch = vi
    .fn<typeof globalThis.fetch>()
    .mockResolvedValue(new Response(null, { status: 202 }));
  vi.stubGlobal("fetch", fetch);
  await sendSubmissionEmails("project", "customer@example.test");
  expect(fetch).toHaveBeenCalledTimes(2);
  const recipients = fetch.mock.calls.map(
    ([, options]) => JSON.parse(String(options?.body)).to[0],
  );
  expect(recipients).toEqual(["customer@example.test", "owner@example.test"]);
});

it("never reactivates a contact that opted out at Resend", async () => {
  vi.stubEnv("RESEND_CONTACTS_API_KEY", "test-key");
  provider.get.mockResolvedValue({
    data: { id: "resend-contact", unsubscribed: true },
  });
  await expect(syncContact("reader@example.test", "active")).resolves.toEqual({
    providerId: "resend-contact",
    unsubscribed: true,
  });
  expect(provider.update).not.toHaveBeenCalled();
  expect(provider.create).not.toHaveBeenCalled();
});
