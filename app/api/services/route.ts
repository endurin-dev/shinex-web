import { NextResponse } from "next/server";
import { getPublicPackages } from "@/lib/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ services: await getPublicPackages() });
  } catch (error) {
    console.error("Could not load public services:", error);
    return NextResponse.json({ error: "Could not load services." }, { status: 503 });
  }
}
