import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin-auth";
import { query } from "@/lib/db";
import { getClientAddress } from "@/lib/admin-api";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendQuoteEmails } from "@/lib/booking-email";

export const runtime = "nodejs";

type QuoteBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  suburb?: unknown;
  service?: unknown;
  packageOption?: unknown;
  details?: unknown;
  preferredDate?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }
  const limit = checkRateLimit(`quote:${getClientAddress(request)}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many quote requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "The quote request was invalid." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "The quote request was invalid." }, { status: 400 });
  }
  const body = parsed as QuoteBody;

  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ error: "The quote request could not be accepted." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 40);
  const suburb = clean(body.suburb, 120);
  const service = clean(body.service, 160);
  const packageOption = clean(body.packageOption, 160);
  const details = clean(body.details, 3000);
  const preferredDate = clean(body.preferredDate, 10);

  if (
    !name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !suburb ||
    !service
  ) {
    return NextResponse.json({ error: "Complete the required quote request fields." }, { status: 400 });
  }
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return NextResponse.json({ error: "Choose a valid preferred date." }, { status: 400 });
  }

  try {
    const { rows } = await query<{ id: number }>(
      `INSERT INTO quote_requests
        (name, email, phone, suburb, service, package_option, details, preferred_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NULLIF($8, '')::date)
       RETURNING id`,
      [name, email, phone, suburb, service, packageOption, details, preferredDate],
    );
    const id = rows[0].id;
    let emailStatus: "sent" | "failed" = "sent";
    try {
      await sendQuoteEmails({
        id,
        name,
        email,
        phone,
        suburb,
        service,
        packageOption,
        details,
        preferredDate,
      });
    } catch (error) {
      emailStatus = "failed";
      console.error(`Quote #${id} was saved, but notification emails were not sent:`, error);
    }
    return NextResponse.json({ ok: true, id, emailStatus }, { status: 201 });
  } catch (error) {
    console.error("Quote request could not be saved:", error);
    return NextResponse.json(
      { error: "Quote requests are temporarily unavailable. Please call us instead." },
      { status: 503 },
    );
  }
}
