"use client";

import { useEffect, useRef } from "react";
import type { Home } from "../_content/home";
import { GEAR_PATH, TICKS_PATH } from "./gear-paths";

const IMG = "/landing-assets/v2";
const WAVE_BARS = 24;

/** Connector between two columns: three curves meeting at the middle (desktop)
    or three straight drops (stacked, mobile). `dir` is where the curves converge. */
function Wire({ dir }: { dir: "in" | "out" }) {
  const ys = [82, 175, 268];
  const desk = ys.map((y) => (dir === "in" ? `M100 ${y} C50 ${y} 50 175 0 175` : `M100 175 C50 175 50 ${y} 0 ${y}`));
  return (
    <div className="v2-wire" aria-hidden="true">
      <svg className="cx" viewBox="0 0 100 300" preserveAspectRatio="none">
        {desk.map((d) => (
          <path key={`b${d}`} className="base" d={d} />
        ))}
        {desk.map((d) => (
          <path key={`p${d}`} className="pulse" pathLength={100} d={d} />
        ))}
      </svg>
      <svg className="cy" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className="base" d="M50 0 L50 100" />
        <path className="pulse" pathLength={100} d="M50 0 L50 100" />
      </svg>
    </div>
  );
}

/** The "what goes in → workshop → what comes out" diagram. Server-renders the
    first quote/draft; the client rotates quotes, types drafts and counts up. */
export function SystemDiagram({ c }: { c: Home["system"] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    // rotating customer quotes
    const rot = el.querySelector<HTMLElement>("[data-rot]");
    if (rot) {
      const ps = rot.querySelectorAll("p");
      let i = 0;
      timers.push(
        window.setInterval(() => {
          ps[i].classList.remove("on");
          i = (i + 1) % ps.length;
          ps[i].classList.add("on");
        }, 3200),
      );
    }

    // typed draft: erase, then type the next line
    const out = el.querySelector<HTMLElement>("[data-type]");
    let stopped = false;
    if (out) {
      const lines = c.core.drafts;
      let li = 0;
      let ch = lines[0].length;
      let dir = -1;
      const step = () => {
        if (stopped) return;
        const t = lines[li];
        if (dir > 0) {
          ch++;
          out.textContent = t.slice(0, ch);
          if (ch >= t.length) {
            dir = -1;
            return later(step, 2600);
          }
          return later(step, 45);
        }
        ch -= 3;
        if (ch <= 0) {
          ch = 0;
          out.textContent = "";
          li = (li + 1) % lines.length;
          dir = 1;
          return later(step, 300);
        }
        out.textContent = t.slice(0, ch);
        later(step, 18);
      };
      step();
    }

    return () => {
      stopped = true;
      timers.forEach((t) => {
        clearTimeout(t);
        clearInterval(t);
      });
    };
  }, [c.core.drafts]);

  const { in: inn, core, out } = c;
  const news = [...inn.news.items, inn.news.items[0]]; // looped ticker

  return (
    <div className="v2" ref={root} role="img" aria-label={c.aria}>
      {/* IN */}
      <div className="v2-col v2-in">
        <div className="v2-h">{inn.heading}</div>
        <div className="v2-row">
          <span className="v2-k">{inn.pains.label}</span>
          <div className="rot" data-rot>
            {inn.pains.quotes.map((q, i) => (
              <p key={q} className={i === 0 ? "on" : undefined}>
                {q}
              </p>
            ))}
          </div>
          <span className="v2-m">{inn.pains.countText}</span>
        </div>
        <div className="v2-row">
          <span className="v2-k">{inn.news.label}</span>
          <div className="ticker">
            <ul>
              {news.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </div>
          <span className="v2-m">{inn.news.countText}</span>
        </div>
        <div className="v2-row">
          <span className="v2-k">{inn.voice.label}</span>
          <span className="v2-t">{inn.voice.text}</span>
          <span className="v2-wave" aria-hidden="true">
            {Array.from({ length: WAVE_BARS }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span className="v2-m">{inn.voice.meta}</span>
        </div>
      </div>

      <Wire dir="in" />

      {/* WORKSHOP */}
      <div className="v2-core">
        <div className="v2-h">{core.heading}</div>
        <div className="ttl">
          <small>{core.sub}</small>
        </div>
        <div className="v2-engine">
          <span className="st st-t">{core.stages.write}</span>
          <span className="st st-r">{core.stages.design}</span>
          <span className="st st-b">{core.stages.record}</span>
          <span className="st st-l">{core.stages.schedule}</span>
          <div className="eg">
            <svg viewBox="0 0 220 220" aria-hidden="true">
              <circle className="eg-o" cx="110" cy="110" r="100" />
              <g className="eg-arc">
                <circle cx="110" cy="110" r="100" pathLength={100} strokeDasharray="25 75" strokeDashoffset="-62.5" />
              </g>
              <circle className="eg-o2" cx="110" cy="110" r="84" strokeDasharray="2 5" />
              <g className="eg-gear">
                <path d={GEAR_PATH} />
                <circle cx="110" cy="110" r="50" />
              </g>
              <path className="eg-ticks" d={TICKS_PATH} />
              <circle className="eg-in" cx="110" cy="110" r="32" />
            </svg>
            <div className="eg-c">
              <b>{core.name}</b>
              <small>{core.soul}</small>
            </div>
          </div>
        </div>
        <div className="v2-draft">
          <small>{core.draftLabel}</small>
          <p>
            <span data-type>{core.drafts[0]}</span>
            <span className="caret" />
          </p>
        </div>
      </div>

      <Wire dir="out" />

      {/* OUT */}
      <div className="v2-col v2-out">
        <div className="v2-h">{out.heading}</div>
        {out.items.map((it) => (
          <div className="v2-row" key={it.kind}>
            <div className="ox">
              {it.kind === "post" && (
                <span className="ox-vis vis-post">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${IMG}/post.jpg`} alt="" loading="lazy" />
                  <i />
                  <i />
                </span>
              )}
              {it.kind === "car" && (
                <span className="ox-vis vis-car">
                  <span className="strip">
                    {["c1", "c2", "c3", "c4", "c1"].map((n, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={i} src={`${IMG}/${n}.jpg`} alt="" loading="lazy" />
                    ))}
                  </span>
                  <span className="cdots">
                    <b />
                    <b />
                    <b />
                  </span>
                </span>
              )}
              {it.kind === "vid" && (
                <span className="ox-vis vis-vid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${IMG}/reel.jpg`} alt="" loading="lazy" />
                  <span className="tri" />
                </span>
              )}
              <div className="ox-b">
                <b>{it.title}</b>
                <p>{it.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
