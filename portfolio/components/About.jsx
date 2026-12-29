"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function About() {
  const section = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tween = gsap.fromTo(section.current.querySelectorAll("[data-about-reveal]"), {
      y: reduced ? 0 : 24,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: reduced ? 0.01 : 0.8,
      stagger: 0.1,
      ease: "power4.out",
      scrollTrigger: { trigger: section.current, start: "top 72%" },
    });
    return () => tween.scrollTrigger?.kill();
  }, []);

  return (
    <section ref={section} id="about" aria-label="About" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-6">
        <div data-about-reveal className="col-span-12 md:col-span-5">
          <div className="relative aspect-square max-w-md overflow-hidden rounded-full border border-[var(--accent)]/60 shadow-[0_0_40px_rgba(59,130,246,0.18)]">
            <Image src="/image/amoah-cartoon.png" alt="Cartoon portrait of Amoah Peter Atuah" width={640} height={640} sizes="(max-width: 768px) 100vw, 40vw" className="h-full w-full object-cover" priority={false} />
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <p data-about-reveal className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">About</p>
          <h2 data-about-reveal className="max-w-2xl text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
            Building at the meeting point of <span className="font-[var(--font-display)] italic font-normal">learning</span> and technology.
          </h2>
          <div data-about-reveal className="mt-8 grid gap-5 text-sm leading-7 text-[var(--muted)] md:grid-cols-2">
            <p>I am Amoah Peter Atuah, an educator, an AI enthusiast, software engineer and cybersecurity learner based in Kumasi, Ghana.</p>
            <p>Studying ICT Education and Software Engineering at UEW, I bring 5+ years of experience in education and building practical software while expanding into security.</p>
          </div>
          <div data-about-reveal className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {["5+ years in education", "4 core disciplines", "UEW student"].map((stat) => (
              <div key={stat} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-4 text-xs text-[var(--text)]">{stat}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
