"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { faqs, BUSINESS, type Faq } from "@/data/faqs";

type Message = { id: number; from: "bot" | "user"; text: string; cta?: Faq["cta"] };

const WELCOME: Message = {
  id: 0,
  from: "bot",
  text: "Hi! 👋 I'm the ShineX assistant. Pick a question below or contact us directly.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // auto-scroll to latest message
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  // close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const ask = (faq: Faq) => {
    if (typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: faq.question }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: nextId.current++, from: "bot", text: faq.answer, cta: faq.cta },
      ]);
      setTyping(false);
    }, 600);
  };

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setTyping(false);
    setMessages([WELCOME]);
  };

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="ShineX FAQ assistant">
          <header className="chat-header">
            <div className="chat-header-info">
              <span className="chat-avatar" aria-hidden="true">✦</span>
              <div>
                <strong>ShineX Assistant</strong>
                <small>Typically replies instantly</small>
              </div>
            </div>
            <div className="chat-header-actions">
              <button type="button" onClick={reset} aria-label="Restart chat" title="Restart">↺</button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
            </div>
          </header>

          <div className="chat-body" ref={bodyRef} aria-live="polite">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg chat-msg--${msg.from}`}>
                <p>{msg.text}</p>
                {msg.cta && (
                  <Link href={msg.cta.href} className="chat-cta">
                    {msg.cta.label} →
                  </Link>
                )}
              </div>
            ))}
            {typing && (
              <div className="chat-msg chat-msg--bot chat-typing" aria-label="Typing">
                <i /><i /><i />
              </div>
            )}
          </div>

          <div className="chat-faqs">
            <p className="chat-faqs-label">Frequently asked questions</p>
            <div className="chat-chips">
              {faqs.map((f) => (
                <button key={f.id} type="button" className="chat-chip" onClick={() => ask(f)} disabled={typing}>
                  {f.question}
                </button>
              ))}
            </div>
          </div>

          <footer className="chat-footer">
            <a href={BUSINESS.phoneHref} className="chat-footer-btn">📞 Call {BUSINESS.phone}</a>
            <Link href="/contact" className="chat-footer-btn chat-footer-btn--primary">Free Quote</Link>
          </footer>
        </section>
      )}

            <button
        type="button"
        className={`chat-toggle${open ? " chat-toggle--open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Chat with AI assistant"}
      >
        <span className="chat-bot" aria-hidden="true">
          <svg viewBox="0 0 32 32">
            <line className="bot-antenna-line" x1="16" y1="5" x2="16" y2="8" />
            <circle className="bot-antenna" cx="16" cy="4" r="2" />
            <rect className="bot-ear" x="2" y="14" width="3" height="7" rx="1.5" />
            <rect className="bot-ear" x="27" y="14" width="3" height="7" rx="1.5" />
            <rect className="bot-head" x="5" y="8" width="22" height="18" rx="7" />
            <circle className="bot-eye" cx="12" cy="16" r="2.2" />
            <circle className="bot-eye" cx="20" cy="16" r="2.2" />
            <path className="bot-mouth" d="M12.5 21c2 2 5 2 7 0" />
          </svg>
        </span>
        <span className="chat-toggle-label">{open ? "Close chat" : "Chat with AI assistant"}</span>
        {!open && <span className="chat-online" aria-hidden="true" />}
      </button>
    </div>
  );
}