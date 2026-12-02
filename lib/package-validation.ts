import type { Category, Price, PriceItem } from "@/data/pricing";
import { isAllowedImageUrl } from "@/lib/uploads";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPrice(value: unknown): value is Price {
  if (!isRecord(value)) return false;
  if (value.quote === true) return true;
  if (typeof value.min !== "number" || !Number.isFinite(value.min) || value.min < 0) return false;
  if (
    value.max !== undefined &&
    (typeof value.max !== "number" || !Number.isFinite(value.max) || value.max < value.min)
  ) {
    return false;
  }
  return (
    (value.from === undefined || typeof value.from === "boolean") &&
    (value.unit === undefined || (typeof value.unit === "string" && value.unit.length <= 80))
  );
}

function isPriceItems(value: unknown): value is PriceItem[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 100 &&
    value.every(
      (item) =>
        isRecord(item) &&
        typeof item.name === "string" &&
        item.name.trim().length > 0 &&
        item.name.length <= 160 &&
        isPrice(item.price) &&
        (item.note === undefined || typeof item.note === "string"),
    )
  );
}

export function isCategory(value: unknown): value is Category {
  if (!isRecord(value)) return false;
  if (
    typeof value.slug !== "string" ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) ||
    value.slug.length > 80 ||
    typeof value.title !== "string" ||
    !value.title.trim() ||
    value.title.length > 160 ||
    typeof value.short !== "string" ||
    !value.short.trim() ||
    value.short.length > 80 ||
    typeof value.icon !== "string" ||
    value.icon.length > 20 ||
    (value.image !== undefined &&
      (typeof value.image !== "string" ||
        value.image.length > 2048 ||
        !isAllowedImageUrl(value.image))) ||
    typeof value.summary !== "string" ||
    value.summary.length > 1000 ||
    !["hourly", "fixed", "mixed"].includes(String(value.type)) ||
    !isPriceItems(value.items)
  ) {
    return false;
  }

  if (value.extras !== undefined) {
    if (
      !isRecord(value.extras) ||
      typeof value.extras.title !== "string" ||
      !isPriceItems(value.extras.items)
    ) {
      return false;
    }
  }
  if (
    value.notes !== undefined &&
    (!Array.isArray(value.notes) || value.notes.some((note) => typeof note !== "string"))
  ) {
    return false;
  }
  if (
    value.contracts !== undefined &&
    (!isRecord(value.contracts) ||
      typeof value.contracts.title !== "string" ||
      typeof value.contracts.text !== "string" ||
      !Array.isArray(value.contracts.options) ||
      value.contracts.options.some((option) => typeof option !== "string"))
  ) {
    return false;
  }
  return JSON.stringify(value).length <= 100_000;
}
