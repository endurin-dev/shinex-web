"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

type ServiceOption = { slug: string; title: string };
type Values = {
  serviceSlug: string;
  packageOption: string;
  propertyType: string;
  frequency: string;
  bedrooms: string;
  bathrooms: string;
  address: string;
  suburb: string;
  preferredDate: string;
  timePreference: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  website: string;
};
type StringField = keyof Values;
type Props = { services: ServiceOption[]; initialService?: string };

const steps = ["Service", "Property & time", "Your details", "Review"];
const initialValues: Values = {
  serviceSlug: "",
  packageOption: "",
  propertyType: "",
  frequency: "One-off",
  bedrooms: "",
  bathrooms: "",
  address: "",
  suburb: "",
  preferredDate: "",
  timePreference: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
  website: "",
};

function getTomorrowInPerth() {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Perth",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const tomorrow = new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day) + 1));
  return tomorrow.toISOString().slice(0, 10);
}

function displayDate(value: string) {
  if (!value) return "Not selected";
  return new Intl.DateTimeFormat("en-AU", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

export default function BookingForm({ services, initialService = "" }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    ...initialValues,
    serviceSlug: services.some((service) => service.slug === initialService) ? initialService : "",
  });
  const [step, setStep] = useState(0);
  const [minimumDate, setMinimumDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [bookingId, setBookingId] = useState<number | null>(null);
  const [emailStatus, setEmailStatus] = useState<"sent" | "failed" | null>(null);

  useEffect(() => setMinimumDate(getTomorrowInPerth()), []);

  const selectedService = useMemo(
    () => services.find((service) => service.slug === values.serviceSlug),
    [services, values.serviceSlug],
  );

  function update(field: StringField) {
    return (
      event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => setValues((current) => ({ ...current, [field]: event.target.value }));
  }

  function nextStep() {
    if (!formRef.current?.reportValidity()) return;
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function previousStep() {
    setError("");
    setStep((current) => Math.max(current - 1, 0));
  }

  function editStep(next: number) {
    setError("");
    setStep(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== steps.length - 1 || !formRef.current?.reportValidity()) return;
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { error?: string; id?: number; emailStatus?: "sent" | "failed" };
      if (!response.ok || !result.id) {
        throw new Error(result.error || "Your booking request could not be submitted.");
      }
      setBookingId(result.id);
      setEmailStatus(result.emailStatus === "sent" ? "sent" : "failed");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Your booking request could not be submitted.");
    } finally {
      setSubmitting(false);
    }
  }

  if (bookingId !== null) {
    return (
      <section className="booking-success" role="status" aria-live="polite">
        <span className="booking-success-mark" aria-hidden="true">✓</span>
        <p className="booking-eyebrow">Request received</p>
        <h2>Thanks, {values.name}.</h2>
        <p>
          Your request <strong>#{bookingId}</strong> is with the ShineX team.
          The preferred date and time are not confirmed until we contact you.
        </p>
        {emailStatus === "sent" ? (
          <p className="booking-email-note">
            We’ve sent a copy to your email and notified the ShineX team.
          </p>
        ) : (
          <p className="booking-email-warning" role="alert">
            Your request is saved, but we couldn’t send the email notifications.
            Please call ShineX on <a href="tel:+61405101516">+61 405 101 516</a> if you
            need a prompt confirmation.
          </p>
        )}
        <Link href="/" className="booking-secondary-link">Return to home</Link>
      </section>
    );
  }

  return (
    <form className="booking-form" ref={formRef} onSubmit={submit}>
      <ol className="booking-progress" aria-label="Booking request steps">
        {steps.map((label, index) => (
          <li
            key={label}
            className={index === step ? "is-current" : index < step ? "is-complete" : ""}
            aria-current={index === step ? "step" : undefined}
          >
            <span>{index < step ? "✓" : index + 1}</span>
            <small>{label}</small>
          </li>
        ))}
      </ol>

      <div className="booking-form-body">
        {step === 0 && (
          <section className="booking-step" aria-labelledby="booking-step-service">
            <p className="booking-step-count">STEP 1 OF 4</p>
            <h2 id="booking-step-service">What would you like cleaned?</h2>
            <p>Select a service and tell us a little about the property.</p>
            <div className="booking-fields">
              <label>
                Cleaning service
                <select value={values.serviceSlug} onChange={update("serviceSlug")} required>
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => (
                    <option value={service.slug} key={service.slug}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label>
                Property type
                <select value={values.propertyType} onChange={update("propertyType")} required>
                  <option value="" disabled>Select property type</option>
                  <option>House</option>
                  <option>Apartment / unit</option>
                  <option>Office / commercial premises</option>
                  <option>Restaurant / food premises</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                How often?
                <select value={values.frequency} onChange={update("frequency")} required>
                  <option>One-off</option>
                  <option>Weekly</option>
                  <option>Fortnightly</option>
                  <option>Monthly</option>
                </select>
              </label>
              <label>
                Package or requested option <span>(optional)</span>
                <input
                  value={values.packageOption}
                  onChange={update("packageOption")}
                  maxLength={160}
                  placeholder="For example, 3-bedroom end-of-lease clean"
                />
              </label>
              <label>
                Bedrooms <span>(optional)</span>
                <input type="number" min="0" max="100" step="1" value={values.bedrooms} onChange={update("bedrooms")} />
              </label>
              <label>
                Bathrooms <span>(optional)</span>
                <input type="number" min="0" max="100" step="1" value={values.bathrooms} onChange={update("bathrooms")} />
              </label>
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="booking-step" aria-labelledby="booking-step-location">
            <p className="booking-step-count">STEP 2 OF 4</p>
            <h2 id="booking-step-location">Where and when?</h2>
            <p>Choose your preferred date and time. We’ll confirm availability with you.</p>
            <div className="booking-fields">
              <label className="booking-field-wide">
                Street address
                <input
                  value={values.address}
                  onChange={update("address")}
                  autoComplete="street-address"
                  maxLength={200}
                  required
                />
              </label>
              <label>
                Suburb
                <input
                  value={values.suburb}
                  onChange={update("suburb")}
                  autoComplete="address-level2"
                  maxLength={120}
                  required
                />
              </label>
              <label>
                Preferred date
                <input
                  type="date"
                  min={minimumDate}
                  value={values.preferredDate}
                  onChange={update("preferredDate")}
                  required
                />
              </label>
              <label className="booking-field-wide">
                Preferred arrival time
                <select value={values.timePreference} onChange={update("timePreference")} required>
                  <option value="" disabled>Select a time preference</option>
                  <option>Morning (7 am–12 pm)</option>
                  <option>Afternoon (12 pm–4 pm)</option>
                  <option>Late afternoon (4 pm–7 pm)</option>
                  <option>Flexible</option>
                </select>
                <small>Sunday appointments are by arrangement.</small>
              </label>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="booking-step" aria-labelledby="booking-step-contact">
            <p className="booking-step-count">STEP 3 OF 4</p>
            <h2 id="booking-step-contact">How can we reach you?</h2>
            <p>We’ll use these details to confirm your request and discuss the job.</p>
            <div className="booking-fields">
              <label>
                Full name
                <input value={values.name} onChange={update("name")} autoComplete="name" maxLength={120} required />
              </label>
              <label>
                Email address
                <input type="email" value={values.email} onChange={update("email")} autoComplete="email" maxLength={254} required />
              </label>
              <label className="booking-field-wide">
                Phone number
                <input type="tel" value={values.phone} onChange={update("phone")} autoComplete="tel" maxLength={40} required />
              </label>
              <label className="booking-field-wide">
                Anything else we should know? <span>(optional)</span>
                <textarea rows={4} value={values.notes} onChange={update("notes")} maxLength={2000} placeholder="Access instructions, areas to prioritise, or other details" />
              </label>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="booking-step" aria-labelledby="booking-step-review">
            <p className="booking-step-count">STEP 4 OF 4</p>
            <h2 id="booking-step-review">Review your request</h2>
            <p>Check the details before sending your booking request.</p>
            <div className="booking-review">
              <div><h3>Service</h3><button type="button" onClick={() => editStep(0)}>Edit</button></div>
              <dl>
                <dt>Cleaning service</dt><dd>{selectedService?.title || "Not selected"}</dd>
                <dt>Property type</dt><dd>{values.propertyType}</dd>
                <dt>Cleaning frequency</dt><dd>{values.frequency}</dd>
                {values.packageOption && <><dt>Package / option</dt><dd>{values.packageOption}</dd></>}
                {(values.bedrooms || values.bathrooms) && (
                  <><dt>Bedrooms / bathrooms</dt><dd>{values.bedrooms || "—"} / {values.bathrooms || "—"}</dd></>
                )}
              </dl>
              <div><h3>Location and preferred time</h3><button type="button" onClick={() => editStep(1)}>Edit</button></div>
              <dl>
                <dt>Address</dt><dd>{values.address}, {values.suburb}</dd>
                <dt>Preferred date</dt><dd>{displayDate(values.preferredDate)}</dd>
                <dt>Preferred time</dt><dd>{values.timePreference}</dd>
              </dl>
              <div><h3>Contact</h3><button type="button" onClick={() => editStep(2)}>Edit</button></div>
              <dl>
                <dt>Name</dt><dd>{values.name}</dd>
                <dt>Email</dt><dd>{values.email}</dd>
                <dt>Phone</dt><dd>{values.phone}</dd>
                {values.notes && <><dt>Notes</dt><dd>{values.notes}</dd></>}
              </dl>
            </div>
            <label className="booking-confirm">
              <input type="checkbox" required />
              <span>I understand this is a booking request. ShineX will confirm the appointment date and time with me.</span>
            </label>
          </section>
        )}

        <label className="booking-honeypot" aria-hidden="true">
          Website
          <input name="website" value={values.website} onChange={update("website")} tabIndex={-1} autoComplete="off" />
        </label>

        {error && <p className="booking-error" role="alert">{error}</p>}

        <div className="booking-form-actions">
          {step > 0 ? (
            <button type="button" className="booking-back" onClick={previousStep}>Back</button>
          ) : <span />}
          {step < steps.length - 1 ? (
            <button type="button" className="booking-next" onClick={nextStep}>Continue</button>
          ) : (
            <button type="submit" className="booking-next" disabled={submitting}>
              {submitting ? "Sending request…" : "Submit booking request"}
            </button>
          )}
        </div>
        <p className="booking-disclaimer">
          No payment is taken online. Your requested time is subject to confirmation by the ShineX team.
        </p>
      </div>
    </form>
  );
}
