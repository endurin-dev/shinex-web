import Link from "next/link";
import BrandLogo from "@/components/layout/BrandLogo";
import { BUSINESS } from "@/data/faqs";
import { socials } from "@/data/socials";

const serviceLinks = [
  "End of Lease Cleaning",
  "Commercial & Office Cleaning",
  "Residential House Cleaning",
  "Restaurant & Food Area Cleaning",
  "Professional Window Cleaning",
  "High Pressure Cleaning",
];

const companyLinks = [
  ["About Us", "/about"],
  ["Our Services", "/services"],
  ["Gallery", "/gallery"],
  ["FAQs", "/faq"],
  ["Contact", "/contact"],
];

export default function SiteFooter() {
  const facebook = socials.find((social) => social.id === "facebook");

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo />
            <p>
              Professional cleaning you can rely on. We help Perth homes and
              businesses enjoy cleaner, healthier spaces.
            </p>
            <div className="footer-socials" aria-label="Social media">
              {facebook && (
                <a
                  href={facebook.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow ShineX on Facebook"
                >
                  <span aria-hidden="true">f</span>
                </a>
              )}
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact ShineX on WhatsApp"
              >
                <span aria-hidden="true">WA</span>
              </a>
            </div>
          </div>

          <nav className="footer-column" aria-label="Cleaning services">
            <h3>Our Services</h3>
            {serviceLinks.map((service) => (
              <Link className="footer-nav-link" href="/services" key={service}>
                {service}
              </Link>
            ))}
          </nav>

          <nav className="footer-column" aria-label="Company links">
            <h3>Explore</h3>
            {companyLinks.map(([label, href]) => (
              <Link className="footer-nav-link" href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>
            <a href={BUSINESS.phoneHref}>
              <span className="footer-contact-label">Phone</span>
              <strong>{BUSINESS.phone}</strong>
            </a>
            <a href={`mailto:${BUSINESS.email}`}>
              <span className="footer-contact-label">Email</span>
              <strong>{BUSINESS.email}</strong>
            </a>
            <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
              <span className="footer-contact-label">WhatsApp</span>
              <strong>Message our team</strong>
            </a>
            <p>
              <span className="footer-contact-label">Service Area</span>
              <strong>Perth and surrounding areas, Western Australia</strong>
            </p>
            <p>
              <span className="footer-contact-label">Business Hours</span>
              <strong>{BUSINESS.hours}</strong>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShineX Property Services. All rights reserved.</span>
          <span>Locally serving Perth with care.</span>
        </div>
      </div>
    </footer>
  );
}
