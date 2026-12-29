"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const workLines = ["education", "instructional design", "software engineering", "applied AI", "cybersecurity foundations"];

export default function Hero({ introComplete }) {
  const section = useRef(null);
  const [lineIndex, setLineIndex] = useState(0);
  const line = useRef(null);

  useEffect(() => {
    if (!introComplete) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = section.current.querySelectorAll("[data-reveal]");
    gsap.fromTo(elements, { y: reduced ? 0 : 28, opacity: 0, filter: reduced ? "none" : "blur(8px)" }, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: reduced ? 0.3 : 0.9,
      stagger: reduced ? 0 : 0.12,
      ease: "power4.out",
    });
  }, [introComplete]);

  useEffect(() => {
    if (!introComplete) return undefined;
    const timer = window.setInterval(() => {
      gsap.to(line.current, {
        y: -8,
        opacity: 0,
        filter: "blur(5px)",
        duration: 0.28,
        onComplete: () => {
          setLineIndex((value) => (value + 1) % workLines.length);
          gsap.fromTo(line.current, { y: 8, opacity: 0, filter: "blur(5px)" }, {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.42,
            ease: "power3.out",
          });
        },
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [introComplete]);

  return (
    <section ref={section} id="home" aria-label="Hero" className="flex min-h-screen items-end px-6 pb-16 pt-32 md:px-10 md:pb-20">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-9">
          <p data-reveal className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
            Educator / AI Enthusiast / Software Engineer / Cybersecurity Learner
          </p>
          <h1 data-reveal className="max-w-5xl text-[clamp(3.25rem,9vw,8.5rem)] font-bold leading-[0.82] tracking-[-0.075em]">
            Amoah Peter
            <span className="mt-2 block font-[var(--font-display)] italic font-normal tracking-normal text-[var(--text)]" style={{ WebkitTextStroke: "1px var(--text)", WebkitTextFillColor: "transparent" }}>
              Atuah
            </span>
          </h1>
          <div data-reveal className="mt-8 flex min-h-8 items-baseline gap-3 text-lg md:text-xl">
            <span className="text-[var(--muted)]">My work spans</span>
            <span ref={line} className="font-medium text-[var(--accent)]">{workLines[lineIndex]}</span>
          </div>
          <p data-reveal className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base">
            I bridge education and software engineering, building practical management systems and exploring applied AI with a growing focus on cybersecurity.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--text)]">View my projects</a>
            <a href="#contact" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm text-[var(--text)] transition-colors hover:border-[var(--accent)]">Contact me</a>
          </div>
        </div>
        <div data-reveal className="col-span-12 mt-10 text-[10px] uppercase tracking-[0.28em] text-[var(--muted)] md:col-span-3 md:mt-auto md:self-end md:text-right">
          Scroll <span className="ml-2 inline-block h-px w-10 align-middle bg-[var(--accent)]" />
        </div>
      </div>
    </section>
  );
}
