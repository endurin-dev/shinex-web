import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";
import { getPublicPackages } from "@/lib/content-store";

export default async function ServicesSection() {
  const services = await getPublicPackages();

  return (
    <section className="services-section section-wrap" data-scroll-reveal aria-label="Our services">
      <div className="services-heading">
        <SectionHeading
          eyebrow="OUR SERVICES"
          title={<>A Complete Range of <span className="blue-text">Cleaning Solutions</span></>}
          subtitle="Thoughtful cleaning for homes, workplaces and specialist spaces across Perth."
        />
        <Link className="button button--outline services-all-link" href="/services">
          Explore all services <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ul className="service-grid">
        {services.map((service) => (
          <li key={service.slug}>
            <article className="service-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="service-photo"
                src={service.image || "/images/services.webp"}
                alt={`${service.title} in Perth`}
                loading="lazy"
              />
              <div className="service-card-info">
                <div className="service-card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>
              </div>
              <Link className="service-details-link" href={`/services/${service.slug}`}>
                View details →
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}