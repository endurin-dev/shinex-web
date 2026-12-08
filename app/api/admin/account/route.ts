import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { isAdminApiRequest, isAllowedAdminMutation } from "@/lib/admin-api";
import { query } from "@/lib/db";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  }

  const result = await query<{ email: string; updated_at: string }>(
    "SELECT email, updated_at FROM admin_accounts WHERE id = 1",
  );
  if (!result.rows[0]) {
    return NextResponse.json({ error: "Admin account is not configured." }, { status: 404 });
  }

  return NextResponse.json({ account: result.rows[0] });
}

export async function PATCH(request: Request) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Please sign in to continue." }, { status: 401 });
  }

  const body = await request.json() as {
    email?: unknown;
    currentPassword?: unknown;
    newPassword?: unknown;
  };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

  if (email.length < 3 || email.length > 254 || !email.includes("@")) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (newPassword && newPassword.length < 12) {
    return NextResponse.json(
      { error: "New password must be at least 12 characters." },
      { status: 400 },
    );
  }

  const result = await query<{ email: string; password_hash: string }>(
    "SELECT email, password_hash FROM admin_accounts WHERE id = 1",
  );
  const account = result.rows[0];
  if (!account) {
    return NextResponse.json({ error: "Admin account is not configured." }, { status: 404 });
  }

  if (newPassword) {
    if (!currentPassword) {
      return NextResponse.json(
        { error: "Enter your current password to set a new password." },
        { status: 400 },
      );
    }
    const passwordMatches = await bcrypt.compare(currentPassword, account.password_hash);
    if (!passwordMatches) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }
  }

  const passwordHash = newPassword
    ? await bcrypt.hash(newPassword, 12)
    : account.password_hash;

  try {
    await query(
      `UPDATE admin_accounts
       SET email = $1, password_hash = $2, updated_at = NOW()
       WHERE id = 1`,
      [email, passwordHash],
    );
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "23505") {
      return NextResponse.json({ error: "That email address is already in use." }, { status: 409 });
    }
    throw error;
  }

  return NextResponse.json({ ok: true, account: { email } });
}
