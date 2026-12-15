"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "../_content/content";


/** Sticky top bar: logo, a tab per page section (highlighted while that section
    is on screen), the language switch and the launch-offer tab. */
export function NavTabs({
  nav,
  arrow,
  lang,
  launchId = "launch",
  heroSelector = ".lp-hero",
  launchOpensDialog = false,
  registerLink,
}: {
  nav: Content["nav"];
  arrow: string;
  lang: "he" | "en";
  /** Section the launch/CTA tab jumps to. */
  launchId?: string;
  /** The top-of-page section; nothing is highlighted while it is on screen. */
  heroSelector?: string;
  /** Marks the launch button data-book so a dialog (BookDialog) can open from it. */
  launchOpensDialog?: boolean;
  /** Optional extra link (e.g. registration) shown before the language switch. */
  registerLink?: { label: string; href: string };
}) {
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  // Scroll-spy: the active section is the one crossing the middle band of the viewport.
  useEffect(() => {
    // Each tab may cover several sections; a section highlights its tab.
    const tabOf = new Map<string, string>([[launchId, launchId]]);
    for (const t of nav.tabs) for (const id of [t.id, ...(t.also ?? [])]) tabOf.set(id, t.id);
    const sections = [...tabOf.keys()].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(tabOf.get(e.target.id) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    // Above the first section (the hero), nothing is active.
    const hero = document.querySelector(heroSelector);
    const heroObserver = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActive(null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, [nav.tabs, launchId, heroSelector]);

  // On narrow screens the tabs are a horizontal strip: keep the active one in view.
  // Scrolls only the strip itself, never the page.
  useEffect(() => {
    const el = strip.current;
    if (!el || !active || el.scrollWidth <= el.clientWidth) return;
    const tab = el.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!tab) return;
    const t = tab.getBoundingClientRect();
    const s = el.getBoundingClientRect();
    el.scrollBy({ left: t.left + t.width / 2 - (s.left + s.width / 2), behavior: "smooth" });
  }, [active]);

  const current = (id: string) => (active === id ? ("location" as const) : undefined);

  return (
    <header className="lp-header">
      <div className="lp-wrap lp-nav">
        <a href="#top" dir="ltr" className="lp-logo" aria-label="Ansora">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/landing-assets/logo.png" alt="" className="lp-logo-mark" />
          <span>Ansora</span>
        </a>
        <nav className="lp-tabs" ref={strip} aria-label={lang === "he" ? "ניווט ראשי" : "Main"}>
          {nav.tabs.map((t) => (
            <a key={t.id} href={`#${t.id}`} aria-current={current(t.id)}>
              {t.label}
            </a>
          ))}
        </nav>
        <div className="lp-nav-end">
          {registerLink && (
            <a href={registerLink.href} target="_blank" rel="noopener" className="lp-lang">
              {registerLink.label}
            </a>
          )}
          <a href={nav.otherHref} hrefLang={lang === "he" ? "en" : "he"} className="lp-lang">
            {nav.other}
          </a>
          <a href={`#${launchId}`} className="lp-nav-cta" aria-current={current(launchId)} data-book={launchOpensDialog ? "" : undefined}>
            {nav.launch} <span aria-hidden="true">{arrow}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
