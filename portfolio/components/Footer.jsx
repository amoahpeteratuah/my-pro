"use client";

import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState("2026");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    queueMicrotask(() => setYear(String(new Date().getFullYear())));
    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? window.scrollY / distance : 0;
      setProgress(Math.min(1, Math.max(0, progress)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const backToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--line)] px-6 py-8 md:px-10">
      <div className="fixed left-0 top-0 z-[500] h-px origin-left bg-[var(--accent)]" style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>&copy; {year || "2026"} Amoah Peter Atuah</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <a href="#about" className="hover:text-[var(--text)]">About</a>
          <a href="#skills" className="hover:text-[var(--text)]">Skills</a>
          <a href="#projects" className="hover:text-[var(--text)]">Projects</a>
          <a href="#journey" className="hover:text-[var(--text)]">Journey</a>
          <a href="#contact" className="hover:text-[var(--text)]">Contact</a>
        </nav>
        <button type="button" onClick={backToTop} className="w-fit text-[var(--text)]">Back to top <span className="ml-2 text-[var(--accent)]">↑</span></button>
      </div>
    </footer>
  );
}
