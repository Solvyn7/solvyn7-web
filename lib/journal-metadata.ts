const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });

export function journalDate(date: Date) {
  return dateFormatter.format(date);
}

export function journalReadingTime(body: string) {
  const text = body.replace(/\]\([^)]+\)/g, "]").replace(/[#*_`>|]/g, "");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200));
}
