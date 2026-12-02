import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const points = [
  "Professional & Friendly Team",
  "Affordable Pricing",
  "Comprehensive Services",
  "100% Satisfaction Guarantee",
];

const stats: { icon: string; value?: string; label: string }[] = [
  { icon: "🏆", value: "100%", label: "Satisfaction Guarantee" },
  { icon: "♟", label: "Flexible Booking" },
  { icon: "✓", label: "Fully Insured" },
  { icon: "▦", label: "Years of Experience" },
  { icon: "★", label: "Free Quotes" },
];

export default function WhyChooseSection() {
  return (
    <section className="why-section section-wrap" aria-label="Why choose ShineX">
      <div className="why-copy">
        <SectionHeading eyebrow="WHY CHOOSE SHINEX?" title={<>Experience. Quality. Trust.</>} />
        <p>
          With years of experience in the cleaning industry, ShineX Property Services delivers
          reliable, high-quality cleaning for homes and businesses across Perth.
        </p>

        <ul className="check-list">
          {points.map((x) => (
            <li key={x}>
              <span aria-hidden="true">✓</span>
              {x}
            </li>
          ))}
        </ul>

        <Button href="/about" variant="outline">Learn More About Us →</Button>
      </div>

      <div className="why-visual">
        <div className="why-photo" role="img" aria-label="Clean, modern living room" />
        <ul className="why-stats">
          {stats.map((s) => (
            <li key={s.label}>
              <b aria-hidden="true">{s.icon}</b>
              <span>
                {s.value && <strong>{s.value}</strong>}
                <small>{s.label}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* decorative wave stroke */}
      <svg className="why-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="whyWaveStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0079e9" stopOpacity="0" />
            <stop offset="30%" stopColor="#00a9ff" />
            <stop offset="70%" stopColor="#56d2ff" />
            <stop offset="100%" stopColor="#0079e9" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="why-wave-glow"
          d="M0,90 C240,30 460,130 740,80 C1000,34 1220,20 1440,70"
          fill="none"
          stroke="url(#whyWaveStroke)"
          strokeWidth="8"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,90 C240,30 460,130 740,80 C1000,34 1220,20 1440,70"
          fill="none"
          stroke="url(#whyWaveStroke)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,108 C250,52 470,142 750,98 C1010,56 1230,42 1440,88"
          fill="none"
          stroke="#0b93ec"
          strokeOpacity=".5"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}