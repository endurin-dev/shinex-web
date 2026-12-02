import type { Metadata } from "next";
import { CalendarCheck, MousePointerClick, BadgeCheck } from "lucide-react";
import PricingCards from "./PricingCards";
import { PRICING_DISCLAIMER } from "@/data/pricing";
import { getPublicPackages } from "@/lib/content-store";
import { createPageMetadata } from "@/lib/seo";
// @ts-ignore -- Next.js handles CSS imports at build time.
import "./pricing.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Cleaning Prices Perth",
  description:
    "Compare indicative Perth prices for end-of-lease, office, house, restaurant, window, high-pressure and deep cleaning. Request a clear ShineX quote.",
  path: "/pricing",
});

const steps = [
  { icon: CalendarCheck, title: "Pick a package", text: "Find your service and see the starting prices." },
  { icon: MousePointerClick, title: "Request a free quote", text: "Tell us a few details. It takes under a minute." },
  { icon: BadgeCheck, title: "Confirm your price", text: "We confirm your exact price before any work starts." },
];

export default async function PricingPage() {
  const packages = await getPublicPackages();

  return (
    <main className="pricing-page">
      <section className="pk-wrap pk-hero" aria-labelledby="pk-hero-title">
        <div className="pk-hero-copy">
          <span className="pk-hero-kicker">SHINEX PROPERTY SERVICES · PERTH, WA</span>
          <h1 id="pk-hero-title">Cleaning prices for Perth homes and businesses</h1>
          <p>Compare starting prices for our services and request a free quote for your property.</p>
        </div>
        <span className="pk-hero-badge">Free quotes <i aria-hidden="true">·</i> No obligation</span>
      </section>

      <section aria-label="Cleaning packages">
        <PricingCards categories={packages} />
        <p className="pk-wrap pk-disclaimer">{PRICING_DISCLAIMER}</p>
      </section>

      <section className="pk-wrap pk-how" aria-labelledby="pk-steps">
        <div className="pk-how-panel">
          <div className="pk-how-intro">
            <h2 id="pk-steps">How booking works</h2>
            <p>Getting your space cleaned takes three simple steps.</p>
          </div>
          <ol className="pk-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="pk-step-icon">
                  <s.icon size={24} strokeWidth={1.8} aria-hidden="true" />
                  <span className="pk-step-num" aria-hidden="true">{i + 1}</span>
                </span>
                <div className="pk-step-text">
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}