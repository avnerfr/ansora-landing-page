"use client";

import { useEffect, useState } from "react";
import type { Home } from "../_content/home";

/** Rotating customer messages in the hero, styled as WhatsApp bubbles. All
    messages share one grid cell so the card keeps the height of the longest. */
export function CustomerQuotes({ c }: { c: Home["hero"]["quotes"] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = c.items.length;

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // longer messages stay longer
    const delay = Math.max(6000, c.items[active].text.length * 45);
    const timer = setTimeout(() => setActive((active + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [active, paused, count, c.items]);

  return (
    <aside
      className="wa"
      aria-label={c.aria}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wa-empty" aria-hidden="true" />
      <div className="wa-stack">
        {c.items.map((q, i) => (
          <figure className={i === active ? "wa-msg on" : "wa-msg"} key={q.text} aria-hidden={i !== active}>
            <blockquote>{q.text}</blockquote>
            <figcaption>
              {q.time}
              <svg viewBox="0 0 18 11" width="18" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M1 6l3 3.2L11 1.5M7.5 8.6l.7.6L16.5 1.5" />
              </svg>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wa-empty wa-empty-out" aria-hidden="true" />
      <div className="wa-dots">
        {c.items.map((q, i) => (
          <button type="button" key={q.text} aria-label={`${c.dot} ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)} />
        ))}
      </div>
    </aside>
  );
}
