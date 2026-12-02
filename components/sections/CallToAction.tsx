import Link from "next/link";
import { BUSINESS } from "@/data/faqs";

const perks = [
  "Free, no-obligation quote",
  "Reply within 24 hours",
  "Fully insured & vetted team",
  "100% satisfaction guarantee",
];

export default function CallToAction() {
  return (
    <section className="cta-band cta2" aria-labelledby="cta-heading">
      <span className="cta2-ring cta2-ring--a" aria-hidden="true" />
      <span className="cta2-ring cta2-ring--b" aria-hidden="true" />
      <span className="cta2-dots" aria-hidden="true" />

      {/* ---------- Left: message ---------- */}
      <div className="cta2-copy">
        <span className="cta2-badge">
          <i aria-hidden="true">✦</i> Free Quote · No Obligation
        </span>

        <h2 id="cta-heading">
          Ready for a <em>sparkling</em> clean?
        </h2>
        <p>
          Tell us about your home, office or property and we&apos;ll send a clear,
          fixed-price quote — usually within 24 hours.
        </p>

        <ul className="cta2-perks">
          {perks.map((perk) => (
            <li key={perk}>
              <span aria-hidden="true">✓</span>
              {perk}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Right: actions ---------- */}
      <div className="cta2-actions">
        <a href={BUSINESS.phoneHref} className="cta2-tile">
          <span className="cta2-tile-icon" aria-hidden="true">
            ☎
          </span>
          <span className="cta2-tile-text">
            <small>Call us now</small>
            <strong>{BUSINESS.phone}</strong>
          </span>
          <span className="cta2-tile-arrow" aria-hidden="true">
            →
          </span>
        </a>

        <a href={`mailto:${BUSINESS.email}`} className="cta2-tile">
          <span className="cta2-tile-icon" aria-hidden="true">
            ✉
          </span>
          <span className="cta2-tile-text">
            <small>Email us</small>
            <strong>{BUSINESS.email}</strong>
          </span>
          <span className="cta2-tile-arrow" aria-hidden="true">
            →
          </span>
        </a>

        <Link href="/contact" className="button button--light cta2-button">
          Send Request <span aria-hidden="true">→</span>
        </Link>

        <p className="cta2-note">
          <i aria-hidden="true" /> Now booking across Perth, WA
        </p>
      </div>
    </section>
  );
}