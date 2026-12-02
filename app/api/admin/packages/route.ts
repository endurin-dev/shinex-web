import { NextResponse } from "next/server";
import { isAdminApiRequest, isAllowedAdminMutation } from "@/lib/admin-api";
import { getAdminPackages } from "@/lib/content-store";
import { query } from "@/lib/db";
import { isCategory } from "@/lib/package-validation";
import { ImageUploadError, removeUploadedImage, saveImageUpload } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Sign in to manage pricing packages." }, { status: 401 });
  }
  try {
    return NextResponse.json({ packages: await getAdminPackages() });
  } catch (error) {
    console.error("Could not load pricing packages:", error);
    return NextResponse.json({ error: "Could not load pricing packages. Check database setup." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }

  let uploadedImage = "";
  try {
    let category: unknown;
    let isActive: unknown;
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      const form = await request.formData();
      const rawCategory = form.get("category");
      if (typeof rawCategory !== "string") {
        throw new ImageUploadError("Enter a valid package and price list.");
      }
      try {
        category = JSON.parse(rawCategory);
      } catch {
        throw new ImageUploadError("Enter a valid package and price list.");
      }
      uploadedImage = (await saveImageUpload(form.get("imageFile"))) ?? "";
    } else {
      const parsed: unknown = await request.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new ImageUploadError("Enter a valid package and price list.");
      }
      const body = parsed as { category?: unknown; isActive?: unknown };
      category = body.category;
      isActive = body.isActive;
    }
    if (!isCategory(category) || (isActive !== undefined && typeof isActive !== "boolean")) {
      throw new ImageUploadError("Enter a valid package and price list.");
    }
    const savedCategory = uploadedImage ? { ...category, image: uploadedImage } : category;
    const order = await query<{ next_order: number }>(
      "SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM pricing_packages",
    );
    const { rows } = await query<{ id: number }>(
      `INSERT INTO pricing_packages (slug, data, is_active, sort_order)
       VALUES ($1, $2::jsonb, $3, $4) RETURNING id`,
      [savedCategory.slug, JSON.stringify(savedCategory), isActive !== false, order.rows[0].next_order],
    );
    return NextResponse.json({ id: rows[0].id }, { status: 201 });
  } catch (error) {
    await removeUploadedImage(uploadedImage);
    console.error("Could not create pricing package:", error);
    const duplicate = error instanceof Error && "code" in error && error.code === "23505";
    return NextResponse.json(
      {
        error: duplicate
          ? "A package with that URL slug already exists."
          : error instanceof ImageUploadError
            ? error.message
            : "Could not save this package.",
      },
      { status: duplicate ? 409 : error instanceof ImageUploadError ? 400 : 503 },
    );
  }
}
