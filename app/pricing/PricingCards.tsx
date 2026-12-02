import type { CSSProperties } from "react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { formatPrice, type Category } from "@/data/pricing";

// Distinct font used only for prices
const priceFont = Space_Grotesk({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

function badgeFor(type: Category["type"]) {
  if (type === "fixed") return "Fixed starting prices";
  if (type === "hourly") return "Hourly rates";
  return "Fixed & hourly rates";
}

/**
 * Image for a package. Uses an `image` field if your data has one,
 * or `icon` when it holds an image path/URL. Otherwise the card shows
 * a styled placeholder (with the emoji icon, if any).
 */
function imageFor(c: Category): string | undefined {
  return [c.image, c.icon].find(
    (v): v is string => typeof v === "string" && /^(\/|https?:\/\/|data:image)/.test(v),
  );
}

export default function PricingCards({ categories }: { categories: Category[] }) {
  const cards = categories.map((c, i) => {
    const src = imageFor(c);
    return {
      id: c.slug || String(i),
      slug: c.slug,
      badge: badgeFor(c.type),
      title: c.title,
      description: c.summary,
      src,
      emoji: src ? "" : c.icon,
      hue: 212 + (i % 5) * 14,
      items: c.items.map((it) => ({ label: it.name, price: formatPrice(it.price) })),
    };
  });

  return (
    <div>
      <nav className="pk-nav" aria-label="Jump to a service">
        <div className="pk-wrap pk-nav-inner">
          {cards.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="pk-chip">
              {c.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="pk-wrap pk-section-head">
        <h2>Choose your service</h2>
        <p>Pick a package to see its starting prices, then request a free quote.</p>
      </div>

      <div className="pk-wrap pk-grid">
        {cards.map((c) => (
          <article
            key={c.id}
            id={c.id}
            className="pk-card"
            aria-labelledby={`${c.id}-title`}
            style={{ "--pk-hue": c.hue } as CSSProperties}
          >
            <div className={c.src ? "pk-media" : "pk-media pk-media--ph"}>
              {c.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.src} alt="" loading="lazy" decoding="async" />
              ) : c.emoji ? (
                <span className="pk-media-emoji" aria-hidden="true">
                  {c.emoji}
                </span>
              ) : null}
              <span className="pk-badge">{c.badge}</span>
            </div>

            <div className="pk-card-body">
              <h3 id={`${c.id}-title`}>{c.title}</h3>
              <p>{c.description}</p>

              <div className="pk-items-head" aria-hidden="true">
                <span>Service</span>
                <span>Price</span>
              </div>
              <ul className="pk-items">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <span className="pk-item-label">{it.label}</span>
                    <span className={`pk-item-price ${priceFont.className}`}>{it.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pk-card-foot">
              <Link href={`/contact?service=${encodeURIComponent(c.slug)}`} className="pk-cta">
                Get a free quote
              </Link>
              <span className="pk-foot-note">Exact price confirmed before work starts</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}