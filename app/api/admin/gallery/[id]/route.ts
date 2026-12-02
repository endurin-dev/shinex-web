import { NextResponse } from "next/server";
import { isAllowedAdminMutation } from "@/lib/admin-api";
import { query } from "@/lib/db";
import { ImageUploadError, isAllowedImageUrl, removeUploadedImage, saveImageUpload } from "@/lib/uploads";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

function parseId(value: string) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function PATCH(request: Request, { params }: Context) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });

  let newBefore = "";
  let newAfter = "";
  let updated = false;
  try {
    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim().slice(0, 160);
    if (!title) return NextResponse.json({ error: "Enter a gallery title." }, { status: 400 });
    const existing = await query<{
      before_image: string;
      after_image: string;
    }>("SELECT before_image, after_image FROM gallery_items WHERE id = $1", [id]);
    if (!existing.rows[0]) return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });

    newBefore = (await saveImageUpload(form.get("beforeFile"))) ?? "";
    newAfter = (await saveImageUpload(form.get("afterFile"))) ?? "";
    const beforeUrl = newBefore || existing.rows[0].before_image;
    const afterUrl = newAfter || existing.rows[0].after_image;
    if (!isAllowedImageUrl(beforeUrl) || !isAllowedImageUrl(afterUrl)) {
      throw new ImageUploadError("Image URLs must be local paths or HTTPS URLs.");
    }

    await query(
      `UPDATE gallery_items SET title = $2, before_image = $3, after_image = $4, updated_at = NOW()
       WHERE id = $1`,
      [id, title, beforeUrl, afterUrl],
    );
    updated = true;
    await Promise.all([
      newBefore ? removeUploadedImage(existing.rows[0].before_image) : Promise.resolve(),
      newAfter ? removeUploadedImage(existing.rows[0].after_image) : Promise.resolve(),
    ]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (!updated) await Promise.all([removeUploadedImage(newBefore), removeUploadedImage(newAfter)]);
    console.error("Could not update before/after item:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update gallery item." },
      { status: error instanceof ImageUploadError ? 400 : 503 },
    );
  }
}

export async function DELETE(request: Request, { params }: Context) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
  try {
    const { rows } = await query<{ before_image: string; after_image: string }>(
      "DELETE FROM gallery_items WHERE id = $1 RETURNING before_image, after_image",
      [id],
    );
    if (!rows[0]) return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    await Promise.all([removeUploadedImage(rows[0].before_image), removeUploadedImage(rows[0].after_image)]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Could not delete before/after item:", error);
    return NextResponse.json({ error: "Could not delete gallery item." }, { status: 503 });
  }
}
