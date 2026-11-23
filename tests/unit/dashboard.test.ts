import { expect, it } from "vitest";
import { can, requiresTwoFactor, studioRoles } from "@/lib/admin/permissions";
import { csvCell } from "@/lib/admin/format";
import { getModule } from "@/lib/admin/modules";
import { inspectUpload } from "@/lib/admin/uploads";
import { validateEditor } from "@/lib/admin/validation";

it("enforces owner-only account controls and the role matrix", () => {
  expect(studioRoles.filter((role) => can(role, "users"))).toEqual(["owner"]);
  expect(studioRoles.filter((role) => can(role, "publishJournal"))).toEqual([
    "owner",
    "admin",
  ]);
  expect(studioRoles.filter((role) => can(role, "manageMedia"))).toEqual([
    "owner",
    "admin",
    "editor",
  ]);
  expect(studioRoles.filter((role) => can(role, "inquiries"))).toEqual([
    "owner",
    "admin",
    "viewer",
  ]);
  expect(studioRoles.filter(requiresTwoFactor)).toEqual(["owner", "admin"]);
});

it("validates dashboard fields and neutralizes CSV formulas", () => {
  const form = new FormData();
  form.set("name", "Example");
  form.set("slug", "A bad slug");
  form.set("status", "draft");
  expect(() => validateEditor(getModule("products")!.fields!, form)).toThrow(
    "lowercase",
  );
  expect(csvCell(" =SUM(1,2)")).toBe('"\' =SUM(1,2)"');
  expect(csvCell('Text with "quotes"')).toBe('"Text with ""quotes"""');
});

it("validates file signatures, type, and size", async () => {
  const header = Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]);
  expect(
    await inspectUpload(
      new File([header], "example.png", { type: "image/png" }),
      false,
    ),
  ).toMatchObject({ extension: "png" });
  await expect(
    inspectUpload(
      new File(["not an image"], "example.png", { type: "image/png" }),
      false,
    ),
  ).rejects.toThrow("content");
  await expect(
    inspectUpload(
      new File(["%PDF-1"], "document.pdf", { type: "application/pdf" }),
      false,
    ),
  ).rejects.toThrow("PNG or JPEG");
  await expect(
    inspectUpload(
      new File([new Uint8Array(819200)], "big.png", { type: "image/png" }),
      false,
    ),
  ).rejects.toThrow("768 KiB");
});
