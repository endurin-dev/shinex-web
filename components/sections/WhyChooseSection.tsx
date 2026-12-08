import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/data/faqs";

const offerings = [
  {
    name: "Residential",
    detail: "Regular upkeep, one-off visits and deep cleans.",
  },
  {
    name: "Commercial",
    detail: "Office, restaurant and food-area cleaning, one-off or ongoing.",
  },
  {
    name: "Specialist",
    detail: "End-of-lease, window and high-pressure cleaning.",
  },
];

const trustPoints = [
  "Fully insured",
  "Flexible booking",
  "Free, no-obligation quotes",
  "Perth & surrounding areas",
];

export default function WhyChooseSection() {
  return (
    <section className="why-section" data-scroll-reveal aria-label="Why choose ShineX">
      <div className="why-inner">
        <div className="why-main">
          <div className="why-copy">
            <SectionHeading
              eyebrow="WHY SHINEX"
              title={<>Good people.<br />A proper clean.</>}
            />
            <p>
              Led by {BUSINESS.contactName}, ShineX looks after homes, workplaces and specialist
              cleaning jobs across Perth and surrounding areas. We agree on the work and price
              before you book.
            </p>
            <p className="why-hours">
              <strong>Business hours</strong> {BUSINESS.hours}
            </p>

            <ul className="why-offerings" aria-label="Cleaning services">
              {offerings.map((offering) => (
                <li key={offering.name}>
                  <strong>{offering.name}</strong>
                  <span>{offering.detail}</span>
                </li>
              ))}
            </ul>

            <Button href="/contact" variant="primary" className="why-cta">
              Get a free quote <span aria-hidden="true">→</span>
            </Button>
          </div>

          <div className="why-visual">
            <div className="why-photo" role="img" aria-label="Clean, modern living room" />
            <span className="why-photo-caption">Homes &amp; businesses · Perth</span>
            <div className="why-guarantee">
              <strong>100%</strong>
              <span>Customer<br />satisfaction</span>
            </div>
          </div>
        </div>

        <ul className="why-stats" aria-label="ShineX service benefits">
          {trustPoints.map((point) => (
            <li key={point}>
              <span aria-hidden="true">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <svg className="why-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="whyWaveGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00a9ff" stopOpacity="0" />
            <stop offset="30%" stopColor="#00a9ff" />
            <stop offset="70%" stopColor="#56d2ff" />
            <stop offset="100%" stopColor="#00a9ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 62 C220 18 460 96 720 58 C980 20 1220 22 1440 58"
          fill="none"
          stroke="url(#whyWaveGradient)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}