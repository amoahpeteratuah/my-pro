"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "portfolio-intro-seen";
const roles = ["Educator", "AI Enthusiast", "Developer", "Cybersecurity Learner"];

export default function Intro({ onComplete }) {
  const overlay = useRef(null);
  const topBar = useRef(null);
  const bottomBar = useRef(null);
  const line = useRef(null);
  const counter = useRef(null);
  const roleRefs = useRef([]);
  const portraitWrap = useRef(null);
  const portraitMask = useRef(null);
  const portraitRing = useRef(null);
  const portraitGlow = useRef(null);
  const portraitFloat = useRef(null);
  const skipRef = useRef(null);
  const timeline = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const forceReplay = new URLSearchParams(window.location.search).get("intro") === "1";
    if (!forceReplay && sessionStorage.getItem(SESSION_KEY)) {
      queueMicrotask(() => setVisible(false));
      onComplete?.();
      return;
    }

    let ctx;
    let floatTween;
    const skipButton = skipRef.current;

    const release = () => {
      floatTween?.kill();
      document.body.style.overflow = "";
      sessionStorage.setItem(SESSION_KEY, "true");
      setVisible(false);
      onComplete?.();
    };
    const skip = () => {
      timeline.current?.kill();
      floatTween?.kill();
      ctx.to(overlay.current, {
        opacity: 0,
        duration: reducedMotion ? 0.15 : 0.35,
        ease: "power3.out",
        onComplete: release,
      });
    };

    skipButton?.addEventListener("click", skip);
    document.body.style.overflow = "hidden";

    ctx = gsap.context(() => {
      if (reducedMotion) {
        timeline.current = gsap.timeline({ onComplete: release })
          .set(portraitWrap.current, { opacity: 0, scale: 0.9 })
          .to(portraitWrap.current, { opacity: 1, duration: 0.3 })
          .to(portraitWrap.current, { opacity: 0, duration: 0.3 }, 0.45)
          .to(overlay.current, { opacity: 0, duration: 0.15 });
        return;
      }

      const count = { value: 0 };
      timeline.current = gsap.timeline({ onComplete: release });
      timeline.current
        .addLabel("counter", 0)
        .addLabel("portrait", 0.8)
        .addLabel("roles", 1.8)
        .addLabel("exit", 4.2)
        .set([topBar.current, bottomBar.current], { scaleY: 1 })
        .set(roleRefs.current, { opacity: 0, filter: "blur(10px)", y: 8 })
        .set(portraitWrap.current, { opacity: 0, scale: 0.9 })
        .set(portraitMask.current, { clipPath: "circle(0% at 50% 50%)" })
        .set(portraitRing.current, { strokeDashoffset: 867 })
        .set(portraitGlow.current, { opacity: 0, scale: 0.72 })
        .set(skipRef.current, { opacity: 0 })
        .to(skipRef.current, { opacity: 1, duration: 0.3 }, "counter")
        .fromTo(line.current, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power4.inOut" }, "counter")
        .to(count, {
          value: 100,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.value)).padStart(3, "0");
          },
        }, "counter")
        .to(portraitGlow.current, { opacity: 0.38, scale: 1, duration: 1.0, ease: "power3.out" }, "portrait")
        .to(portraitMask.current, { clipPath: "circle(50% at 50% 50%)", duration: 1.0, ease: "power4.out" }, "portrait")
        .to(portraitWrap.current, { opacity: 1, scale: 1, duration: 1.0, ease: "power4.out" }, "portrait")
        .to(portraitRing.current, { strokeDashoffset: 0, duration: 1.0, ease: "power3.out" }, "portrait");

      floatTween = gsap.to(portraitWrap.current, {
        y: -3,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.8,
      });

      roles.forEach((role, index) => {
        const start = 1.8 + index * 0.8;
        timeline.current
          .to(roleRefs.current[index], { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.34, ease: "power3.out" }, start)
          .to(roleRefs.current[index], { opacity: 0, filter: "blur(8px)", y: -8, duration: 0.28, ease: "power3.in" }, start + 0.52);
      });

      timeline.current
        .to(portraitWrap.current, { scale: 0.9, opacity: 0, duration: 0.8, ease: "power4.inOut" }, "exit")
        .call(() => floatTween?.pause(), null, "exit")
        .to([topBar.current, bottomBar.current], { scaleY: 0, duration: 0.8, ease: "power4.inOut", stagger: 0.02 }, "exit")
        .to(overlay.current, { opacity: 0, duration: 0.5, ease: "power3.out" }, 4.5);
    });

    return () => {
      timeline.current?.kill();
      floatTween?.kill();
      skipButton?.removeEventListener("click", skip);
      ctx?.revert();
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div ref={overlay} className="fixed inset-0 z-[2000] overflow-hidden bg-black" aria-label="Introduction">
      <div ref={topBar} className="intro-bar absolute z-10 inset-x-0 top-0 origin-top" />
      <div ref={bottomBar} className="intro-bar absolute z-10 inset-x-0 bottom-0 origin-bottom" />
      <div ref={line} className="absolute z-20 left-0 right-0 top-1/2 h-px origin-center bg-[var(--accent)]" />
      <span ref={counter} className="absolute z-20 left-6 top-1/2 -translate-y-1/2 text-[11px] font-medium tracking-[0.25em] text-[var(--text)]" aria-live="polite">
        000
      </span>
      <div ref={portraitWrap} className="portrait-wrap absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div ref={portraitGlow} className="portrait-glow" />
        <div ref={portraitMask} className="portrait-mask">
          <Image
            src="/image/amoah-cartoon.png"
            alt="Illustrated portrait of Amoah Peter Atuah"
            width={560}
            height={560}
            priority
            className="h-full w-full object-cover"
          />
        </div>
        <svg className="portrait-ring" viewBox="0 0 280 280" aria-hidden="true">
          <circle
            ref={portraitRing}
            cx="140"
            cy="140"
            r="138"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeDasharray="867"
            strokeDashoffset="867"
          />
        </svg>
      </div>
      <div className="absolute z-20 inset-0 flex items-center justify-center">
        {roles.map((role, index) => (
          <span
            key={role}
            ref={(node) => { roleRefs.current[index] = node; }}
            className="absolute text-xs uppercase tracking-[0.32em] text-[var(--text)]"
            style={{ left: "50%", top: "calc(50% + 180px)", transform: "translateX(-50%)" }}
          >
            {role}
          </span>
        ))}
      </div>
      <button
        ref={skipRef}
        type="button"
        className="absolute z-40 right-6 top-6 rounded-full border border-[var(--line)] px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[var(--text)] transition-colors hover:border-[var(--accent)]"
      >
        Skip
      </button>
      <style jsx>{`
        .intro-bar {
          height: max(0px, calc((100vh - (100vw / 2.35)) / 2));
          background: #000;
        }
        .portrait-wrap {
          width: 280px;
          height: 280px;
          z-index: 30;
        }
        .portrait-mask,
        .portrait-ring,
        .portrait-glow {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }
        .portrait-mask {
          overflow: hidden;
          background: var(--surface);
          clip-path: circle(0% at 50% 50%);
        }
        .portrait-ring {
          overflow: visible;
        }
        .portrait-glow {
          inset: 8%;
          width: 84%;
          height: 84%;
          background: var(--accent);
          filter: blur(28px);
          opacity: 0;
        }
        @media (max-width: 768px) {
          .portrait-wrap {
            width: 200px;
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
}
