import type { Metadata } from "next";
import Link from "next/link";
import { getPublicPackages } from "@/lib/content-store";
import BookingForm from "@/components/booking/BookingForm";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./booking.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Book a Cleaning in Perth",
  description:
    "Request a cleaning appointment with ShineX in Perth. Choose a service, share your property details and preferred time, and our team will confirm availability.",
  path: "/booking",
  noIndex: true,
});

export default async function BookingPage() {
  const services = await getPublicPackages();

  return (
    <div className="booking-page">
      <header className="booking-hero">
        <div className="booking-shell">
          <p className="booking-eyebrow">ShineX Property Services · Perth, WA</p>
          <h1>Book a cleaning</h1>
          <p>
            Tell us what you need and choose a preferred date. We’ll review your
            request and contact you to confirm availability.
          </p>
        </div>
      </header>
      <div className="booking-shell booking-content">
        {services.length ? (
          <BookingForm services={services.map(({ slug, title }) => ({ slug, title }))} />
        ) : (
          <div className="booking-unavailable">
            <h2>Online booking is temporarily unavailable.</h2>
            <p>Contact ShineX and we’ll help arrange a suitable cleaning service.</p>
            <Link href="/contact">Contact our team</Link>
          </div>
        )}
      </div>
    </div>
  );
}
