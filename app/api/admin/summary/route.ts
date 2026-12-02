import { NextResponse } from "next/server";
import { isAdminApiRequest } from "@/lib/admin-api";
import { query } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Sign in to view the dashboard." }, { status: 401 });
  }

  try {
    const [packages, gallery, quotes, recent, bookings, newBookings] = await Promise.all([
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM pricing_packages"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM gallery_items"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM quote_requests"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM quote_requests WHERE status = 'new'"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM bookings"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM bookings WHERE status = 'new'"),
    ]);
    return NextResponse.json({
      packages: Number(packages.rows[0].count),
      galleryItems: Number(gallery.rows[0].count),
      quoteRequests: Number(quotes.rows[0].count),
      newRequests: Number(recent.rows[0].count),
      bookings: Number(bookings.rows[0].count),
      newBookings: Number(newBookings.rows[0].count),
    });
  } catch (error) {
    console.error("Could not load dashboard summary:", error);
    return NextResponse.json({ error: "Could not load dashboard data. Check database setup." }, { status: 503 });
  }
}
