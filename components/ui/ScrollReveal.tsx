"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const page = document.querySelector(".home-page");
    const sections = page?.querySelectorAll<HTMLElement>("[data-scroll-reveal]");

    if (!page || !sections?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    );

    page.classList.add("has-scroll-reveal");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      page.classList.remove("has-scroll-reveal");
    };
  }, []);

  return null;
}
