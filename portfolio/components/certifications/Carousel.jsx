"use client";

import Image from "next/image";
import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef } from "react";
import certificates from "../../data/certificates";
import CertificateLightbox from "./CertificateLightbox";

export default function Carousel({ index, setIndex, lightbox, setLightbox, activeImageRef, lightboxImageRef }) {
  const stage = useRef(null);
  const slides = useRef([]);
  const touchStart = useRef(null);
  const total = certificates.length;
  const visible = [-1, 0, 1].map((offset) => ({
    offset,
    index: (index + offset + total) % total,
    certificate: certificates[(index + offset + total) % total],
  }));
  const active = certificates[index];
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    slides.current.forEach((element, slot) => {
      if (!element) return;
      const offset = slot - 1;
      gsap.set(element, {
        x: offset * window.innerWidth * (window.innerWidth <= 768 ? 0.84 : 0.74),
        scale: offset === 0 ? 1 : 0.78,
        rotationY: reduced ? 0 : offset * -12,
        opacity: offset === 0 ? 1 : 0.38,
      });
    });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const currentSlides = [...slides.current];
    currentSlides.forEach((element, slot) => {
      if (!element) return;
      const offset = slot - 1;
      const position = offset * window.innerWidth * (window.innerWidth <= 768 ? 0.84 : 0.74);
      if (reduced) {
        gsap.set(element, { x: position, scale: offset === 0 ? 1 : 0.78, rotationY: 0, zIndex: offset === 0 ? 2 : 1 });
        gsap.to(element, { opacity: offset === 0 ? 1 : 0.38, duration: 0.18, ease: "power1.out" });
      } else {
        gsap.to(element, {
          x: position,
          scale: offset === 0 ? 1 : 0.78,
          rotationY: offset * -12,
          opacity: offset === 0 ? 1 : 0.38,
          zIndex: offset === 0 ? 2 : 1,
          duration: 0.7,
          ease: "power3.out",
        });
      }
    });
    return () => currentSlides.forEach((element) => element && gsap.killTweensOf(element));
  }, [index]);

  const move = (direction) => setIndex((current) => (current + direction + total) % total);
  const parallax = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !stage.current) return;
    const bounds = stage.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(stage.current, { x: x * 8, y: y * 5, duration: 0.7, ease: "power3.out" });
  };
  const resetParallax = () => gsap.to(stage.current, { x: 0, y: 0, duration: 0.7, ease: "power3.out" });
  const endSwipe = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    touchStart.current = null;
  };
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={stage}
        className="relative min-h-[250px] flex-1 touch-pan-y overflow-hidden"
        style={{ perspective: "1200px" }}
        onPointerMove={parallax}
        onPointerLeave={resetParallax}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={endSwipe}
      >
        {visible.map(({ offset, index: slideIndex, certificate }, slot) => (
          <div
            key={certificate.id}
            ref={(element) => { slides.current[slot] = element; }}
            className="absolute left-1/2 top-1/2 h-[min(53vh,32rem)] w-[min(82vw,52rem)] -translate-x-1/2 -translate-y-1/2"
            style={{ backfaceVisibility: "hidden" }}
          >
            <button
              ref={offset === 0 ? activeImageRef : undefined}
              type="button"
              aria-label={offset === 0 ? `Open ${certificate.title} full size` : `Show ${certificate.title}`}
              onClick={() => (offset === 0 ? setLightbox(true) : setIndex(slideIndex))}
              className="certificate-focusable relative h-full w-full overflow-hidden rounded-xl border border-[var(--accent)]/50 bg-[var(--surface)] shadow-[0_0_42px_rgba(59,130,246,0.18)] focus-visible:outline"
            >
              <Image
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                fill
                sizes="(max-width: 768px) 82vw, 52rem"
                quality={80}
                loading={offset === 0 ? "eager" : "lazy"}
                className="object-contain"
              />
            </button>
          </div>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 px-1 pt-4">
        <button type="button" onClick={() => move(-1)} aria-label="Previous certification" className="certificate-focusable grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl text-[var(--text)] hover:border-[var(--accent)]">
          ‹
        </button>
        <div className="min-w-0 flex-1 text-center">
          <h3 className="text-base font-medium text-[var(--text)] md:text-lg">{active.title}</h3>
          {(active.issuer || active.year) && (
            <p className="mt-1 text-xs text-[var(--muted)]">
              {[active.issuer, active.year].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next certification" className="certificate-focusable grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--line)] text-xl text-[var(--text)] hover:border-[var(--accent)]">
          ›
        </button>
      </div>

      <div className="flex justify-center gap-2 pt-4">
        {certificates.map((certificate, dotIndex) => (
          <button
            key={certificate.id}
            type="button"
            onClick={() => setIndex(dotIndex)}
            aria-label={`Show certification ${dotIndex + 1}: ${certificate.title}`}
            aria-current={index === dotIndex ? "true" : undefined}
            className={`certificate-focusable h-2 rounded-full transition-all ${index === dotIndex ? "w-7 bg-[var(--accent)]" : "w-2 bg-[var(--muted)]/50 hover:bg-[var(--accent)]"}`}
          />
        ))}
      </div>

      {lightbox && <CertificateLightbox certificate={active} setLightbox={setLightbox} imageRef={lightboxImageRef} />}
    </div>
  );
}
