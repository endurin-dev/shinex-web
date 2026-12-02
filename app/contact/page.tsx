import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import QuoteRequestForm from "@/components/contact/QuoteRequestForm";
import { BUSINESS } from "@/data/faqs";
import { SERVICE_AREA_TEXT } from "@/data/service-areas";
import { getPublicPackages } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./contact.css";

type Props = { searchParams: Promise<{ service?: string; item?: string }> };

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Cleaners in Perth",
  description:
    "Contact ShineX Property Services in Perth for a free cleaning quote. Call, email or WhatsApp Ashen Perera about your home or business.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: Props) {
  const [params, packages] = await Promise.all([searchParams, getPublicPackages()]);
  const services = packages.map(({ slug, title }) => ({ slug, title }));

  return (
    <div className="contact-page-shell">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-wrap contact-hero-inner">
          <div className="contact-hero-copy">
            <p className="contact-kicker"><span /> SHINEX CLEANING SERVICES · PERTH, WA</p>
            <h1 id="contact-title">Let’s make your space shine.</h1>
            <p>
              Tell us about your property and what you need cleaned. We’ll help
              you find the right service and provide a clear, no-obligation quote.
            </p>
            <div className="contact-hero-actions">
              <a className="contact-button contact-button--primary" href="#quote-request">
                Request a free quote <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="contact-button contact-button--whatsapp" href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp us
              </a>
              <a className="contact-hero-call" href={BUSINESS.phoneHref}>
                <Phone size={17} aria-hidden="true" />
                <span>Call {BUSINESS.contactName} <strong>{BUSINESS.phone}</strong></span>
              </a>
            </div>
          </div>
          <aside className="contact-brand-card">
            <span className="contact-brand-mark" aria-hidden="true">✦</span>
            <span className="contact-brand-name">SHINEX CLEANING SERVICES</span>
            <p className="contact-brand-owner">
              {BUSINESS.contactName}
              <small>{BUSINESS.contactRole}</small>
            </p>
            <p className="contact-brand-tagline">
              Reliable. Professional. Affordable.
              <strong>Shine with confidence.</strong>
            </p>
            <a href={BUSINESS.facebookHref} target="_blank" rel="noopener noreferrer">
              Follow us on Facebook <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <section className="contact-wrap contact-main">
        <section className="contact-details" id="contact-details" aria-labelledby="contact-details-title">
          <p className="contact-kicker"><span /> GET IN TOUCH</p>
          <h2 id="contact-details-title">We’re here to help</h2>
          <p className="contact-details-intro">
            Choose the way that works best for you. For an accurate quote,
            include your suburb, property type and the cleaning you have in mind.
          </p>

          <div className="contact-channel-list">
            <a className="contact-channel" href={BUSINESS.phoneHref}>
              <span className="contact-channel-icon"><Phone size={19} aria-hidden="true" /></span>
              <span><small>CALL US</small><strong>{BUSINESS.phone}</strong><em>Speak with our team</em></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="contact-channel" href={`mailto:${BUSINESS.email}`}>
              <span className="contact-channel-icon"><Mail size={19} aria-hidden="true" /></span>
              <span><small>EMAIL</small><strong>{BUSINESS.email}</strong><em>Send us your enquiry</em></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="contact-channel" href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
              <span className="contact-channel-icon"><MessageCircle size={19} aria-hidden="true" /></span>
              <span><small>WHATSAPP</small><strong>Message our team</strong><em>Ask a question or request a quote</em></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="contact-meta-grid">
            <div className="contact-meta-card">
              <Clock3 size={18} aria-hidden="true" />
              <div><small>BUSINESS HOURS</small><p>{BUSINESS.hours}</p></div>
            </div>
            <div className="contact-meta-card">
              <MapPin size={18} aria-hidden="true" />
              <div><small>SERVICE AREA</small><p>Perth and surrounding areas, including {SERVICE_AREA_TEXT}</p></div>
            </div>
          </div>

          <div className="contact-social-note">
            <span className="contact-social-icon" aria-hidden="true">f</span>
            <p>See what we’re up to and follow Shine X Cleaners on Facebook.</p>
            <a href={BUSINESS.facebookHref} target="_blank" rel="noopener noreferrer" aria-label="Visit Shine X Cleaners on Facebook">
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="contact-form-panel" id="quote-request" aria-label="Request a cleaning quote">
          <QuoteRequestForm
            initialService={params.service}
            initialItem={params.item}
            services={services}
          />
        </section>
      </section>

      <section className="contact-next-step" aria-labelledby="contact-next-title">
        <div className="contact-wrap contact-next-inner">
          <div>
            <p className="contact-kicker"><span /> WHAT HAPPENS NEXT</p>
            <h2 id="contact-next-title">A clear quote, with no obligation.</h2>
            <p>Send your details and we’ll be in touch to understand the job and confirm the next step.</p>
          </div>
          <Link className="contact-next-link" href="/services">
            Explore our services <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
