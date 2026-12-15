"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Home } from "../_content/home";

type Status = "idle" | "sending" | "success" | "error";

/** "קבעו שיחת התאמה" dialog. Any element with data-book opens it (event
    delegation, so the server-rendered buttons and the shared top bar need no
    client wiring). The form posts to /api/book-call, which emails the team. */
export function BookDialog({ c }: { c: Home["book"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest("[data-book]");
      if (!el || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      setStatus((s) => (s === "success" ? "idle" : s));
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialog.current?.close();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <dialog
      ref={dialog}
      className="book-dialog"
      aria-labelledby="book-title"
      onClick={(e) => {
        if (e.target === dialog.current) close(); // click on the backdrop
      }}
    >
      <div className="book-card">
        <button type="button" className="book-x" onClick={close} aria-label={c.close}>
          ×
        </button>

        {status === "success" ? (
          <div className="book-done" role="status">
            <h2 id="book-title">{c.successTitle}</h2>
            <p>{c.successText}</p>
            <button type="button" className="btn btn-main" onClick={close}>
              {c.close}
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 id="book-title">{c.title}</h2>
            <p className="book-sub">{c.sub}</p>

            <label>
              <span>{c.name}</span>
              <input name="name" required maxLength={120} autoComplete="name" />
            </label>
            <label>
              <span>{c.phone}</span>
              <input name="phone" type="tel" required maxLength={40} autoComplete="tel" dir="ltr" />
            </label>
            <label>
              <span>{c.email}</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" />
            </label>
            <label>
              <span>{c.company}</span>
              <input name="company" maxLength={160} autoComplete="organization" />
            </label>
            <label>
              <span>{c.message}</span>
              <textarea name="message" rows={3} maxLength={2000} />
            </label>
            {/* honeypot: hidden from people, bots fill it */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="book-hp" />

            {status === "error" && (
              <p className="book-error" role="alert">
                {c.error}
              </p>
            )}
            <button type="submit" className="btn btn-main" disabled={status === "sending"}>
              {status === "sending" ? c.sending : c.submit}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
