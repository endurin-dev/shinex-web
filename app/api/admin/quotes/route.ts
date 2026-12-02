import { NextResponse } from "next/server";
import { isAdminApiRequest } from "@/lib/admin-api";
import { getQuoteRequests } from "@/lib/content-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isAdminApiRequest(request)) {
    return NextResponse.json({ error: "Sign in to view quote requests." }, { status: 401 });
  }
  try {
    return NextResponse.json({ requests: await getQuoteRequests() });
  } catch (error) {
    console.error("Could not load quote requests:", error);
    return NextResponse.json({ error: "Could not load quote requests. Check database setup." }, { status: 503 });
  }
}
