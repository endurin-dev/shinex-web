import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUSINESS } from "@/data/faqs";
import { getPublicPackages } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./about.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "About ShineX Property Services",
  description:
    "Meet ShineX Property Services, led by Ashen Perera. Learn about our professional home, commercial and specialist cleaning across Perth, WA.",
  path: "/about",
});

const principles = [
  {
    title: "Reliable",
    description: "Clear communication and agreed expectations from the start.",
  },
  {
    title: "Professional",
    description: "Care and respect for the people and spaces we work with.",
  },
  {
    title: "Affordable",
    description: "Straightforward service options and a free quote before you decide.",
  },
];

const steps = [
  ["01", "Tell us what you need", "Share your suburb, property type and cleaning requirements."],
  ["02", "Review the details", "We’ll clarify the scope and confirm the price with you."],
  ["03", "Arrange your clean", "Choose how you’d like to proceed and arrange a suitable time."],
];

export default async function AboutPage() {
  const services = await getPublicPackages();

  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-wrap about-hero-inner">
          <div className="about-hero-copy">
            <p className="about-kicker">SHINEX CLEANING SERVICES <span>/</span> PERTH, WA</p>
            <h1 id="about-title">Reliable cleaning for the places where life happens.</h1>
            <p className="about-hero-lead">
              ShineX provides residential, commercial and specialist cleaning
              across Perth and surrounding areas.
            </p>
            <p className="about-tagline">Reliable. Professional. Affordable.</p>
            <div className="about-hero-actions">
              <Link className="about-button about-button--primary" href="/contact">
                Talk to our team <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="about-phone-link" href={BUSINESS.phoneHref}>
                {BUSINESS.phone}
              </a>
            </div>
          </div>
          <figure className="about-hero-figure">
            <div className="about-hero-photo">
              <Image
                src="/images/hero-placeholder.webp"
                alt="A cleaning professional caring for a home interior"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 48vw"
              />
            </div>
            <figcaption>Residential and commercial cleaning in Perth</figcaption>
          </figure>
        </div>
      </section>

      <section className="about-story about-wrap" aria-labelledby="about-story-title">
        <div className="about-story-heading">
          <p className="about-kicker">ABOUT SHINEX</p>
          <h2 id="about-story-title">Good cleaning starts with understanding the job.</h2>
        </div>
        <div className="about-story-copy">
          <p>
            Every home, workplace and cleaning request is different. ShineX
            takes time to understand what needs doing, explain the available
            service and agree on the details before work begins.
          </p>
          <p>
            The business is led by {BUSINESS.contactName}, {BUSINESS.contactRole}.
            Whether you need regular maintenance, an end-of-lease clean or a
            specialist service, our aim is to make the process clear and
            straightforward.
          </p>
          <Link className="about-inline-link" href={BUSINESS.facebookHref} target="_blank" rel="noopener noreferrer">
            More about ShineX <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="about-principles" aria-label="Our principles">
        <div className="about-wrap about-principles-inner">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-services about-wrap" aria-labelledby="about-services-title">
        <header className="about-section-heading">
          <div>
            <p className="about-kicker">OUR SERVICES</p>
            <h2 id="about-services-title">Cleaning for different spaces and needs</h2>
          </div>
          <Link className="about-inline-link" href="/services">
            View all services <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </header>
        {services.length ? (
          <ul className="about-service-list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`}>
                  <span>{service.title}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="about-empty-services">Contact us to discuss your cleaning needs.</p>
        )}
      </section>

      <section className="about-process" aria-labelledby="about-process-title">
        <div className="about-wrap about-process-inner">
          <div className="about-process-intro">
            <p className="about-kicker">HOW WE WORK</p>
            <h2 id="about-process-title">A clear process, from enquiry to clean.</h2>
            <p>
              We’ll help you understand the options and confirm the price
              before you decide how to proceed.
            </p>
          </div>
          <ol className="about-steps">
            {steps.map(([number, title, description]) => (
              <li key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-cta about-wrap" aria-labelledby="about-cta-title">
        <div>
          <p className="about-kicker">SHINE WITH CONFIDENCE</p>
          <h2 id="about-cta-title">Tell us about your space.</h2>
          <p>Request a free, no-obligation quote from ShineX Cleaning Services.</p>
        </div>
        <div className="about-cta-actions">
          <Link className="about-button about-button--primary" href="/contact">
            Contact ShineX <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
