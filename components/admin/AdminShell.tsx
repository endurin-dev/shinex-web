"use client";

import type { ReactNode } from "react";
import BrandLogo from "@/components/layout/BrandLogo";

export type AdminSection = "overview" | "packages" | "gallery" | "quotes" | "bookings" | "account";

const links: { id: AdminSection; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "packages", label: "Pricing packages", icon: "◇" },
  { id: "gallery", label: "Before & after", icon: "▧" },
  { id: "quotes", label: "Quote requests", icon: "✉" },
  { id: "bookings", label: "Bookings", icon: "▣" },
  { id: "account", label: "Account", icon: "⚙" },
];

export default function AdminShell({
  active,
  onNavigate,
  onLogout,
  children,
}: {
  active: AdminSection;
  onNavigate: (section: AdminSection) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <BrandLogo href="/admin/dashboard" admin />
        <span className="admin-sidebar-label">WORKSPACE</span>
        <nav aria-label="Admin navigation">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={active === link.id ? "is-active" : ""}
              onClick={() => onNavigate(link.id)}
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
              {(link.id === "quotes" || link.id === "bookings") && <i aria-hidden="true">●</i>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="/" target="_blank" rel="noreferrer">↗ View website</a>
          <button type="button" onClick={onLogout}>↪ Sign out</button>
        </div>
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  );
}
