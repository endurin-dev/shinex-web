import { services } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";

export default function ServicesSection() {
  return (
    <section className="services-section section-wrap" aria-label="Our services">
      <SectionHeading
        eyebrow="OUR SERVICES"
        centered
        title={<>A Complete Range of <span className="blue-text">Cleaning Solutions</span></>}
      />

      <ul className="service-grid">
        {services.map((s) => (
          <li key={s.id}>
            <Link href="/services" className="service-card">
              <div className="service-photo" style={{ backgroundImage: `url("${s.image}")` }} aria-hidden="true" />
              <div className="service-card-info">
                <span className="service-icon" aria-hidden="true">{s.icon}</span>
                <h3>
                  {s.title}
                  <span className="service-arrow" aria-hidden="true">→</span>
                </h3>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}