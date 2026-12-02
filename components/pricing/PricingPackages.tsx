"use client";

import { useEffect, useState } from "react";
import { HOURLY_NOTICE, type Category, type Price, money } from "@/data/pricing";
import { BUSINESS } from "@/data/faqs";

function PriceTag({ price }: { price: Price }) {
  if (price.quote) return <span className="pk-quote">Request a quote</span>;
  return (
    <span className="pk-price">
      <b>
        {price.from && <em>From </em>}
        {money(price.min ?? 0)}
        {price.max !== undefined && <>–{money(price.max)}</>}
      </b>
      {price.unit && <small>{price.unit}</small>}
    </span>
  );
}

const empty = { name: "", email: "", phone: "", suburb: "", option: "", details: "" };

export default function PricingPackages({ categories }: { categories: Category[] }) {
  const [selected, setSelected] = useState<Category | null>(null);
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const open = (c: Category) => {
    setSelected(c);
    setForm(empty);
    setSent(false);
    setSubmitError("");
  };
  const close = () => setSelected(null);

  // close with Escape + lock page scroll while the form is open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          suburb: form.suburb,
          service: selected.title,
          packageOption: form.option,
          details: form.details,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not submit your request.");
      setSent(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not submit your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="pk-grid">
        {categories.map((c) => {
          const hourly = c.type !== "fixed";
          return (
            <article className="pk-card" key={c.slug} id={c.slug}>
              <header className="pk-head">
                <p className="pk-type">
                  {c.type === "fixed" ? "Fixed starting prices" : c.type === "hourly" ? "Hourly rates" : "Fixed & hourly rates"}
                </p>
                <h3>{c.title}</h3>
                <p className="pk-summary">{c.summary}</p>
              </header>

              <div className="pk-body">
                <ul className="pk-items">
                  {c.items.map((i) => (
                    <li key={i.name}>
                      <span className="pk-name">{i.name}</span>
                      <PriceTag price={i.price} />
                    </li>
                  ))}
                </ul>

                {c.extras && (
                  <>
                    <h4>{c.extras.title}</h4>
                    <ul className="pk-items">
                      {c.extras.items.map((i) => (
                        <li key={i.name}>
                          <span className="pk-name">{i.name}</span>
                          <PriceTag price={i.price} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {(c.contracts || c.notes || hourly) && (
                  <ul className="pk-notes">
                    {c.contracts && (
                      <li>
                        Ongoing {c.contracts.options.join(", ").toLowerCase()} contracts available. Custom quote on request.
                      </li>
                    )}
                    {c.notes?.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                    {hourly && <li>{HOURLY_NOTICE}</li>}
                  </ul>
                )}
              </div>

              <button type="button" className="button button--primary pk-book" onClick={() => open(c)}>
                Book Now &ndash; Get a Free Quote
              </button>
            </article>
          );
        })}
      </div>

      {selected && (
        <div className="pk-overlay" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className="pk-modal" role="dialog" aria-modal="true" aria-labelledby="pk-modal-title">
            <button type="button" className="pk-close" onClick={close} aria-label="Close">×</button>

            {sent ? (
              <div className="pk-sent">
                <span aria-hidden="true">✅</span>
                <h3>Request received</h3>
                <p>Thanks for reaching out. Our team will contact you soon with your free quote.</p>
                <p>In a hurry? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.</p>
                <button type="button" className="button button--outline" onClick={close}>Close</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <span className="eyebrow">FREE QUOTE</span>
                <h3 id="pk-modal-title">{selected.title}</h3>
                <p className="pk-modal-sub">Tell us a little and we will send your quote. Prices shown are starting prices only.</p>

                <label>
                  Which option?
                  <select value={form.option} onChange={set("option")}>
                    <option value="">Not sure yet</option>
                    {[...selected.items, ...(selected.extras?.items ?? [])].map((i) => (
                      <option key={i.name} value={i.name}>{i.name}</option>
                    ))}
                  </select>
                </label>
                <div className="pk-two">
                  <label>
                    Your name
                    <input required value={form.name} onChange={set("name")} autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" />
                  </label>
                </div>
                <div className="pk-two">
                  <label>
                    Phone
                    <input required type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
                  </label>
                </div>
                <label>
                  Suburb
                  <input required value={form.suburb} onChange={set("suburb")} placeholder="e.g. Joondalup" />
                </label>
                <label>
                  Anything else you need?
                  <textarea rows={3} value={form.details} onChange={set("details")} placeholder="Extra jobs, property size, preferred date…" />
                </label>

                {submitError && <p className="form-error" role="alert">{submitError}</p>}
                <button type="submit" className="button button--primary pk-submit" disabled={submitting}>
                  {submitting ? "Sending..." : "Request My Free Quote"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}