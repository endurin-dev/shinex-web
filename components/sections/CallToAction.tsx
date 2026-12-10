import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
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
      <div className="cta2-copy">
        <span className="cta2-badge">Free quote · No obligation</span>

        <h2 id="cta-heading">
          Need a reliable clean?
        </h2>
        <p>
          Tell us about your property and we&apos;ll send a clear quote, usually
          within 24 hours.
        </p>

        <ul className="cta2-perks">
          {perks.map((perk) => (
            <li key={perk}>
              <span aria-hidden="true"><Check size={13} strokeWidth={2.5} /></span>
              {perk}
            </li>
          ))}
        </ul>
      </div>

      <div className="cta2-actions">
        <a href={BUSINESS.phoneHref} className="cta2-tile">
          <span className="cta2-tile-icon" aria-hidden="true">
            <Phone size={18} />
          </span>
          <span className="cta2-tile-text">
            <small>Call us now</small>
            <strong>{BUSINESS.phone}</strong>
          </span>
          <span className="cta2-tile-arrow" aria-hidden="true">
            <ArrowRight size={17} />
          </span>
        </a>

        <a href={`mailto:${BUSINESS.email}`} className="cta2-tile">
          <span className="cta2-tile-icon" aria-hidden="true">
            <Mail size={18} />
          </span>
          <span className="cta2-tile-text">
            <small>Email us</small>
            <strong>{BUSINESS.email}</strong>
          </span>
          <span className="cta2-tile-arrow" aria-hidden="true">
            <ArrowRight size={17} />
          </span>
        </a>

        <Link href="/contact" className="button button--light cta2-button">
          Send Request <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <p className="cta2-note">
          <MapPin size={14} aria-hidden="true" /> Now booking across Perth, WA
        </p>
      </div>
    </section>
  );
}