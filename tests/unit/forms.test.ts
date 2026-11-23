import { expect, it } from "vitest";
import { formSchemas } from "@/lib/forms";

it("requires explicit consent and validates form-specific fields", () => {
  expect(
    formSchemas.contact.safeParse({
      name: "Example",
      email: "hello@example.test",
      consent: "",
      topic: "Support",
      message: "Please help me with my account.",
    }).success,
  ).toBe(false);
  expect(
    formSchemas.careers.safeParse({
      name: "Example",
      email: "hello@example.test",
      consent: "on",
      link: "javascript:alert(1)",
    }).success,
  ).toBe(false);
});

it("normalizes an inquiry before it reaches storage", () => {
  const result = formSchemas.project.parse({
    name: " Example ",
    email: " HELLO@EXAMPLE.TEST ",
    consent: "on",
    company: "",
    service: "Web development",
    budgetRange: "",
    timeline: "",
    message: "A new site for a small team.",
    link: "",
  });
  expect(result).toMatchObject({
    name: "Example",
    email: "hello@example.test",
    service: "Web development",
  });
});
