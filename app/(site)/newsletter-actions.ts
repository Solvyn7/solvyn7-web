"use server";

import { headers } from "next/headers";
import { canSendEmail } from "@/lib/email";
import { allowFormSubmission } from "@/lib/form-rate-limit";
import type { FormResult } from "@/lib/forms";
import {
  confirmNewsletter,
  newsletterSignupSchema,
  requestNewsletterConfirmation,
  unsubscribeNewsletter,
} from "@/lib/newsletter";
import { siteOrigin } from "@/lib/seo";

export async function subscribeToNewsletter(
  _previous: FormResult,
  data: FormData,
): Promise<FormResult> {
  const success = {
    status: "success",
    message: "If this address needs confirmation, check your inbox for a link.",
  } as const;
  if (data.get("website")) return success;
  const result = newsletterSignupSchema.safeParse({
    email: data.get("email"),
    consent: data.get("consent"),
  });
  if (!result.success)
    return {
      status: "error",
      message: "Enter a valid email address and confirm that you want updates.",
    };

  try {
    const origin = siteOrigin();
    if (!origin || !canSendEmail())
      return {
        status: "error",
        message: "Newsletter signup is unavailable right now.",
      };
    const address =
      process.env.VERCEL === "1"
        ? (await headers()).get("x-vercel-forwarded-for")
        : null;
    if (!(await allowFormSubmission("newsletter", address)))
      return {
        status: "error",
        message: "Too many attempts. Please try again later.",
      };
    await requestNewsletterConfirmation(result.data.email, origin);
    return success;
  } catch {
    return {
      status: "error",
      message: "We couldn’t send your confirmation. Please try again later.",
    };
  }
}

export async function updateNewsletter(
  mode: "confirm" | "unsubscribe",
  _previous: FormResult,
  data: FormData,
): Promise<FormResult> {
  const token = data.get("token");
  if (
    (mode !== "confirm" && mode !== "unsubscribe") ||
    typeof token !== "string"
  )
    return { status: "error", message: "This link is invalid or has expired." };

  try {
    const done =
      mode === "confirm"
        ? await confirmNewsletter(token)
        : await unsubscribeNewsletter(token);
    return done
      ? {
          status: "success",
          message:
            mode === "confirm"
              ? "Your subscription is confirmed."
              : "You are unsubscribed.",
        }
      : {
          status: "error",
          message: "This link is invalid, expired, or already used.",
        };
  } catch {
    return {
      status: "error",
      message: "We couldn’t update your subscription. Please try again later.",
    };
  }
}
