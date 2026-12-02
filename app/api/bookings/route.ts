import { NextResponse } from "next/server";
import { sendBookingEmails } from "@/lib/booking-email";
import { getClientAddress } from "@/lib/admin-api";
import { isSameOriginRequest } from "@/lib/admin-auth";
import { query } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { getPublicPackages } from "@/lib/content-store";

export const runtime = "nodejs";

type BookingBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  address?: unknown;
  suburb?: unknown;
  propertyType?: unknown;
  bedrooms?: unknown;
  bathrooms?: unknown;
  frequency?: unknown;
  serviceSlug?: unknown;
  packageOption?: unknown;
  preferredDate?: unknown;
  timePreference?: unknown;
  notes?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function parseRoomCount(value: unknown): number | null | undefined {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "number" && typeof value !== "string") return undefined;
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= 100 ? parsed : undefined;
}

function getPerthDate() {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Perth",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function isValidFutureDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value &&
    value > getPerthDate();
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }
  const limit = checkRateLimit(`booking:${getClientAddress(request)}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many booking requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "The booking request was invalid." }, { status: 400 });
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return NextResponse.json({ error: "The booking request was invalid." }, { status: 400 });
  }
  const body = parsed as BookingBody;
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ error: "The booking request could not be accepted." }, { status: 400 });
  }

  const booking = {
    name: clean(body.name, 120),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 40),
    address: clean(body.address, 200),
    suburb: clean(body.suburb, 120),
    propertyType: clean(body.propertyType, 80),
    bedrooms: parseRoomCount(body.bedrooms),
    bathrooms: parseRoomCount(body.bathrooms),
    frequency: clean(body.frequency, 40),
    serviceSlug: clean(body.serviceSlug, 80),
    packageOption: clean(body.packageOption, 160),
    preferredDate: clean(body.preferredDate, 10),
    timePreference: clean(body.timePreference, 80),
    notes: clean(body.notes, 2000),
  };

  const validPropertyTypes = new Set([
    "House",
    "Apartment / unit",
    "Office / commercial premises",
    "Restaurant / food premises",
    "Other",
  ]);
  const validFrequencies = new Set(["One-off", "Weekly", "Fortnightly", "Monthly"]);
  const validTimePreferences = new Set([
    "Morning (7 am–12 pm)",
    "Afternoon (12 pm–4 pm)",
    "Late afternoon (4 pm–7 pm)",
    "Flexible",
  ]);

  if (
    !booking.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email) ||
    booking.phone.replace(/\D/g, "").length < 8 ||
    !booking.address ||
    !booking.suburb ||
    !validPropertyTypes.has(booking.propertyType) ||
    !validFrequencies.has(booking.frequency) ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(booking.serviceSlug) ||
    booking.bedrooms === undefined ||
    booking.bathrooms === undefined ||
    !isValidFutureDate(booking.preferredDate) ||
    !validTimePreferences.has(booking.timePreference)
  ) {
    return NextResponse.json(
      { error: "Complete the required booking details and choose a future date." },
      { status: 400 },
    );
  }
  const bedrooms = booking.bedrooms ?? null;
  const bathrooms = booking.bathrooms ?? null;

  try {
    const services = await getPublicPackages();
    const service = services.find((item) => item.slug === booking.serviceSlug);
    if (!service) {
      return NextResponse.json({ error: "Choose an available cleaning service." }, { status: 400 });
    }

    const { rows } = await query<{ id: number }>(
      `INSERT INTO bookings
        (name, email, phone, address, suburb, property_type, bedrooms, bathrooms,
         frequency, service_slug, service, package_option, preferred_date,
         time_preference, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::date, $14, $15)
       RETURNING id`,
      [
        booking.name,
        booking.email,
        booking.phone,
        booking.address,
        booking.suburb,
        booking.propertyType,
        bedrooms,
        bathrooms,
        booking.frequency,
        service.slug,
        service.title,
        booking.packageOption,
        booking.preferredDate,
        booking.timePreference,
        booking.notes,
      ],
    );
    const id = rows[0].id;
    let emailStatus: "sent" | "failed" = "failed";

    try {
      await sendBookingEmails({
        id,
        ...booking,
        bedrooms,
        bathrooms,
        service: service.title,
      });
      await query("UPDATE bookings SET email_status = 'sent' WHERE id = $1", [id]);
      emailStatus = "sent";
    } catch (error) {
      console.error(`Booking #${id} was saved, but notification emails were not sent:`, error);
      try {
        await query("UPDATE bookings SET email_status = 'failed' WHERE id = $1", [id]);
      } catch (statusError) {
        console.error(`Could not update email status for booking #${id}:`, statusError);
      }
    }

    return NextResponse.json({ ok: true, id, emailStatus }, { status: 201 });
  } catch (error) {
    console.error("Booking request could not be saved:", error);
    return NextResponse.json(
      { error: "Booking requests are temporarily unavailable. Please contact ShineX directly." },
      { status: 503 },
    );
  }
}
