import { BUSINESS } from "@/data/faqs";

type BookingEmailData = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  propertyType: string;
  bedrooms: number | null;
  bathrooms: number | null;
  frequency: string;
  service: string;
  packageOption: string;
  preferredDate: string;
  timePreference: string;
  notes: string;
};

async function sendEmail({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  text,
}: {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Email provider returned status ${response.status}.`);
  }
}

export async function sendBookingEmails(booking: BookingEmailData) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const adminEmail = process.env.BOOKING_NOTIFICATION_EMAIL || BUSINESS.email;

  if (!apiKey || !from) {
    throw new Error("Booking email delivery is not configured.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
    throw new Error("The booking notification email address is invalid.");
  }

  const propertyDetails = [
    `Property: ${booking.propertyType}`,
    `Address: ${booking.address}, ${booking.suburb}`,
    `Bedrooms: ${booking.bedrooms ?? "Not provided"}`,
    `Bathrooms: ${booking.bathrooms ?? "Not provided"}`,
    `Cleaning frequency: ${booking.frequency}`,
    `Service: ${booking.service}`,
    `Package or option: ${booking.packageOption || "Not specified"}`,
    `Preferred date: ${booking.preferredDate}`,
    `Preferred time: ${booking.timePreference}`,
    `Notes: ${booking.notes || "None"}`,
  ].join("\n");

  const adminEmailText = [
    `A new booking request was submitted (reference #${booking.id}).`,
    "",
    `Customer: ${booking.name}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone}`,
    "",
    propertyDetails,
    "",
    "This is a preferred time request, not a confirmed appointment.",
  ].join("\n");

  const customerEmailText = [
    `Hi ${booking.name},`,
    "",
    `We received your ShineX booking request (reference #${booking.id}).`,
    "",
    propertyDetails,
    "",
    "Your preferred date and time are not confirmed yet. Our team will contact you to confirm availability and the details.",
    "",
    `If you need to update your request, call ${BUSINESS.phone} or reply to this email.`,
    "",
    "ShineX Property Services",
  ].join("\n");

  const results = await Promise.allSettled([
    sendEmail({
      apiKey,
      from,
      to: adminEmail,
      replyTo: booking.email,
      subject: `New booking request #${booking.id} — ${booking.service}`,
      text: adminEmailText,
    }),
    sendEmail({
      apiKey,
      from,
      to: booking.email,
      replyTo: BUSINESS.email,
      subject: `We received your ShineX booking request #${booking.id}`,
      text: customerEmailText,
    }),
  ]);

  const failedNotifications = results.flatMap((result, index) =>
    result.status === "rejected"
      ? [index === 0 ? "the admin notification" : "the customer confirmation"]
      : [],
  );
  if (failedNotifications.length) {
    throw new Error(`Could not send ${failedNotifications.join(" or ")}.`);
  }
}
