import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ file: string }> };

export async function GET(_request: Request, { params }: Context) {
  const fileName = (await params).file;
  if (!/^[a-f0-9-]{36}\.(?:jpg|png|webp)$/i.test(fileName)) {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }

  try {
    const { rows } = await query<{ data: Buffer; content_type: string }>(
      "SELECT data, content_type FROM uploaded_images WHERE file_name = $1",
      [fileName],
    );
    if (rows[0]) {
      return new NextResponse(new Uint8Array(rows[0].data), {
        headers: {
          "Content-Type": rows[0].content_type,
          "Cache-Control": "public, max-age=86400, immutable",
        },
      });
    }

    const legacyPath = resolve(process.cwd(), "public", "uploads", fileName);
    try {
      const bytes = await readFile(legacyPath);
      const contentType = fileName.endsWith(".png")
        ? "image/png"
        : fileName.endsWith(".jpg")
          ? "image/jpeg"
          : "image/webp";
      return new NextResponse(new Uint8Array(bytes), {
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=86400",
        },
      });
    } catch {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
  } catch (error) {
    console.error("Could not load uploaded image:", error);
    return NextResponse.json({ error: "Could not load image." }, { status: 503 });
  }
}
