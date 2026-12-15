import type { ReactNode } from "react";
import { HOME } from "../_content/home";
import { REGISTER_URL } from "../_content/content";
import { BookDialog } from "./BookDialog";
import { NavTabs } from "./NavTabs";
import { SystemDiagram } from "./SystemDiagram";

/** Where the "book a fit call" buttons go. Replace with the calendar link when
    there is one; until then they jump to the closing section. */
const BOOK = "#launch";

/** Sections hidden until their content exists. Flip to true once the real
    testimonial screenshots / calendar link are in home.ts. */
const SHOW_TESTIMONIAL = false;
const BOOK_URL_READY = false;

const ICONS: Record<string, ReactNode> = {
  book: (
    <>
      <path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2Z" />
      <path d="M8 8h6" />
    </>
  ),
  person: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 11l2 2 4-4" />
    </>
  ),
  group: (
    <>
      <circle cx="8" cy="9" r="2.5" />
      <circle cx="16" cy="9" r="2.5" />
      <path d="M3 19c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
      <path d="M11 19c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5" />
    </>
  ),
  live: (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M10 9l4 2-4 2z" />
      <path d="M8 21h8" />
    </>
  ),
  star: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" />,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
};

export function Home() {
  const c = HOME;
  const Book = ({ className = "btn btn-main" }: { className?: string }) => (
    <a className={className} href={BOOK} data-book>
      {c.cta}
    </a>
  );

  return (
    <div dir="rtl" lang="he" className="lp hm">
      <a href="#main" className="lp-skip">
        {c.nav.skip}
      </a>

      <NavTabs
        nav={c.nav}
        arrow="←"
        lang="he"
        launchId="launch"
        launchOpensDialog
        registerLink={{ label: c.nav.register, href: REGISTER_URL }}
        heroSelector=".hm-hero"
      />

      <main id="main">
        {/* Hero */}
        <section className="hm-hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <h1>{c.hero.title}</h1>
              <p className="h1-sub">{c.hero.sub}</p>
              <p className="lead">{c.hero.lead}</p>
              <div className="ctas">
                <Book />
                <a className="link" href="#system">
                  {c.hero.how}
                </a>
              </div>
              <p className="notalone">
                <b>{c.hero.notAlone.strong}</b>
                <span className="na-list">
                  {c.hero.notAlone.items.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
              </p>
            </div>

            <aside className="week" aria-label={c.hero.week.aria}>
              <div className="week-h">
                <b>{c.hero.week.title}</b>
              </div>
              <div className="quote">
                <span className="src">{c.hero.week.quoteSrc}</span>
                <p className="he">{c.hero.week.quoteHe}</p>
              </div>
              <div className="ideas">
                {c.hero.week.ideas.map((i) => (
                  <div className="idea" key={i.text}>
                    <span className={`k k-${i.kind}`}>{i.label}</span>
                    <p>
                      {i.text}
                      <small>{i.src}</small>
                    </p>
                  </div>
                ))}
              </div>
              <div className="week-f">
                <span>{c.hero.week.footer}</span>
              </div>
            </aside>
          </div>
        </section>

        {/* Why the business gets stuck */}
        <section id="changed" className="bg-white">
          <div className="wrap split">
            <div className="split-head">
              <p className="kicker">{c.stuck.kicker}</p>
              <h2>{c.stuck.title}</h2>
            </div>
            <div>
              <div className="points">
                {c.stuck.points.map((p) => (
                  <div className="pt" key={p}>
                    <h3>{p}</h3>
                  </div>
                ))}
              </div>
              <div className="trap-end">
                {c.stuck.end.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The system */}
        <section id="system" className="hm-system">
          <div className="wrap">
            <div className="head">
              <h2>{c.system.title}</h2>
              <p className="lead">{c.system.lead}</p>
            </div>
            <SystemDiagram c={c.system} />
            <div className="soul">
              <span className="pill">{c.system.soulPill}</span>
              <p>{c.system.soulText}</p>
            </div>
          </div>
        </section>

        {/* Agency vs Ansora */}
        <section id="compare" className="cmp-sec">
          <div className="wrap split">
            <div className="split-head">
              <h2>{c.compare.title}</h2>
            </div>
            <div className="cmp" role="table" aria-label={c.compare.aria}>
              <div className="cmp-row cmp-head" role="row">
                <div className="q" role="columnheader" />
                <div className="no" role="columnheader">
                  {c.compare.agency}
                </div>
                <div className="yes" role="columnheader">
                  {c.compare.ansora}
                </div>
              </div>
              {c.compare.rows.map((r) => (
                <div className="cmp-row" role="row" key={r.q}>
                  <div className="q" role="rowheader">
                    {r.q}
                  </div>
                  <div className="no" role="cell">
                    {r.no}
                  </div>
                  <div className="yes" role="cell">
                    {r.yes}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial: hidden until the client screenshots arrive */}
        {SHOW_TESTIMONIAL && (
        <section className="voice-sec bg-white">
          <div className="wrap split">
            <div />
            <figure className="testi">
              <blockquote>
                <span className="ph">{c.testimonial.quote}</span>
              </blockquote>
              <figcaption>
                <span className="ph">{c.testimonial.name}</span>, <span className="ph">{c.testimonial.business}</span>
              </figcaption>
            </figure>
          </div>
        </section>
        )}

        {/* How to start */}
        <section id="how" className="bg-cyan">
          <div className="wrap split">
            <div className="split-head">
              <h2>{c.how.title}</h2>
              <Book />
            </div>
            <ol className="steps">
              {c.how.steps.map((s) => (
                <li key={s.title}>
                  <div>
                    <span className="who">{s.who}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it is for */}
        <section id="fit" className="bg-white">
          <div className="wrap split">
            <div className="split-head">
              <h2>{c.fit.title}</h2>
            </div>
            <div>
              <div className="fit">
                {c.fit.items.map((t) => (
                  <div key={t}>
                    <h3>{t}</h3>
                  </div>
                ))}
              </div>
              <div className="fit-end">
                <p>{c.fit.end}</p>
                <Book />
              </div>
            </div>
          </div>
        </section>

        {/* Promise */}
        <section id="promise" className="promise-sec">
          <div className="wrap split">
            <div className="split-head">
              <p className="kicker">{c.promise.kicker}</p>
              <h2>{c.promise.title}</h2>
              <p className="lead">{c.promise.lead}</p>
            </div>
            <div className="promise">
              {c.promise.items.map((p) => (
                <div key={p.title}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {ICONS[p.icon]}
                  </svg>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video */}
        <section id="video" className="bg-white">
          <div className="wrap split">
            <div className="split-head">
              <p className="kicker">{c.video.kicker}</p>
              <h2>{c.video.title}</h2>
            </div>
            <video
              className="video"
              src="/explanation.mp4"
              controls
              playsInline
              preload="metadata"
              aria-label={c.video.aria}
            />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-grey">
          <div className="wrap split">
            <div className="split-head">
              <h2>{c.faq.title}</h2>
            </div>
            <div className="faq">
              {c.faq.items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="final" id="launch">
          <div className="wrap">
            <h2>{c.final.title}</h2>
            <p>{c.final.text}</p>
            <Book />
            <a className="link final-register" href={REGISTER_URL} target="_blank" rel="noopener">
              {c.final.register}
            </a>
            {BOOK_URL_READY && (
              <small>
                <span className="ph">{c.final.calendarPlaceholder}</span>
              </small>
            )}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="assistant" src="/assistant.png" alt={c.final.assistantAlt} loading="lazy" />
        </section>
      </main>

      <BookDialog c={c.book} />

      <footer className="lp-footer">
        <div className="lp-wrap lp-footer-inner">
          <a href="#top" dir="ltr" className="lp-logo" aria-label="Ansora">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/landing-assets/logo.png" alt="" className="lp-logo-mark" />
            <span>Ansora</span>
          </a>
          <p>{c.footer.tagline}</p>
        </div>
      </footer>
    </div>
  );
}
