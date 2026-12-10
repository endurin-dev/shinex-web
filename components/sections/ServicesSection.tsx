import { services } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";

export default function ServicesSection() {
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
        {services.map((s) => (
          <li key={s.id}>
            <Link href="/services" className="service-card">
              <div className="service-photo" style={{ backgroundImage: `url("${s.image}")` }} aria-hidden="true" />
              <div className="service-card-info">
                <div className="service-card-copy">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
                <span className="service-arrow" aria-hidden="true">→</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}