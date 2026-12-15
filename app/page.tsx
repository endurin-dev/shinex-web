import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import BeforeAfterSection from "@/components/sections/BeforeAfterSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import SocialSection from "@/components/sections/SocialSection";
import CallToAction from "@/components/sections/CallToAction";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { BUSINESS } from "@/data/faqs";
import { SERVICE_AREAS } from "@/data/service-areas";
import { socials } from "@/data/socials";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Home & Business Cleaning Perth",
    description:
      "ShineX provides professional residential, end-of-lease, office, restaurant, window, pressure and specialist cleaning across Perth, WA.",
    path: "/",
  }),
  title: {
    absolute: "Home & Business Cleaning Perth | ShineX Property Services",
  },
};

export const dynamic = "force-dynamic";

export default function HomePage() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "ShineX Property Services",
    url: SITE_URL,
    telephone: "+61 405 101 516",
    email: BUSINESS.email,
    logo: new URL("/images/logo.jpg", SITE_URL).toString(),
    image: new URL("/images/hero-placeholder.webp", SITE_URL).toString(),
    slogan: "We don’t just clean, we make it shine.",
    description:
      "Residential, commercial, end-of-lease and specialist cleaning services in Perth, Western Australia. Monday to Saturday, 7:00 AM to 7:00 PM; Sunday by appointment.",
    openingHours: "Mo-Sa 07:00-19:00",
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning Services",
      itemListElement: [
        "End of lease cleaning",
        "Commercial and office cleaning",
        "Residential house cleaning",
        "Restaurant and food area cleaning",
        "Window cleaning",
        "High pressure cleaning",
        "Deep and specialised cleaning",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    sameAs: socials
      .filter((social) => social.id === "facebook" || social.id === "tiktok")
      .map((social) => social.href),
  };

  return (
    <div className="home-page">
      <ScrollReveal />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <Hero />
      <ServicesSection />
      <svg className="services-divider" data-scroll-reveal viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="servicesWaveStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0079e9" stopOpacity="0" />
            <stop offset="30%" stopColor="#00a9ff" />
            <stop offset="70%" stopColor="#56d2ff" />
            <stop offset="100%" stopColor="#0079e9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,76 C240,26 460,114 740,78 C1000,42 1220,20 1440,64"
          fill="none"
          stroke="url(#servicesWaveStroke)"
          strokeWidth="8"
          opacity=".55"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,76 C240,26 460,114 740,78 C1000,42 1220,20 1440,64"
          fill="none"
          stroke="url(#servicesWaveStroke)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <WhyChooseSection />
      <BeforeAfterSection />
       <SocialSection />
      <TestimonialsSection />
      <div className="cta-wrap" data-scroll-reveal>
        <CallToAction />
      </div>
    </div>
  );
}