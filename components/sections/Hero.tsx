import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="hero" data-scroll-reveal>
      <div className="hero-image" aria-label="Professional cleaner wiping a table" />
      <div className="hero-content">
        <div className="eyebrow">PROFESSIONAL CLEANING SERVICES <i /></div>
        <h1>We don’t just clean,<br/>we make it <em>shine.</em></h1>
        <p>Trusted cleaning solutions across<br/>Perth, Western Australia.</p>
        <div className="hero-buttons">
          <Button href="/contact">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v3M17 2v3M3.5 9h17M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Zm3 9h3v3H8Zm7 0h2v3h-2Z"/></svg>
            <span>Request a Free Quote</span>
            <b>→</b>
          </Button>
          <Button href="/about" variant="outline">
            <span className="play-icon">▶</span>
            <span>Watch Our Story</span>
          </Button>
        </div>
        <div className="trust-points">
          <span><i className="trust-icon shield-icon">✓</i>Fully Insured</span>
          <i className="trust-divider"/>
          <span><i className="trust-icon team-icon">♟</i>Trusted Team</span>
          <i className="trust-divider"/>
          <span><i className="trust-icon star-icon">★</i>100% Satisfaction</span>
        </div>
      </div>
      
  <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="waveStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0079e9" stopOpacity="0" />
            <stop offset="25%" stopColor="#00a9ff" />
            <stop offset="70%" stopColor="#56d2ff" />
            <stop offset="100%" stopColor="#0079e9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* fill that blends into the services section */}
        <path
          d="M0,78 C220,28 430,112 720,84 C1000,56 1210,14 1440,56 L1440,120 L0,120 Z"
          fill="#001326"
        />
        {/* soft outer glow stroke */}
        <path
          className="hero-wave-glow"
          d="M0,78 C220,28 430,112 720,84 C1000,56 1210,14 1440,56"
          fill="none"
          stroke="url(#waveStroke)"
          strokeWidth="10"
          vectorEffect="non-scaling-stroke"
        />
        {/* crisp main stroke */}
        <path
          d="M0,78 C220,28 430,112 720,84 C1000,56 1210,14 1440,56"
          fill="none"
          stroke="url(#waveStroke)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        {/* thin secondary offset stroke for depth */}
        <path
          d="M0,94 C240,44 450,122 740,98 C1010,74 1220,34 1440,72"
          fill="none"
          stroke="#0b93ec"
          strokeOpacity=".55"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      
    </section>
  );
}
