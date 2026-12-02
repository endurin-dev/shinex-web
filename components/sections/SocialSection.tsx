import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { socials, type Social } from "@/data/socials";

const perks = [
  { icon: "✨", text: "Cleaning transformations" },
  { icon: "🎬", text: "Behind the scenes" },
  { icon: "🏷️", text: "Special offers" },
];

function SocialIcon({ id }: { id: Social["id"] }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-stroke">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" className="icon-dot" />
    </svg>
  );
}

export default function SocialSection() {
  return (
    <section className="social-section section-wrap" aria-label="Follow us on social media">
      <div className="social-stage">
        {/* decorative layers */}
        <div className="social-dots" aria-hidden="true" />
        <svg className="social-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="socialWaveStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0079e9" stopOpacity="0" />
              <stop offset="30%" stopColor="#00a9ff" />
              <stop offset="70%" stopColor="#56d2ff" />
              <stop offset="100%" stopColor="#0079e9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="social-wave-glow" d="M0,70 C260,10 480,110 760,60 C1020,14 1230,20 1440,64" fill="none" stroke="url(#socialWaveStroke)" strokeWidth="8" vectorEffect="non-scaling-stroke" />
          <path d="M0,70 C260,10 480,110 760,60 C1020,14 1230,20 1440,64" fill="none" stroke="url(#socialWaveStroke)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* LEFT TOP: text + buttons */}
        <div className="social-info">
          <SectionHeading
            eyebrow="STAY CONNECTED"
            title={<>Follow Us on <span className="blue-text">Social Media</span></>}
          />
          <p>
            See our latest cleaning transformations, behind-the-scenes moments and special offers.
            Follow ShineX Property Services and join our growing community across Perth.
          </p>

          <ul className="social-perks">
            {perks.map((p) => (
              <li key={p.text}>
                <span aria-hidden="true">{p.icon}</span>
                {p.text}
              </li>
            ))}
          </ul>

          <ul className="social-list">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-link social-link--${s.id}`}
                  aria-label={`Follow ShineX on ${s.label}`}
                >
                  <span className="social-link-icon"><SocialIcon id={s.id} /></span>
                  <span className="social-link-text">
                    <strong>Follow on {s.label}</strong>
                    <small>{s.handle}</small>
                  </span>
                  <span className="social-link-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* LEFT BOTTOM: Facebook page rising from the card edge */}
        <div className="social-phone">
          <div className="phone-screen">
            <Image
              src="/images/social-media-transparent.png"
              alt="ShineX Property Services Facebook page"
              fill
              sizes="(max-width: 900px) 45vw, 220px"
              className="phone-media"
            />
          </div>
          <div className="social-note">
            <strong>Join our community</strong>
            <span>Updates, tips and offers for Perth homes and businesses.</span>
          </div>
        </div>

        {/* RIGHT: landscape video */}
        <div className="social-media">
          <div className="social-glow" aria-hidden="true" />

          <div className="video-ring">
            <div className="video-frame">
              <div className="video-bar" aria-hidden="true">
                <i /><i /><i />
                <span>ShineX Property Services</span>
              </div>
              <div className="video-wrap">
                <video
                  className="video-media"
                  src="/videos/social-media.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="ShineX social media video"
                />
                <span className="video-badge"><i aria-hidden="true" /> Latest from ShineX</span>
              </div>
            </div>
          </div>

          <span className="social-chip social-chip--like">👍 Like</span>
          <span className="social-chip social-chip--comment">💬 Comment</span>
          <span className="social-chip social-chip--share">↗ Share</span>
        </div>
      </div>
    </section>
  );
}