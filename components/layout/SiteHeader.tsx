"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import BrandLogo from "@/components/layout/BrandLogo";
import { BUSINESS } from "@/data/faqs";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header site-header--redesigned">
      <div className="header-inner">
        <BrandLogo />

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>

        <nav
          className={`main-nav${open ? " main-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {links.map(({ label, href }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
            const className = [
              "main-nav-link",
              active ? "is-active" : "",
              href === "/pricing" ? "nav-pricing" : "",
            ].filter(Boolean).join(" ");

            return (
            <Link
              key={label}
              href={href}
              className={className}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            className="phone-link header-phone"
            href={BUSINESS.phoneHref}
            aria-label={`Call ShineX on ${BUSINESS.phone}`}
          >
            <Phone size={17} aria-hidden="true" />
            <span>
              <small>Call our team</small>
              <strong>{BUSINESS.phone}</strong>
            </span>
          </a>
          <Link
            className="button button--primary header-quote"
            href="/booking"
            onClick={() => setOpen(false)}
          >
            Book Now <b>→</b>
          </Link>
        </div>
      </div>
    </header>
  );
}