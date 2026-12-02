import { NextResponse } from "next/server";
import { isAdminApiRequest, isAllowedAdminMutation } from "@/lib/admin-api";
import { getAdminGallery } from "@/lib/content-store";
import { query } from "@/lib/db";
import { ImageUploadError, removeUploadedImage, saveImageUpload } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Sign in to manage gallery images." }, { status: 401 });
  }
  try {
    return NextResponse.json({ items: await getAdminGallery() });
  } catch (error) {
    console.error("Could not load before/after images:", error);
    return NextResponse.json({ error: "Could not load gallery items. Check database setup." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }

  let beforeUrl = "";
  let afterUrl = "";
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim().slice(0, 160);
    if (!title) return NextResponse.json({ error: "Enter a gallery title." }, { status: 400 });

    beforeUrl = (await saveImageUpload(form.get("beforeFile"))) ?? "";
    afterUrl = (await saveImageUpload(form.get("afterFile"))) ?? "";
    if (!beforeUrl || !afterUrl) {
      throw new ImageUploadError("Choose both before and after images.");
    }

    const order = await query<{ next_order: number }>(
      "SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM gallery_items",
    );
    const { rows } = await query<{ id: number }>(
      `INSERT INTO gallery_items (title, before_image, after_image, sort_order)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [title, beforeUrl, afterUrl, order.rows[0].next_order],
    );
    return NextResponse.json({ id: rows[0].id }, { status: 201 });
  } catch (error) {
    await Promise.all([removeUploadedImage(beforeUrl), removeUploadedImage(afterUrl)]);
    console.error("Could not create before/after item:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not save gallery item." },
      { status: error instanceof ImageUploadError ? 400 : 503 },
    );
  }
}
