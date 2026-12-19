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

const logoUrl = "https://www.shinexproperty.com.au/images/logo.jpg";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emailLayout({
  eyebrow,
  title,
  intro,
  rows,
  footerNote,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  rows: Array<[string, string]>;
  footerNote: string;
}) {
  const rowsHtml = rows
    .map(([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e7edf2;color:#677785;font-size:13px;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e7edf2;color:#172735;font-size:13px;vertical-align:top;">${escapeHtml(value || "Not specified")}</td>
      </tr>`)
    .join("");

  return `
  <!doctype html>
  <html>
    <body style="margin:0;background:#eef3f6;font-family:Arial,Helvetica,sans-serif;color:#172735;">
      <div style="max-width:680px;margin:0 auto;padding:28px 14px;">
        <div style="background:#09233d;padding:24px 32px;">
          <img src="${logoUrl}" alt="ShineX Property Services" style="display:block;height:54px;max-width:220px;object-fit:contain;">
        </div>
        <div style="background:#ffffff;padding:34px 32px;">
          <div style="color:#287eaa;font-size:11px;font-weight:bold;letter-spacing:1.8px;text-transform:uppercase;">${escapeHtml(eyebrow)}</div>
          <h1 style="margin:10px 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:34px;line-height:1.08;font-weight:normal;color:#09233d;">${escapeHtml(title)}</h1>
          <p style="margin:0 0 24px;color:#617181;font-size:15px;line-height:1.65;">${escapeHtml(intro)}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border-top:2px solid #65c8eb;">
            ${rowsHtml}
          </table>
          <p style="margin:24px 0 0;color:#617181;font-size:13px;line-height:1.65;">${escapeHtml(footerNote)}</p>
        </div>
        <div style="background:#061624;padding:22px 32px;color:#b9c7d2;font-size:12px;line-height:1.7;">
          <strong style="color:#ffffff;">ShineX Property Services</strong><br>
          ${escapeHtml(BUSINESS.phone)} &nbsp;|&nbsp; ${escapeHtml(BUSINESS.email)}<br>
          Perth, Western Australia
        </div>
      </div>
    </body>
  </html>`;
}

async function sendEmail({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  text,
  html,
}: {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text, html }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Email provider returned status ${response.status}.`);
  }
}

export async function sendBookingEmails(booking: BookingEmailData) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const adminEmail = BUSINESS.email;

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

  const bookingRows: Array<[string, string]> = [
    ["Reference", `#${booking.id}`],
    ["Customer", booking.name],
    ["Email", booking.email],
    ["Phone", booking.phone],
    ["Service", booking.service],
    ["Package / option", booking.packageOption],
    ["Property", booking.propertyType],
    ["Address", `${booking.address}, ${booking.suburb}`],
    ["Bedrooms", String(booking.bedrooms ?? "")],
    ["Bathrooms", String(booking.bathrooms ?? "")],
    ["Frequency", booking.frequency],
    ["Preferred date", booking.preferredDate],
    ["Preferred time", booking.timePreference],
    ["Notes", booking.notes],
  ];

  const adminHtml = emailLayout({
    eyebrow: "New booking request",
    title: `Booking #${booking.id}`,
    intro: "A new booking request has been submitted through the ShineX website.",
    rows: bookingRows,
    footerNote: "This is a preferred-time request and is not yet a confirmed appointment. Reply to this email to contact the customer.",
  });

  const customerHtml = emailLayout({
    eyebrow: "Booking request received",
    title: "Thank you for contacting ShineX",
    intro: `Hi ${booking.name}, we have received your booking request and will contact you to confirm availability and final details.`,
    rows: bookingRows,
    footerNote: `If you need to update this request, call ${BUSINESS.phone} or reply to this email. Your preferred date and time are not confirmed until our team contacts you.`,
  });

  const results = await Promise.allSettled([
    sendEmail({
      apiKey,
      from,
      to: adminEmail,
      replyTo: booking.email,
      subject: `New booking request #${booking.id} — ${booking.service}`,
      text: adminEmailText,
      html: adminHtml,
    }),
    sendEmail({
      apiKey,
      from,
      to: booking.email,
      replyTo: BUSINESS.email,
      subject: `We received your ShineX booking request #${booking.id}`,
      text: customerEmailText,
      html: customerHtml,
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

type QuoteEmailData = {
  id: number;
  name: string;
  email: string;
  phone: string;
  suburb: string;
  service: string;
  packageOption: string;
  details: string;
  preferredDate: string;
};

export async function sendQuoteEmails(quote: QuoteEmailData) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const adminEmail = BUSINESS.email;

  if (!apiKey || !from) throw new Error("Quote email delivery is not configured.");

  const quoteRows: Array<[string, string]> = [
    ["Reference", `#${quote.id}`],
    ["Name", quote.name],
    ["Email", quote.email],
    ["Phone", quote.phone],
    ["Suburb", quote.suburb],
    ["Service", quote.service],
    ["Package / option", quote.packageOption],
    ["Preferred date", quote.preferredDate],
    ["Details", quote.details],
  ];

  const textRows = quoteRows.map(([label, value]) => `${label}: ${value || "Not specified"}`).join("\n");
  const adminHtml = emailLayout({
    eyebrow: "New quote request",
    title: `Quote #${quote.id}`,
    intro: "A new cleaning quote request has been submitted through the ShineX website.",
    rows: quoteRows,
    footerNote: "Reply to this email to contact the customer.",
  });
  const customerHtml = emailLayout({
    eyebrow: "Quote request received",
    title: "Thank you for your enquiry",
    intro: `Hi ${quote.name}, we have received your quote request and a member of the ShineX team will be in touch.`,
    rows: quoteRows,
    footerNote: `If you need to update this request, call ${BUSINESS.phone} or reply to this email.`,
  });

  const adminText = `A new quote request was submitted (reference #${quote.id}).\n\n${textRows}`;
  const customerText = `Hi ${quote.name},\n\nWe received your ShineX quote request (reference #${quote.id}).\n\n${textRows}\n\nOur team will contact you with next steps.\n\nShineX Property Services`;

  const results = await Promise.allSettled([
    sendEmail({
      apiKey,
      from,
      to: adminEmail,
      replyTo: quote.email,
      subject: `New quote request #${quote.id} — ${quote.service}`,
      text: adminText,
      html: adminHtml,
    }),
    sendEmail({
      apiKey,
      from,
      to: quote.email,
      replyTo: BUSINESS.email,
      subject: `We received your ShineX quote request #${quote.id}`,
      text: customerText,
      html: customerHtml,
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
