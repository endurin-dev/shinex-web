import { NextResponse } from "next/server";
import { isAllowedAdminMutation } from "@/lib/admin-api";
import { query } from "@/lib/db";
import { isCategory } from "@/lib/package-validation";
import { ImageUploadError, removeUploadedImage, saveImageUpload } from "@/lib/uploads";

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
  if (!id) return NextResponse.json({ error: "Package not found." }, { status: 404 });

  let uploadedImage = "";
  let updated = false;
  try {
    let body: { category?: unknown; isActive?: unknown; sortOrder?: unknown };
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      const form = await request.formData();
      const rawCategory = form.get("category");
      if (typeof rawCategory !== "string") {
        throw new ImageUploadError("Package information is invalid.");
      }
      let category: unknown;
      try {
        category = JSON.parse(rawCategory);
      } catch {
        throw new ImageUploadError("Package information is invalid.");
      }
      body = { category };
      uploadedImage = (await saveImageUpload(form.get("imageFile"))) ?? "";
    } else {
      const parsed: unknown = await request.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new ImageUploadError("Package information is invalid.");
      }
      body = parsed as { category?: unknown; isActive?: unknown; sortOrder?: unknown };
    }
    if (
      (body.category !== undefined && !isCategory(body.category)) ||
      (body.isActive !== undefined && typeof body.isActive !== "boolean") ||
      (body.sortOrder !== undefined &&
        (typeof body.sortOrder !== "number" || !Number.isInteger(body.sortOrder) || body.sortOrder < 0))
    ) {
      throw new ImageUploadError("Package information is invalid.");
    }
    const current = await query<{ data: unknown }>(
      "SELECT data FROM pricing_packages WHERE id = $1",
      [id],
    );
    if (!current.rows[0]) {
      await removeUploadedImage(uploadedImage);
      uploadedImage = "";
      return NextResponse.json({ error: "Package not found." }, { status: 404 });
    }
    const storedCategory = current.rows[0].data;
    if (!isCategory(storedCategory)) throw new Error("Stored package data is invalid.");
    const submittedCategory = body.category ?? storedCategory;
    if (!isCategory(submittedCategory)) {
      throw new ImageUploadError("Package information is invalid.");
    }
    const category = uploadedImage
      ? { ...submittedCategory, image: uploadedImage }
      : submittedCategory;
    const result = await query(
      `UPDATE pricing_packages SET slug = $2, data = $3::jsonb,
         is_active = COALESCE($4, is_active),
         sort_order = COALESCE($5, sort_order),
         updated_at = NOW()
       WHERE id = $1`,
      [
        id,
        category.slug,
        JSON.stringify(category),
        body.isActive ?? null,
        body.sortOrder ?? null,
      ],
    );
    if (result.rowCount !== 1) {
      await removeUploadedImage(uploadedImage);
      uploadedImage = "";
      return NextResponse.json({ error: "Package not found." }, { status: 404 });
    }
    updated = true;
    if (storedCategory.image !== category.image) {
      await removeUploadedImage(storedCategory.image ?? "");
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (!updated) await removeUploadedImage(uploadedImage);
    console.error("Could not update pricing package:", error);
    const duplicate = error instanceof Error && "code" in error && error.code === "23505";
    return NextResponse.json(
      {
        error: duplicate
          ? "A package with that URL slug already exists."
          : error instanceof ImageUploadError
            ? error.message
            : "Could not update this package.",
      },
      { status: duplicate ? 409 : error instanceof ImageUploadError ? 400 : 503 },
    );
  }
}

export async function DELETE(request: Request, { params }: Context) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Package not found." }, { status: 404 });
  try {
    const { rows } = await query<{ data: unknown }>(
      "DELETE FROM pricing_packages WHERE id = $1 RETURNING data",
      [id],
    );
    if (!rows[0]) return NextResponse.json({ error: "Package not found." }, { status: 404 });
    if (isCategory(rows[0].data)) await removeUploadedImage(rows[0].data.image ?? "");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Could not delete pricing package:", error);
    return NextResponse.json({ error: "Could not delete this package." }, { status: 503 });
  }
}
