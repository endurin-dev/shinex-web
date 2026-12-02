import { NextResponse } from "next/server";
import { isAdminApiRequest } from "@/lib/admin-api";
import { getBookings } from "@/lib/content-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Sign in to view booking requests." }, { status: 401 });
  }
  try {
    return NextResponse.json({ bookings: await getBookings() });
  } catch (error) {
    console.error("Could not load booking requests:", error);
    return NextResponse.json(
      { error: "Could not load booking requests. Check database setup." },
      { status: 503 },
    );
  }
}
