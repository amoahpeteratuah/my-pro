"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

const projects = [
  ["Atuah Farm AI", "Agricultural intelligence that helps farmers protect crops and find better markets.", "/image/farm-ai.png"],
  ["Farm AI Mobile Assistant", "Mobile-first farming assistant with conversational crop guidance.", "/image/farm-ai-2.png"],
  ["Pharmacist Hub Inbox", "A pharmacy workflow for reviewing prescriptions and preparing medicine orders.", "/image/inbox.png"],
  ["RS Mini Market", "An online shopping experience for browsing products, prices and availability.", "/image/rs-mini-market.png"],
  ["Pharmacy Manager Stock", "An inventory interface tracking medicine quantities and expiry dates.", "/image/stock.png"],
];

export default function Projects() {
  const section = useRef(null);
  const track = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;

    const tween = gsap.to(track.current, {
      x: () => -(track.current.scrollWidth - window.innerWidth + 40),
      ease: "none",
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: () => `+=${track.current.scrollWidth - window.innerWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    const progressTween = gsap.fromTo(progress.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: "none",
      transformOrigin: "left",
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: () => `+=${track.current.scrollWidth - window.innerWidth}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      progressTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section ref={section} id="projects" aria-label="Projects" className="overflow-hidden pt-32 pb-24 md:flex md:h-screen md:items-center md:pt-40">
      <div className="w-full">
        <div className="px-6 pb-8 md:px-10">
          <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">Projects</p>
          <h2 className="text-4xl font-bold tracking-[-0.04em] md:text-6xl">Selected work</h2>
        </div>
        <div ref={track} className="project-track flex flex-col px-6 md:w-max md:flex-row md:flex-nowrap md:px-10">
          {projects.map(([title, description, src], index) => (
            <article key={title} className="project-card group shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={src} alt={`${title} project interface`} fill sizes="(max-width: 768px) 280px, 520px" className="project-image object-cover object-top" />
              </div>
              <div className="p-5">
                <span className="text-xs tracking-[0.2em] text-[var(--muted)]">0{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>
              </div>
            </article>
          ))}
          <article className="project-card shrink-0 overflow-hidden rounded-2xl border border-[var(--accent)] bg-[var(--surface)]">
            <div className="grid min-h-[20rem] place-items-center px-6 text-center">
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent-warm)]">Featured</p>
                <h3 className="text-3xl font-bold tracking-tight">RS-BrightQuest</h3>
                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[var(--muted)]">A learning-focused game built to make knowledge exploration engaging and memorable.</p>
                <a href="/RS-BrightQuest/index.html" className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-medium">Play the game</a>
              </div>
              <div className="mx-6 mt-8 h-px overflow-hidden bg-[var(--line)] md:mx-10" aria-hidden="true">
                <div ref={progress} className="h-full origin-left bg-[var(--accent)]" style={{ transform: "scaleX(0)" }} />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
