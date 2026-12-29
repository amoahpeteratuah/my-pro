"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import certificates from "../data/certificates";
import Carousel from "./certifications/Carousel";

export default function Certifications({ open, onClose, triggerRef }) {
  const dialog = useRef(null);
  const panel = useRef(null);
  const closeButton = useRef(null);
  const activeImage = useRef(null);
  const lightboxImage = useRef(null);
  const wasLightbox = useRef(false);
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const count = certificates.length;
  const closeViewer = useCallback(() => {
    setLightbox(false);
    wasLightbox.current = false;
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    lenis?.stop();
    return () => lenis?.start();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const trigger = triggerRef.current;
    return () => trigger?.focus();
  }, [open, triggerRef]);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dialogElement = dialog.current;
    const panelElement = panel.current;
    gsap.fromTo(dialogElement, { opacity: 0 }, { opacity: 1, duration: reduced ? 0.18 : 0.35, ease: "power3.out" });
    gsap.fromTo(panelElement, { scale: reduced ? 1 : 0.96, opacity: 0 }, {
      scale: 1,
      opacity: 1,
      duration: reduced ? 0.18 : 0.45,
      ease: "power3.out",
    });
    return () => gsap.killTweensOf([dialogElement, panelElement]);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (lightbox) lightboxImage.current?.focus();
    else if (wasLightbox.current) activeImage.current?.focus();
    wasLightbox.current = lightbox;
  }, [lightbox, open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (lightbox) setLightbox(false);
        else closeViewer();
      } else if (!lightbox && event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) => (current - 1 + count) % count);
      } else if (!lightbox && event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((current) => (current + 1) % count);
      } else if (event.key === "Tab") {
        const selector = lightbox ? ".cert-lightbox .certificate-focusable" : ".certificate-focusable";
        const items = [...(dialog.current?.querySelectorAll(selector) || [])];
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeViewer, count, lightbox, open]);

  if (!open) return null;

  return (
    <div
      ref={dialog}
      id="certifications-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certifications-heading"
      onClick={(event) => { if (event.target === dialog.current) closeViewer(); }}
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-[var(--bg)]/80 p-3 backdrop-blur-xl md:p-8"
    >
      <section ref={panel} className="relative flex h-full max-h-[900px] w-full max-w-6xl flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)]/90 p-4 shadow-[0_0_60px_rgba(59,130,246,0.12)] md:p-8">
        <header className="mb-3 flex shrink-0 items-center justify-between gap-4">
          <div>
            <h2 id="certifications-heading" className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Self-learned certifications
            </h2>
            <p aria-live="polite" className="mt-2 text-xs text-[var(--muted)]">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
          </div>
          <button ref={closeButton} type="button" onClick={closeViewer} aria-label="Close certifications" className="certificate-focusable grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl text-[var(--text)] hover:border-[var(--accent)]">
            ×
          </button>
        </header>
        <Carousel
          index={index}
          setIndex={setIndex}
          lightbox={lightbox}
          setLightbox={setLightbox}
          activeImageRef={(element) => { activeImage.current = element; }}
          lightboxImageRef={(element) => { lightboxImage.current = element; }}
        />
      </section>
    </div>
  );
}
