import { z } from "zod";

export const consentVersion = "2026-11-23";
export const consentText = {
  project:
    "I agree that SOLVYN7 can use these details to respond to my project inquiry.",
  contact:
    "I agree that SOLVYN7 can use these details to respond to my message.",
  careers:
    "I agree that SOLVYN7 can use these details to review my interest in working with the studio.",
};

export const serviceOptions = [
  "Brand identity",
  "Product design",
  "Web development",
  "Android development",
  "Desktop development",
  "AI and automation",
  "Google Play launch",
  "Payments and subscriptions",
  "Maintenance",
  "Other",
] as const;
export const contactTopics = [
  "General",
  "Partnership",
  "Press",
  "Support",
] as const;
const person = {
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .pipe(z.email("Enter a valid email.")),
  consent: z.literal(
    "on",
    "Confirm that we can use your information to respond.",
  ),
};
const shortText = z.string().trim().max(120);
const webLink = z
  .string()
  .trim()
  .max(500)
  .refine((value) => {
    if (!value) return true;
    try {
      return ["https:", "http:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }, "Enter a link beginning with https:// or http://.");

const message = z
  .string()
  .trim()
  .min(10, "Enter at least 10 characters.")
  .max(4000);
export const formSchemas = {
  project: z.object({
    ...person,
    company: shortText,
    service: z.enum(serviceOptions),
    budgetRange: shortText,
    timeline: shortText,
    message,
    link: webLink,
  }),
  contact: z.object({ ...person, topic: z.enum(contactTopics), message }),
  careers: z.object({
    ...person,
    link: webLink.refine(Boolean, "Enter a link to your CV or portfolio."),
  }),
};

export type FormKind = keyof typeof formSchemas;
export const formSubmissionSchema = z.discriminatedUnion("kind", [
  formSchemas.project.extend({ kind: z.literal("project") }),
  formSchemas.contact.extend({ kind: z.literal("contact") }),
  formSchemas.careers.extend({ kind: z.literal("careers") }),
]);
export type FormResult = {
  status: "idle" | "error" | "success";
  message?: string;
  fields?: Record<string, string | undefined>;
  values?: Record<string, string>;
};
