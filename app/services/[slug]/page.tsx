import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock3, HelpCircle, Sparkles } from "lucide-react";
import { CATEGORIES, formatPrice } from "@/data/pricing";
import { getServiceDetail } from "@/data/service-details";
import { getPublicPackages } from "@/lib/content-store";

import "../services.css";
import "./service-detail.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((item) => item.slug === slug);
  if (!category) return {};

  return {
    title: `${category.title} Perth | ShineX`,
    description: category.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [services, fallbackCategory] = await Promise.all([
    getPublicPackages(),
    Promise.resolve(CATEGORIES.find((item) => item.slug === slug)),
  ]);
  const category = services.find((item) => item.slug === slug) ?? fallbackCategory;
  if (!category) notFound();

  const detail = getServiceDetail(category.slug);
  const fallbackIncluded = category.items.map((item) => item.name);
  const included = detail?.included ?? fallbackIncluded;
  const faqs = detail?.faqs ?? [
    { question: "How do I get an exact quote?", answer: "Use the quote form and tell us the property size, location and work required." },
    { question: "Can the scope be tailored?", answer: "Yes. Additional tasks and priorities can be discussed before booking." },
  ];
  const idealFor = detail?.idealFor ?? ["Homes", "Businesses", "One-off jobs", "Regular services"];

  return (
    <main className="service-detail-page">
      <section className="detail-hero">
        {category.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="detail-hero-image"
            src={category.image}
            alt=""
            aria-hidden="true"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="detail-hero-image"
            src="/images/services.webp"
            alt=""
            aria-hidden="true"
          />
        )}
        <div className="detail-hero-inner">
          <p className="detail-eyebrow">SHINEX · PROFESSIONAL CLEANING · PERTH</p>
          <h1>{category.title}</h1>
          <p className="detail-intro">{detail?.headline ?? category.summary}</p>
          <p className="detail-summary">{category.summary}</p>
          <div className="detail-hero-actions">
            <Link className="detail-primary" href={`/contact?service=${encodeURIComponent(category.slug)}`}>
              Request a quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="detail-secondary" href={`/pricing#${category.slug}`}>View pricing</Link>
          </div>
        </div>
      </section>

      <section className="detail-layout">
        <div className="detail-main">
          <section className="detail-section">
            <p className="detail-kicker">ABOUT THIS SERVICE</p>
            <h2>{detail?.headline ?? `Professional ${category.title.toLowerCase()}`}</h2>
            {(detail?.overview ?? [category.summary]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className="detail-section">
            <p className="detail-kicker">WHAT CAN BE INCLUDED</p>
            <h2>Service scope</h2>
            <ul className="detail-included">
              {included.map((item) => (
                <li key={item}><span><Check size={16} aria-hidden="true" /></span>{item}</li>
              ))}
            </ul>
            <p className="detail-note">Final inclusions depend on access, property condition and the scope confirmed in your quote.</p>
          </section>

          <section className="detail-section">
            <p className="detail-kicker">SUITABLE FOR</p>
            <h2>When this service makes sense</h2>
            <div className="detail-tags">
              {idealFor.map((item) => <span key={item}>{item}</span>)}
            </div>
          </section>

          <section className="detail-section detail-faq">
            <p className="detail-kicker">COMMON QUESTIONS</p>
            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary><HelpCircle size={18} aria-hidden="true" />{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>
        </div>

        <aside className="detail-aside">
          <div className="detail-aside-card">
            <Sparkles size={22} aria-hidden="true" />
            <p className="detail-kicker">OPTIONS & PRICING</p>
            <h2>{category.title}</h2>
            <ul>
              {category.items.slice(0, 6).map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <strong>{formatPrice(item.price)}</strong>
                </li>
              ))}
            </ul>
            <Link href={`/contact?service=${encodeURIComponent(category.slug)}`}>Get an exact quote <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="detail-process">
            <Clock3 size={20} aria-hidden="true" />
            <h3>Simple next steps</h3>
            <ol>
              <li>Tell us about the property and service.</li>
              <li>Confirm scope, timing and price.</li>
              <li>Arrange the cleaning visit.</li>
            </ol>
          </div>
        </aside>
      </section>

      {detail?.referenceUrl ? (
        <p className="detail-reference">
          Service scope informed by general public information from <a href={detail.referenceUrl} target="_blank" rel="noreferrer">Clean4You</a>, adapted for ShineX.
        </p>
      ) : null}

      <section className="detail-bottom">
        <div>
          <p className="detail-kicker">READY TO START?</p>
          <h2>Let us confirm the right clean for your property.</h2>
        </div>
        <Link className="detail-primary" href={`/contact?service=${encodeURIComponent(category.slug)}`}>
          Request a free quote <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
