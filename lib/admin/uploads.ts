const maxBytes = 768 * 1024;

const types = {
  "image/png": {
    extension: "png",
    header: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
  },
  "image/jpeg": { extension: "jpeg", header: [0xff, 0xd8, 0xff] },
  "application/pdf": {
    extension: "pdf",
    header: [0x25, 0x50, 0x44, 0x46, 0x2d],
  },
} as const;

export async function inspectUpload(file: File, applicant: boolean) {
  if (!file.size || file.size > maxBytes)
    throw new Error("Choose a file up to 768 KiB.");
  if (
    !Object.hasOwn(types, file.type) ||
    (file.type === "application/pdf" && !applicant)
  ) {
    throw new Error(
      applicant ? "Choose a PNG, JPEG, or PDF." : "Choose a PNG or JPEG image.",
    );
  }
  const type = types[file.type as keyof typeof types];
  const bytes = new Uint8Array(
    await file.slice(0, type.header.length).arrayBuffer(),
  );
  if (!type.header.every((byte, index) => bytes[index] === byte))
    throw new Error("The file content doesn’t match its declared type.");

  const name = file.name
    .split(/[\\/]/)
    .pop()
    ?.replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 180);
  if (!name) throw new Error("Choose a file with a valid name.");
  return { name, extension: type.extension, type: file.type, size: file.size };
}
