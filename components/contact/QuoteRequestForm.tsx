"use client";

import { useState } from "react";
import { BUSINESS } from "@/data/faqs";

type ServiceOption = { slug: string; title: string };
type Props = { initialService?: string; initialItem?: string; services: ServiceOption[] };

export default function QuoteRequestForm({
  initialService = "",
  initialItem = "",
  services,
}: Props) {
  const selectedService =
    services.find((service) => service.slug === initialService || service.title === initialService)?.title ?? "";
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    service: selectedService,
    packageOption: initialItem,
    preferredDate: "",
    details: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof typeof values) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not submit your request.");
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not submit your request.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="contact-success" role="status">
        <span>✓</span><h2>Thanks for reaching out.</h2>
        <p>Your quote request has been received. Our team will be in touch soon.</p>
        <a href={BUSINESS.phoneHref}>Need help sooner? Call {BUSINESS.phone}</a>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-form-heading"><span className="eyebrow">FREE, NO-OBLIGATION QUOTE</span><h2>Tell us what you need</h2><p>Share a few details and our team will get back to you.</p></div>
      <div className="contact-form-grid">
        <label>Your name<input value={values.name} onChange={update("name")} autoComplete="name" maxLength={120} required /></label>
        <label>Email address<input type="email" value={values.email} onChange={update("email")} autoComplete="email" maxLength={254} required /></label>
        <label>Phone number<input type="tel" value={values.phone} onChange={update("phone")} autoComplete="tel" maxLength={40} required /></label>
        <label>Suburb<input value={values.suburb} onChange={update("suburb")} autoComplete="address-level2" maxLength={120} required /></label>
        <label>Service<select value={values.service} onChange={update("service")} required><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.title} key={service.slug}>{service.title}</option>)}<option value="Other / not sure">Other / not sure</option></select></label>
        <label>Preferred date (optional)<input type="date" value={values.preferredDate} onChange={update("preferredDate")} /></label>
        <label className="contact-wide">Specific package or option (optional)<input value={values.packageOption} onChange={update("packageOption")} maxLength={160} /></label>
        <label className="contact-wide">How can we help?<textarea rows={5} value={values.details} onChange={update("details")} maxLength={3000} placeholder="Property size, cleaning requirements, access details…" /></label>
      </div>
      {error && <p className="admin-form-error" role="alert">{error}</p>}
      <button type="submit" className="button button--primary" disabled={submitting}>{submitting ? "Sending request…" : "Request my free quote →"}</button>
    </form>
  );
}
