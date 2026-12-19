import { randomUUID } from "node:crypto";
import { query } from "@/lib/db";

const imageTypes = new Map([
  ["image/jpeg", { extension: "jpg", signature: (bytes: Buffer) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff }],
  ["image/png", { extension: "png", signature: (bytes: Buffer) => bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) }],
  ["image/webp", { extension: "webp", signature: (bytes: Buffer) => bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" }],
]);

export class ImageUploadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ImageUploadError";
  }
}

export async function saveImageUpload(value: FormDataEntryValue | null) {
  if (!(value instanceof File)) return null;
  const imageType = imageTypes.get(value.type);
  if (!imageType) throw new ImageUploadError("Choose a JPEG, PNG, or WebP image.");
  if (value.size === 0 || value.size > 8 * 1024 * 1024) {
    throw new ImageUploadError("Each image must be smaller than 8 MB.");
  }

  const bytes = Buffer.from(await value.arrayBuffer());
  if (!imageType.signature(bytes)) throw new ImageUploadError("The uploaded file does not match its image type.");

  const fileName = `${randomUUID()}.${imageType.extension}`;
  await query(
    `INSERT INTO uploaded_images (file_name, content_type, data)
     VALUES ($1, $2, $3)
     ON CONFLICT (file_name) DO NOTHING`,
    [fileName, value.type, bytes],
  );
  return `/api/uploads/${fileName}`;
}

export async function removeUploadedImage(url: string) {
  const match = /^\/api\/uploads\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/i.exec(url);
  if (match) {
    await query("DELETE FROM uploaded_images WHERE file_name = $1", [match[1]]);
  }
}

export function isAllowedImageUrl(value: string) {
  if (value.startsWith("/api/uploads/") || (value.startsWith("/") && !value.startsWith("//"))) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
