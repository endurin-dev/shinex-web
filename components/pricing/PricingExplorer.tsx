"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  HOURLY_NOTICE,
  PRICING_DISCLAIMER,
  type Price,
  type PriceItem,
  money,
} from "@/data/pricing";
import { BUSINESS } from "@/data/faqs";

function PriceTag({ price }: { price: Price }) {
  if (price.quote) {
    return <span className="pr-quote-tag">Request a Quote</span>;
  }
  return (
    <span className="pr-price">
      {price.from && <em>From</em>}
      <b>
        {money(price.min ?? 0)}
        {price.max !== undefined && <>–{money(price.max)}</>}
      </b>
      {price.unit && <small>{price.unit}</small>}
    </span>
  );
}

function PriceRow({ item, href }: { item: PriceItem; href: string }) {
  return (
    <li className="pr-row">
      <Link href={href} className="pr-row-link" aria-label={`Get a quote for ${item.name}`}>
        <span className="pr-row-name">
          <strong>{item.name}</strong>
          {item.note && <small>{item.note}</small>}
        </span>
        <PriceTag price={item.price} />
        <span className="pr-row-arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}

const TYPE_BADGE = {
  hourly: "Charged per cleaner, per hour",
  fixed: "Fixed starting prices",
  mixed: "Fixed & hourly pricing",
} as const;

export default function PricingExplorer() {
  const [active, setActive] = useState(CATEGORIES[0].slug);
  const [extra, setExtra] = useState("");

  // open the right tab from a link like /pricing#high-pressure-cleaning
  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (CATEGORIES.some((c) => c.slug === fromHash)) setActive(fromHash);
  }, []);

  const select = (slug: string) => {
    setActive(slug);
    setExtra("");
    window.history.replaceState(null, "", `#${slug}`);
  };

  const category = useMemo(
    () => CATEGORIES.find((c) => c.slug === active) ?? CATEGORIES[0],
    [active]
  );

  const quoteHref = (item?: string) => {
    const params = new URLSearchParams({ service: category.title });
    if (item) params.set("item", item);
    return `/contact?${params.toString()}#quote`;
  };

  const customHref = () => {
    const params = new URLSearchParams({ service: category.title });
    if (extra.trim()) params.set("extras", extra.trim());
    return `/contact?${params.toString()}#quote`;
  };

  return (
    <div className="pr-explorer" id="prices">
      {/* ---------- Tabs ---------- */}
      <div className="pr-tabs" role="tablist" aria-label="Service categories">
        {CATEGORIES.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            role="tab"
            id={`tab-${c.slug}`}
            aria-selected={c.slug === active}
            aria-controls={`panel-${c.slug}`}
            className={`pr-tab ${c.slug === active ? "is-active" : ""}`}
            onClick={() => select(c.slug)}
          >
            <span className="pr-tab-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="pr-tab-icon" aria-hidden="true">
              {c.icon}
            </span>
            <span className="pr-tab-label">{c.short}</span>
          </button>
        ))}
      </div>

      {/* ---------- Panel ---------- */}
      <div
        className="pr-panel"
        role="tabpanel"
        id={`panel-${category.slug}`}
        aria-labelledby={`tab-${category.slug}`}
        key={category.slug}
      >
        <header className="pr-panel-head">
          <span className="pr-panel-icon" aria-hidden="true">
            {category.icon}
          </span>
          <div>
            <h3>{category.title}</h3>
            <p>{category.summary}</p>
          </div>
          <span className={`pr-badge pr-badge--${category.type}`}>{TYPE_BADGE[category.type]}</span>
        </header>

        <ul className="pr-list">
          {category.items.map((item) => (
            <PriceRow key={item.name} item={item} href={quoteHref(item.name)} />
          ))}
        </ul>

        {category.extras && (
          <div className="pr-block">
            <h4>{category.extras.title}</h4>
            <ul className="pr-list pr-list--compact">
              {category.extras.items.map((item) => (
                <PriceRow key={item.name} item={item} href={quoteHref(item.name)} />
              ))}
            </ul>
          </div>
        )}

        {category.customExtras && (
          <div className="pr-block pr-custom">
            <label htmlFor="pr-extra">
              <strong>Need something else?</strong>
              <span>Tell us any extra jobs you would like included and we will add them to your quote.</span>
            </label>
            <textarea
              id="pr-extra"
              rows={3}
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              placeholder="e.g. balcony clean, garage, inside cupboards, pet hair removal…"
            />
            <Link href={customHref()} className="button button--outline">
              Add to my quote request →
            </Link>
          </div>
        )}

        {category.contracts && (
          <div className="pr-block pr-contract">
            <div>
              <h4>{category.contracts.title}</h4>
              <p>{category.contracts.text}</p>
              <ul className="pr-chips">
                {category.contracts.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <Link href={quoteHref("Ongoing contract")} className="button button--primary">
              Get a Custom Quote
            </Link>
          </div>
        )}

        {category.notes && (
          <ul className="pr-notes">
            {category.notes.map((n) => (
              <li key={n}>
                <i aria-hidden="true">i</i>
                {n}
              </li>
            ))}
          </ul>
        )}

        {(category.type === "hourly" || category.type === "mixed") && (
          <p className="pr-hourly-note">
            <i aria-hidden="true">⏱</i>
            {HOURLY_NOTICE}
          </p>
        )}

        <footer className="pr-panel-foot">
          <p>{PRICING_DISCLAIMER}</p>
          <div className="pr-panel-actions">
            <Link href={quoteHref()} className="button button--primary">
              Request a Free Quote
            </Link>
            <a href={BUSINESS.phoneHref} className="button button--outline">
              ☎ {BUSINESS.phone}
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}