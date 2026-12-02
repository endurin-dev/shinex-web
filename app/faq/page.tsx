import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, faqs, type Faq } from "@/data/faqs";
import { PRICING_FAQS } from "@/data/pricing";
import { SERVICE_AREA_TEXT } from "@/data/service-areas";
import { getPublicPackages } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./faq.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Cleaning FAQs Perth",
  description:
    "Get answers about ShineX cleaning services, prices, bookings and coverage across Perth and surrounding suburbs in Western Australia.",
  path: "/faq",
});

const pricingFaqs: Faq[] = PRICING_FAQS.map((item, index) => ({
  id: `pricing-${index}`,
  question: item.q,
  answer: item.a,
}));

const faqGroups = [
  {
    title: "Services",
    ids: ["services", "endoflease"],
  },
  {
    title: "Quotes and pricing",
    ids: ["quote", "price", "pricing-0", "pricing-1", "pricing-2", "pricing-3"],
  },
  {
    title: "Bookings and preparation",
    ids: ["booking", "supplies", "hours"],
  },
  {
    title: "Coverage and peace of mind",
    ids: ["areas", "insured", "guarantee", "pricing-4"],
  },
];

export default async function FaqPage() {
  const services = await getPublicPackages();
  const businessFaqs = faqs.map((faq) =>
    faq.id === "services"
      ? {
          ...faq,
          answer: services.length
            ? `Our current services include ${services.map((service) => service.title).join(", ")}. Visit the services page to explore each option.`
            : "Our service list is being updated. Contact us and we’ll help you find the right cleaning service.",
        }
      : faq.id === "areas"
        ? {
            ...faq,
            answer: `We service Perth and surrounding areas, including ${SERVICE_AREA_TEXT}. Contact us if you’re unsure whether your suburb is covered.`,
          }
      : faq,
  );
  const faqById = new Map<string, Faq>(
    [...businessFaqs, ...pricingFaqs].map((faq) => [faq.id, faq]),
  );

  return (
    <div className="faq-page">
      <header className="faq-hero">
        <div className="faq-shell">
          <p className="faq-eyebrow">ShineX Property Services · Perth, WA</p>
          <h1>Frequently asked questions</h1>
          <p className="faq-intro">
            Answers about our cleaning services, quotes, bookings and service
            area. If you need help with something else, we’re happy to hear from
            you.
          </p>
          <div className="faq-hero-actions">
            <Link className="faq-primary-link" href="/contact">
              Ask us a question
            </Link>
            <a className="faq-phone-link" href={BUSINESS.phoneHref}>
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </header>

      <div className="faq-shell faq-content">
        {faqGroups.map((group) => (
          <section className="faq-group" key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            <div className="faq-list">
              {group.ids.map((id) => {
                const faq = faqById.get(id);
                if (!faq) return null;

                return (
                  <details className="faq-item" key={faq.id}>
                    <summary>
                      <span>{faq.question}</span>
                      <span className="faq-toggle" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                      {faq.cta && (
                        <Link href={faq.cta.href}>{faq.cta.label}</Link>
                      )}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        ))}

        <section className="faq-contact" aria-labelledby="faq-contact-title">
          <div>
            <h2 id="faq-contact-title">Still have a question?</h2>
            <p>
              Contact ShineX and tell us what you need. We’ll help you work out
              the next step.
            </p>
          </div>
          <Link className="faq-primary-link" href="/contact">
            Contact our team
          </Link>
        </section>
      </div>
    </div>
  );
}
