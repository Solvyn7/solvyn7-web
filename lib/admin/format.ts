export function formatValue(value: unknown): string {
  if (value == null) return "";
  if (value instanceof Date)
    return value.toISOString().slice(0, 16).replace("T", " ") + " UTC";
  if (
    typeof value === "object" &&
    "toHexString" in value &&
    typeof value.toHexString === "function"
  ) {
    return value.toHexString() as string;
  }
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "string" || typeof value === "number")
    return String(value);
  if (Array.isArray(value))
    return value.map(formatValue).filter(Boolean).join(", ");
  return "";
}

export function csvCell(value: unknown) {
  const text =
    value instanceof Date
      ? value.toISOString()
      : value && typeof value === "object" && !("toHexString" in value)
        ? JSON.stringify(value)
        : formatValue(value);
  const safe =
    /^[\s\u0000-\u001f]*[=+@-]/.test(text) || /^[\t\r\n]/.test(text)
      ? "'" + text
      : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}
