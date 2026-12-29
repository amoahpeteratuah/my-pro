"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const steps = [
  ["Learning C++, Java, JavaScript, HTML and CSS", "The very day I was introduced to programming and the web. I first programmed in C++ and Java, then explored web development with HTML, CSS and JavaScript."],
  ["Exploring React and JavaScript", "Building confidence with client-side programming and the React framework, I built small projects and explored the JavaScript ecosystem."],
  ["Building a full portfolio website", "With my spirit of never giving up, I brought learning, design and software together"],
  ["Studying ICT Education and Software Engineering at UEW", "I am currently studying ICT Education and Software Engineering at the University of Education, Winneba, Ghana. Thanks to all my lecturers and mentors for the guidance and support."],
  ["Exploring applied AI and cybersecurity", "I am also currently exploring applied AI and cybersecurity, building practical software and learning to secure it. After taking inspiration from my Ethics and security lectures"],
];

export default function Journey() {
  const section = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = section.current.querySelectorAll("[data-timeline-item]");

    gsap.fromTo(line.current, { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      transformOrigin: "top",
      scrollTrigger: { trigger: section.current, start: "top 55%", end: "bottom 65%", scrub: true },
    });
    gsap.fromTo(items, { y: reduced ? 0 : 24, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: reduced ? 0.01 : 0.7,
      stagger: 0.18,
      ease: "power4.out",
      scrollTrigger: { trigger: section.current, start: "top 65%" },
    });
  }, []);

  return (
    <section ref={section} id="journey" aria-label="Journey" className="px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1440px]">
        <p className="mb-5 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">Journey</p>
        <h2 className="mb-16 text-4xl font-bold tracking-[-0.04em] md:text-6xl">How the path unfolded</h2>
        <div className="relative ml-3 border-l border-[var(--line)] md:ml-[20%]">
          <div ref={line} className="absolute inset-y-0 left-[-1px] w-px origin-top bg-[var(--accent)]" />
          {steps.map(([title, detail], index) => (
            <article key={title} data-timeline-item className="relative pb-16 pl-8 md:pl-12">
              <span className="absolute left-[-5px] top-2 h-[9px] w-[9px] rounded-full border border-[var(--accent)] bg-[var(--bg)]" />
              <span className="text-xs tracking-[0.2em] text-[var(--muted)]">0{index + 1}</span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">{detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 border-t border-[var(--line)] pt-8 text-lg text-[var(--muted)] md:ml-[20%]">
          Thanks to <span className="text-[var(--text)]">GDGoC UEW</span> for the opportunity to learn and grow. Always believe in <span className="text-[var(--text)]"> yourself</span> ,you can do it
        </p>
        
      </div>
    </section>
  );
}
