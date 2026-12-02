import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  MapPin,
  Sparkles,
} from "lucide-react";
import type { Category } from "@/data/pricing";
import { SERVICE_AREA_TEXT } from "@/data/service-areas";
import { getPublicPackages } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./services.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Cleaning Services Perth",
  description:
    "Explore residential, end-of-lease, commercial, restaurant, window, pressure and deep cleaning services in Perth. Request a free ShineX quote.",
  path: "/services",
});

const processSteps = [
  {
    icon: CalendarCheck,
    title: "Choose your service",
    text: "Explore the services and select the option that best suits your property.",
  },
  {
    icon: BadgeCheck,
    title: "Get a clear quote",
    text: "Share a few details so we can confirm the scope and exact price before work begins.",
  },
  {
    icon: Sparkles,
    title: "Get your space cleaned",
    text: "We’ll arrange a suitable time and take care of the agreed cleaning work.",
  },
];

function serviceImage(service: Category) {
  return [service.image, service.icon].find(
    (value): value is string =>
      typeof value === "string" && /^(\/|https?:\/\/|data:image)/.test(value),
  );
}

export default async function ServicesPage() {
  const services = await getPublicPackages();

  return (
    <div className="services-page">
      <section className="svc-hero" aria-labelledby="svc-hero-title">
        <div className="svc-hero-inner">
          <div className="svc-hero-copy">
            <p className="svc-eyebrow"><span /> PROFESSIONAL CLEANING · PERTH, WA</p>
            <h1 id="svc-hero-title">Professional cleaning for Perth homes and businesses.</h1>
            <p className="svc-hero-lead">
              From everyday homes to busy workplaces, explore cleaning services
              shaped around your space, your priorities and your schedule.
            </p>
            <div className="svc-hero-actions">
              <a className="svc-button svc-button--primary" href="#service-list">
                Explore our services <ArrowDown size={17} aria-hidden="true" />
              </a>
              <Link className="svc-button svc-button--secondary" href="/contact">
                Request a free quote <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="svc-hero-points">
              <span><MapPin size={16} aria-hidden="true" /> Perth, Western Australia</span>
              <span><Check size={16} aria-hidden="true" /> Clear pricing before work begins</span>
            </div>
          </div>
          <div className="svc-hero-visual" aria-hidden="true">
            <div className="svc-visual-ring svc-visual-ring--outer" />
            <div className="svc-visual-ring svc-visual-ring--inner" />
            <div className="svc-visual-card">
              <span className="svc-visual-icon"><Sparkles size={27} /></span>
              <small>SHINEX PROPERTY SERVICES</small>
              <strong>Thoughtful cleaning<br />for every space.</strong>
              <span className="svc-visual-rule" />
              <span className="svc-visual-caption">RESIDENTIAL · COMMERCIAL · SPECIALIST</span>
            </div>
            <span className="svc-visual-dot svc-visual-dot--one" />
            <span className="svc-visual-dot svc-visual-dot--two" />
          </div>
        </div>
      </section>

      <section className="svc-catalog svc-wrap" id="service-list" aria-labelledby="svc-list-title">
        <header className="svc-section-heading">
          <p className="svc-eyebrow"><span /> FIND THE RIGHT SERVICE</p>
          <h2 id="svc-list-title">Cleaning for the way you live and work</h2>
          <p>
            Browse our available services and choose the right next step for
            your property. Visit pricing for service rates and options.
          </p>
        </header>

        {services.length ? (
          <div className="svc-grid">
            {services.map((service, index) => {
              const image = serviceImage(service);
              return (
                <article className="svc-card" id={service.slug} key={service.slug}>
                  <div className={`svc-card-media${image ? "" : " svc-card-media--placeholder"}`}>
                    {image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={image} alt={`${service.title} service`} loading="lazy" />
                    ) : (
                      <span className="svc-card-placeholder-icon" aria-hidden="true">
                        {service.icon || "✦"}
                      </span>
                    )}
                    <span className="svc-card-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="svc-card-body">
                    <h3>{service.title}</h3>
                    <p className="svc-card-summary">{service.summary}</p>
                    <div className="svc-card-actions">
                      <Link className="svc-card-link" href={`/pricing#${service.slug}`}>
                        View pricing <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <Link className="svc-card-quote" href={`/contact?service=${encodeURIComponent(service.slug)}`}>
                        Get a quote
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="svc-empty">
            <h3>Our services are being updated</h3>
            <p>Contact our team and we’ll help you find the right cleaning service.</p>
            <Link className="svc-button svc-button--primary" href="/contact">
              Contact ShineX <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      <section className="svc-wrap svc-catalog" aria-labelledby="svc-areas-title">
        <header className="svc-section-heading">
          <p className="svc-eyebrow"><span /> LOCAL CLEANERS ACROSS PERTH</p>
          <h2 id="svc-areas-title">Cleaning services in Perth and surrounding towns</h2>
          <p>
            ShineX serves Perth and surrounding areas, including {SERVICE_AREA_TEXT}.
            Share your suburb when requesting a quote and we’ll confirm availability.
          </p>
        </header>
      </section>

      <section className="svc-process-section" aria-labelledby="svc-process-title">
        <div className="svc-wrap">
          <header className="svc-section-heading svc-section-heading--center">
            <p className="svc-eyebrow"><span /> A SIMPLE PROCESS</p>
            <h2 id="svc-process-title">From choosing a service to a clear quote</h2>
            <p>Know what happens next at every step.</p>
          </header>
          <ol className="svc-process-grid">
            {processSteps.map((step, index) => (
              <li className="svc-process-card" key={step.title}>
                <span className="svc-process-number">0{index + 1}</span>
                <span className="svc-process-icon"><step.icon size={23} aria-hidden="true" /></span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="svc-final-cta svc-wrap" aria-labelledby="svc-cta-title">
        <div>
          <p className="svc-eyebrow"><span /> READY WHEN YOU ARE</p>
          <h2 id="svc-cta-title">Let’s find the right clean for your space.</h2>
          <p>Tell us what you need and our team will help with the next step.</p>
        </div>
        <div className="svc-final-actions">
          <Link className="svc-button svc-button--primary" href="/contact">
            Request a free quote <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="svc-final-pricing" href="/pricing">Browse pricing</Link>
        </div>
      </section>
    </div>
  );
}
