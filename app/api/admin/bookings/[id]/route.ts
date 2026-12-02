import { NextResponse } from "next/server";
import { isAllowedAdminMutation } from "@/lib/admin-api";
import { query } from "@/lib/db";

export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };
const statuses = new Set(["new", "confirmed", "completed", "cancelled"]);

function parseId(value: string) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function PATCH(request: Request, { params }: Context) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Choose a valid booking status." }, { status: 400 });
    }
    const body = parsed as { status?: unknown };
    if (typeof body.status !== "string" || !statuses.has(body.status)) {
      return NextResponse.json({ error: "Choose a valid booking status." }, { status: 400 });
    }
    const result = await query(
      "UPDATE bookings SET status = $2, updated_at = NOW() WHERE id = $1",
      [id, body.status],
    );
    return result.rowCount === 1
      ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: "Booking not found." }, { status: 404 });
  } catch (error) {
    console.error("Could not update booking status:", error);
    return NextResponse.json({ error: "Could not update booking status." }, { status: 503 });
  }
}

export async function DELETE(request: Request, { params }: Context) {
  if (!isAllowedAdminMutation(request)) {
    return NextResponse.json({ error: "Your admin session is not valid." }, { status: 403 });
  }
  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  try {
    const result = await query("DELETE FROM bookings WHERE id = $1", [id]);
    return result.rowCount === 1
      ? NextResponse.json({ ok: true })
      : NextResponse.json({ error: "Booking not found." }, { status: 404 });
  } catch (error) {
    console.error("Could not delete booking:", error);
    return NextResponse.json({ error: "Could not delete booking." }, { status: 503 });
  }
}
