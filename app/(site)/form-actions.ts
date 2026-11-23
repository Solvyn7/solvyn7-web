"use server";

import { headers } from "next/headers";
import { connectToDatabase } from "@/lib/db";
import { sendSubmissionEmails } from "@/lib/email";
import { allowFormSubmission } from "@/lib/form-rate-limit";
import {
  consentText,
  consentVersion,
  formSchemas,
  formSubmissionSchema,
  type FormKind,
  type FormResult,
} from "@/lib/forms";
import { Application, Inquiry } from "@/models";

const source = { project: "/start", contact: "/contact", careers: "/careers" };

export async function submitPublicForm(
  kind: FormKind,
  _previous: FormResult,
  data: FormData,
): Promise<FormResult> {
  if (!Object.hasOwn(formSchemas, kind))
    return { status: "error", message: "This form is unavailable." };
  if (kind === "careers" && process.env.CAREERS_INTAKE_ENABLED !== "1")
    return { status: "error", message: "Careers intake is closed." };
  if (data.get("website"))
    return {
      status: "success",
      message: "Thanks. We received your submission.",
    };
  const values = Object.fromEntries(
    Object.keys(formSchemas[kind].shape).map((key) => {
      const value = data.get(key);
      return [key, typeof value === "string" ? value : ""];
    }),
  );
  const result = formSubmissionSchema.safeParse({ ...values, kind });
  if (!result.success) {
    const fields = Object.fromEntries(
      result.error.issues.map((issue) => [issue.path[0], issue.message]),
    );
    const retainedValues = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.slice(0, 4000)]),
    );
    return {
      status: "error",
      message: "Review the fields below and try again.",
      fields,
      values: retainedValues,
    };
  }

  try {
    const requestHeaders = await headers();
    const address =
      process.env.VERCEL === "1"
        ? requestHeaders.get("x-vercel-forwarded-for")
        : null;
    if (!(await allowFormSubmission(kind, address))) {
      return {
        status: "error",
        message: "Too many submissions. Wait a few minutes and try again.",
        values,
      };
    }
    await connectToDatabase();
    const { name, email } = result.data;
    const consent = {
      text: consentText[kind],
      version: consentVersion,
      at: new Date(),
    };
    if (result.data.kind === "careers") {
      await Application.create({
        name,
        email,
        links: [result.data.link],
        consent,
        status: "new",
      });
    } else {
      const topic =
        result.data.kind === "contact" ? result.data.topic : undefined;
      const type =
        kind === "project"
          ? "project"
          : topic === "Press"
            ? "press"
            : topic === "Partnership"
              ? "partnership"
              : "contact";
      const details =
        result.data.kind === "project"
          ? {
              company: result.data.company,
              service: result.data.service,
              budgetRange: result.data.budgetRange,
              timeline: result.data.timeline,
              links: result.data.link ? [result.data.link] : [],
            }
          : { topic };
      await Inquiry.create({
        name,
        email,
        type,
        message: result.data.message,
        sourcePage: source[kind],
        consent,
        ...details,
      });
    }
    await sendSubmissionEmails(kind, email);
    return {
      status: "success",
      message: "Thanks. We received your submission.",
    };
  } catch {
    return {
      status: "error",
      message: "We couldn’t save your submission. Please try again later.",
      values,
    };
  }
}
