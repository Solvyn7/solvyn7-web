"use server";

import { z } from "zod";
import { getAdminAuth, requireActor } from "@/lib/admin/auth";
import { readAdminAuthConfig } from "@/lib/admin/auth-config";
import {
  claimInvitation,
  invitations,
  issueInvitation,
} from "@/lib/admin/invitations";
import { canSendEmail, sendEmail } from "@/lib/email";

export type InvitationState = {
  message?: string;
  success?: boolean;
  inviteUrl?: string;
};

const createSchema = z.object({
  email: z.email().max(254),
  role: z.enum(["admin", "editor", "viewer"]),
});
const acceptSchema = z.object({
  name: z.string().trim().min(1).max(100),
  password: z.string().min(14).max(128),
  token: z.string().regex(/^[a-f0-9]{64}$/),
});

export async function inviteUser(
  _previous: InvitationState,
  form: FormData,
): Promise<InvitationState> {
  const actor = await requireActor("users");
  const parsed = createSchema.safeParse({
    email: String(form.get("email") ?? "")
      .trim()
      .toLowerCase(),
    role: form.get("role"),
  });
  const config = readAdminAuthConfig();
  if (!parsed.success || !config)
    return { message: "Enter an email address and select a role." };

  try {
    const token = await issueInvitation(
      actor,
      parsed.data.email,
      parsed.data.role,
    );
    const url = new URL("/admin/invite", config.baseURL);
    url.searchParams.set("token", token);
    if (canSendEmail()) {
      try {
        await sendEmail({
          to: parsed.data.email,
          subject: "Your SOLVYN7 dashboard invitation",
          text: `Accept your invite within 48 hours: ${url.href}`,
        });
        return { success: true, message: "Invitation sent." };
      } catch {
        return {
          success: true,
          message:
            "Invitation created. Email delivery failed. Share this private link with the invitee.",
          inviteUrl: url.href,
        };
      }
    }
    return {
      success: true,
      message: "Invitation created. Share this private link with the invitee.",
      inviteUrl: url.href,
    };
  } catch {
    return {
      message:
        "Couldn’t create an invitation. Check whether the recipient already has an account.",
    };
  }
}

export async function acceptInvitation(
  _previous: InvitationState,
  form: FormData,
): Promise<InvitationState> {
  const parsed = acceptSchema.safeParse({
    name: form.get("name"),
    password: form.get("password"),
    token: form.get("token"),
  });
  if (!parsed.success)
    return {
      message: "Enter your name and a password of at least 14 characters.",
    };
  const auth = await getAdminAuth();
  if (!auth) return { message: "Dashboard authentication is unavailable." };

  const invitation = await claimInvitation(parsed.data.token);
  if (!invitation)
    return { message: "This invitation is expired or already used." };
  try {
    await auth.api.createUser({
      body: {
        email: invitation.email,
        name: parsed.data.name,
        password: parsed.data.password,
        data: { studioRole: invitation.role },
      },
    });
  } catch {
    await (
      await invitations()
    ).updateOne(
      {
        _id: invitation._id,
        tokenDigest: invitation.tokenDigest,
        claimedAt: invitation.claimedAt,
      },
      { $unset: { claimedAt: "" } },
    );
    return {
      message:
        "Couldn’t accept this invitation. If you already accepted it, sign in.",
    };
  }
  return { success: true, message: "Account created. Sign in to continue." };
}
