"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const showCursor = finePointer.matches;
    if (showCursor) queueMicrotask(() => setEnabled(true));
    if (!showCursor) return undefined;

    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let frame;
    let moved = false;

    const move = (event) => {
      moved = true;
      x = event.clientX;
      y = event.clientY;
      if (ring.current) ring.current.style.opacity = "1";
      if (dot.current) dot.current.style.opacity = "1";
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const animate = () => {
      if (!moved) {
        ringX = -100;
        ringY = -100;
      } else {
        ringX += (x - ringX) * 0.16;
        ringY += (y - ringY) * 0.16;
      }
      if (ring.current) ring.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    const enter = () => ring.current?.setAttribute("data-active", "true");
    const leave = () => ring.current?.removeAttribute("data-active");

    document.querySelectorAll("a, button").forEach((element) => {
      element.addEventListener("mouseenter", enter);
      element.addEventListener("mouseleave", leave);
    });
    window.addEventListener("pointermove", move, { passive: true });
    animate();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.querySelectorAll("a, button").forEach((element) => {
        element.removeEventListener("mouseenter", enter);
        element.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[3000] pointer-events-none">
      <div ref={dot} className="cursor-dot fixed left-0 top-0" />
      <div ref={ring} className="cursor-ring fixed left-0 top-0" />
      <style jsx>{`
        .cursor-dot {
          width: 5px;
          height: 5px;
          margin: -2.5px 0 0 -2.5px;
          border-radius: 50%;
          background: var(--accent);
          opacity: 0;
        }
        .cursor-ring {
          width: 28px;
          height: 28px;
          margin: -14px 0 0 -14px;
          border: 1px solid var(--line);
          border-radius: 50%;
          opacity: 0;
          transition: width 180ms ease, height 180ms ease, margin 180ms ease, border-color 180ms ease;
        }
        .cursor-ring[data-active="true"] {
          width: 48px;
          height: 48px;
          margin: -24px 0 0 -24px;
          border-color: var(--accent);
        }
      `}</style>
    </div>
  );
}
