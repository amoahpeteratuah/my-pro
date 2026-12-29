"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const groups = [
  ["Education","2",["Instructional Design","Curriculum / Lesson Planning"]],
  ["Frontend", "3", ["HTML", "CSS", "React"]],
  ["Backend", "2", ["SQL", "MySQL"]],
  ["Programming", "4", ["JavaScript", "Python", "C++", "Java"]],
  ["Foundations and Security", "3", ["Introduction to Technology leadership", "Introduction to Cybersecurity","Basics in data and communication"]],
];

export default function Skills() {
  const section = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const cards = section.current.querySelectorAll("[data-skill-card]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.fromTo(cards, { y: reduced ? 0 : 28, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: reduced ? 0.01 : 0.75,
      stagger: 0.1,
      ease: "power4.out",
      scrollTrigger: { trigger: section.current, start: "top 72%" },
    });
  }, []);

  const tilt = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(card, { rotationY: x * 7, rotationX: y * -7, duration: 0.35, ease: "power3.out" });
  };

  const resetTilt = (event) => {
    gsap.to(event.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.5, ease: "power3.out" });
  };

  return (
    <section ref={section} id="skills" aria-label="Skills" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1440px]">
        <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">Skills</p>
        <div className="grid gap-4 md:grid-cols-3" style={{ perspective: "1200px" }}>
          {groups.map(([title, count, skills]) => (
            <article
              key={title}
              data-skill-card
              onPointerMove={tilt}
              onPointerLeave={resetTilt}
              className="min-h-64 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 backdrop-blur-md"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex items-start justify-between">
                <h2 className="max-w-[14rem] text-2xl font-semibold tracking-tight">{title}</h2>
                <span className="text-xs tracking-[0.2em] text-[var(--muted)]">{count}</span>
              </div>
              <div className="mt-10 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
