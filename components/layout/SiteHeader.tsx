"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import BrandLogo from "@/components/layout/BrandLogo";
import { BUSINESS } from "@/data/faqs";
import { CATEGORIES, type Category } from "@/data/pricing";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [navServices, setNavServices] = useState<Category[]>(CATEGORIES);
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    fetch("/api/services", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((result: { services?: Category[] }) => {
        if (active && Array.isArray(result.services)) setNavServices(result.services);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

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
          {links.slice(0, 2).map(({ label, href }) => (
            <NavLink
              key={label}
              label={label}
              href={href}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
            />
          ))}

          <div
            className={`nav-dropdown${servicesOpen ? " nav-dropdown--open" : ""}`}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="nav-dropdown-trigger">
              <Link
                href="/services"
                className={`main-nav-link${pathname.startsWith("/services") ? " is-active" : ""}`}
                aria-current={pathname.startsWith("/services") ? "page" : undefined}
                onClick={() => {
                  setOpen(false);
                  setServicesOpen(false);
                }}
              >
                Services
              </Link>
              <button
                type="button"
                aria-label={servicesOpen ? "Close services menu" : "Open services menu"}
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((current) => !current)}
              >
                <ChevronDown size={14} aria-hidden="true" />
              </button>
            </div>
            <div className="nav-dropdown-menu" aria-label="Cleaning services">
              <Link className="nav-dropdown-all" href="/services" onClick={() => { setOpen(false); setServicesOpen(false); }}>
                <span>
                  <small>ShineX service directory</small>
                  Explore all services
                </span>
                <b>→</b>
              </Link>
              <div className="nav-dropdown-grid">
                {navServices.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/services/${category.slug}`}
                    onClick={() => { setOpen(false); setServicesOpen(false); }}
                    className="nav-dropdown-service"
                  >
                    <img src={category.image || "/images/services.webp"} alt="" />
                    <span>
                      <strong>{category.title}</strong>
                      <small>View service →</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {links.slice(2).map(({ label, href }) => (
            <NavLink
              key={label}
              label={label}
              href={href}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
            />
          ))}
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

function NavLink({
  label,
  href,
  pathname,
  onNavigate,
}: {
  label: string;
  href: string;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const className = [
    "main-nav-link",
    active ? "is-active" : "",
    href === "/pricing" ? "nav-pricing" : "",
  ].filter(Boolean).join(" ");

  return (
    <Link href={href} className={className} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      {label}
    </Link>
  );
}