/** Fills "{current} de {total}" style templates from lib/content.ts and its translations. */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

/**
 * French typography (applied to the whole French dictionary): a narrow no-break space before ? ! ; and a
 * no-break space before : and inside « », so the punctuation never starts a line. Structural values are skipped.
 */
const STRUCTURAL = new Set(["image", "images", "cover", "layout", "icon", "id", "key", "href"]);
export function frenchTypography<T>(value: T, key = ""): T {
  if (STRUCTURAL.has(key)) return value;
  if (typeof value === "string") {
    return value
      .replace(/ ([?!;])/g, " $1")
      .replace(/ :/g, " :")
      .replace(/« /g, "« ")
      .replace(/ »/g, " »") as T;
  }
  if (Array.isArray(value)) return value.map((item) => frenchTypography(item, key)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([entryKey, entry]) => [entryKey, frenchTypography(entry, entryKey)])) as T;
  }
  return value;
}
