import { z } from "zod";
import type { Field } from "./modules";

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const objectId = /^[a-f0-9]{24}$/i;

export function isRecordId(value: unknown): value is string {
  return typeof value === "string" && objectId.test(value);
}

export function validateEditor(fields: readonly Field[], form: FormData) {
  const values: Record<string, string | number | boolean | Date> = {};
  for (const field of fields) {
    const raw = form.get(field.key);
    if (field.kind === "boolean") {
      values[field.key] = raw === "on";
      continue;
    }
    const text = typeof raw === "string" ? raw.trim() : "";
    if (field.required && !text)
      throw new Error(`Enter ${field.label.toLowerCase()}.`);
    if (text.length > (field.max ?? (field.kind === "long" ? 10000 : 500)))
      throw new Error(`${field.label} is too long.`);
    if (text && field.choices && !field.choices.includes(text))
      throw new Error(`Choose a valid ${field.label.toLowerCase()}.`);
    if (text && ["slug", "productSlug"].includes(field.key) && !slug.test(text))
      throw new Error("Use lowercase letters, numbers, and hyphens for slugs.");
    if (
      text &&
      field.kind === "url" &&
      !z.url({ protocol: /^https$/ }).safeParse(text).success
    )
      throw new Error(`${field.label} must be an HTTPS URL.`);
    if (field.kind === "number") {
      const number = Number(text || "0");
      if (!Number.isInteger(number) || number < 0 || number > 10000)
        throw new Error(
          `${field.label} must be a whole number between 0 and 10,000.`,
        );
      values[field.key] = number;
    } else if (field.kind === "date" && text) {
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(text))
        throw new Error("Enter a valid UTC publication time.");
      const date = new Date(text + "Z");
      if (
        !Number.isFinite(date.getTime()) ||
        date.toISOString().slice(0, 16) !== text
      )
        throw new Error("Enter a valid UTC publication time.");
      values[field.key] = date;
    } else {
      values[field.key] = text;
    }
  }
  return values;
}
