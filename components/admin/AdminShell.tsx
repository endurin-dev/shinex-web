"use client";

import { useState } from "react";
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
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`admin-shell${collapsed ? " admin-shell--collapsed" : ""}`}>
      <aside className="admin-sidebar" aria-label="Admin workspace">
        <div className="admin-sidebar-top">
          {collapsed ? (
            <a className="admin-sidebar-monogram" href="/admin/dashboard" aria-label="ShineX admin home">SX</a>
          ) : (
            <BrandLogo href="/admin/dashboard" admin />
          )}
          <button
            type="button"
            className="admin-sidebar-toggle"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls="admin-navigation"
            onClick={() => setCollapsed((value) => !value)}
          >
            <span aria-hidden="true">{collapsed ? "»" : "«"}</span>
          </button>
        </div>
        <span className="admin-sidebar-label">WORKSPACE</span>
        <nav id="admin-navigation" aria-label="Admin navigation">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={active === link.id ? "is-active" : ""}
              aria-current={active === link.id ? "page" : undefined}
              title={collapsed ? link.label : undefined}
              onClick={() => onNavigate(link.id)}
            >
              <span aria-hidden="true">{link.icon}</span>
              <span className="admin-nav-label">{link.label}</span>
              {(link.id === "quotes" || link.id === "bookings") && <i aria-hidden="true">●</i>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="/" target="_blank" rel="noreferrer" title={collapsed ? "View website" : undefined}>
            <span aria-hidden="true">↗</span><span className="admin-nav-label">View website</span>
          </a>
          <button type="button" onClick={onLogout} title={collapsed ? "Sign out" : undefined}>
            <span aria-hidden="true">↪</span><span className="admin-nav-label">Sign out</span>
          </button>
        </div>
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  );
}
