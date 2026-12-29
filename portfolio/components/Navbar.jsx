"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import Certifications from "./Certifications";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

export default function Navbar({ introComplete }) {
  const nav = useRef(null);
  const menu = useRef(null);
  const certificationTrigger = useRef(null);
  const overlayLock = useRef(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [certificationsOpen, setCertificationsOpen] = useState(false);

  useEffect(() => {
    if (!introComplete) return;
    gsap.fromTo(nav.current, { y: -24, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power4.out",
    });
  }, [introComplete]);

  useEffect(() => {
    if (!menu.current) return;
    gsap.to(menu.current, {
      clipPath: open ? "circle(150% at 88% 8%)" : "circle(0% at 88% 8%)",
      duration: open ? 0.65 : 0.45,
      ease: "power4.inOut",
      pointerEvents: open ? "auto" : "none",
    });
  }, [open]);

  useEffect(() => {
    if (open || certificationsOpen) {
      document.body.style.overflow = "hidden";
      overlayLock.current = true;
    } else if (overlayLock.current) {
      document.body.style.overflow = "";
      overlayLock.current = false;
    }
  }, [open, certificationsOpen]);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 80);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  const showCertifications = (event) => {
    certificationTrigger.current = event.currentTarget;
    setCertificationsOpen(true);
  };
  const closeCertifications = useCallback(() => setCertificationsOpen(false), []);

  return (
    <>
      <header ref={nav} className={`fixed inset-x-0 top-0 z-50 border-b px-6 py-5 transition-colors duration-300 md:px-10 ${scrolled ? "border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between" aria-label="Main navigation">
          <a href="#home" className="text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
            Amoah<span className="text-[var(--accent)]">.</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-xs uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--text)]">
                {label}
              </a>
            ))}
          </div>
          <a href="/RS-BrightQuest/index.html" className="hidden rounded-full border border-[var(--line)] px-4 py-2 text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)] md:inline-flex">
            RS-BrightQuest
          </a>
          <button type="button" onClick={showCertifications} aria-haspopup="dialog" aria-controls="certifications-dialog" className="hidden rounded-full border border-[var(--accent)] px-4 py-2 text-xs text-[var(--text)] transition-colors hover:bg-[var(--accent)]/10 md:inline-flex">
            Certifications
          </button>
          <button type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] md:hidden">
            <span className="text-xs">{open ? "Close" : "Menu"}</span>
          </button>
        </nav>
      </header>
      <div ref={menu} className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-[var(--bg)] md:hidden" style={{ clipPath: "circle(0% at 88% 8%)", pointerEvents: "none" }}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)} className="text-3xl font-semibold tracking-tight">
            {label}
          </a>
        ))}
        <a href="/RS-BrightQuest/index.html" className="mt-4 rounded-full border border-[var(--accent)] px-5 py-3 text-sm">
          RS-BrightQuest
        </a>
        <button type="button" onClick={showCertifications} aria-haspopup="dialog" aria-controls="certifications-dialog" className="rounded-full border border-[var(--accent)] px-5 py-3 text-sm text-[var(--text)]">
          Certifications
        </button>
      </div>
      <Certifications
        open={certificationsOpen}
        onClose={closeCertifications}
        triggerRef={certificationTrigger}
      />
    </>
  );
}
