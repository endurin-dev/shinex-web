import Image from "next/image";
import { MessageCircle, Share2, ThumbsUp } from "lucide-react";
import { socials, type Social } from "@/data/socials";

const reasons = [
  "Cleaning transformations",
  "Behind-the-scenes moments",
  "Tips and special offers",
];

function SocialIcon({ id }: { id: Social["id"] }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-stroke">
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1" className="icon-dot" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.04 1.75 4.12 1.12 1.1 2.7 1.59 4.24 1.75v4.02c-1.44-.05-2.9-.35-4.22-.97-.57-.26-1.1-.6-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.8-1.36 3.95-1.33 1.98-3.65 3.26-6.03 3.29-1.47.08-2.96-.32-4.19-1.14-2.05-1.34-3.49-3.71-3.51-6.2-.02-.62-.03-1.24.01-1.85.21-2.21 1.3-4.29 3-5.73 1.93-1.67 4.66-2.43 7.18-2.01.02 1.48-.04 2.96-.04 4.44-1-.32-2.17-.23-3.05.38-.64.42-1.13 1.08-1.38 1.8-.21.52-.15 1.1-.15 1.65.24 1.65 1.84 3.04 3.54 2.89 1.13-.01 2.21-.67 2.8-1.63.19-.33.4-.67.41-1.05.1-1.86.06-3.72.07-5.58.01-4.18-.01-8.36.02-12.54z" />
    </svg>
  );
}

export default function SocialSection() {
  return (
    <section
      className="social-section section-wrap"
      data-scroll-reveal
      aria-labelledby="social-heading"
    >
      <div className="social-layout">
        <div className="social-copy">
          <p className="social-eyebrow">
            <span aria-hidden="true" />
            A little more ShineX
          </p>
          <h2 id="social-heading">
            Follow along.
            <span>Stay inspired.</span>
          </h2>
          <p className="social-intro">
            Get a closer look at our work, meet the team behind the clean, and find
            practical ideas for your home or business.
          </p>

          <ul className="social-reasons">
            {reasons.map((reason) => (
              <li key={reason}>
                <span aria-hidden="true">✓</span>
                {reason}
              </li>
            ))}
          </ul>

          <div className="social-platforms" aria-label="Follow ShineX">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-platform social-platform--${social.id}`}
                aria-label={`Follow ShineX on ${social.label}`}
              >
                <span className="social-platform-icon">
                  <SocialIcon id={social.id} />
                </span>
                <span className="social-platform-copy">
                  <small>FOLLOW US ON</small>
                  <strong>{social.label}</strong>
                  <span>{social.handle}</span>
                </span>
                <span className="social-platform-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <aside className="social-feature" aria-label="ShineX social media video">
          <div className="social-feature-heading">
            <Image
              className="social-feature-logo"
              src="/images/logo.jpg"
              alt=""
              width={110}
              height={60}
              aria-hidden="true"
            />
            <span>
              <strong>ShineX Property Services</strong>
              <small>Perth, Western Australia</small>
            </span>
            <span className="social-feature-live">
              <i aria-hidden="true" /> Latest
            </span>
          </div>

          <div className="social-feature-video">
            <video
              className="social-video"
              src="/videos/social-media.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="ShineX cleaning work and social media highlights"
            />
          </div>

          <div className="social-feature-footer">
            <div>
              <strong>Good work deserves to be shared.</strong>
              <span>Follow our latest projects and updates.</span>
            </div>
          </div>

          <div className="social-post-actions" aria-hidden="true">
            <span><ThumbsUp size={15} /> Like</span>
            <span><MessageCircle size={15} /> Comment</span>
            <span><Share2 size={15} /> Share</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
