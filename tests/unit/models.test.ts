import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { Inquiry, Product, User } from "../../models";

describe("Phase 1 models", () => {
  it("defaults new inquiries and product drafts to unpublished workflow states", () => {
    expect(new Inquiry({}).status).toBe("new");
    expect(new Product({}).visible).toBe(false);
  });

  it("normalizes account emails and validates roles", async () => {
    const user = new User({
      name: "Example",
      email: " EXAMPLE@example.com ",
      role: "unknown",
    });
    expect(user.email).toBe("example@example.com");
    await expect(user.validate()).rejects.toHaveProperty("errors.role");
  });
});
