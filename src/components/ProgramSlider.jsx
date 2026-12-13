"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Home page slider for the featured programs. Autoplays, pauses on hover/focus,
// supports arrows, dots and swipe, and does not autoplay for people who prefer
// reduced motion. Off-screen slides are inert so keyboard focus stays on the
// visible slide.
const THEMES = [
  "from-coral-dark to-coral",
  "from-leaf to-ink",
];

export default function ProgramSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const touchStartX = useRef(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(id);
  }, [paused, reduceMotion, count]);

  const go = (i) => setIndex((i + count) % count);

  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  }

  return (
    <div
      className="relative overflow-hidden rounded-lg2"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured programs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div
            key={s.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${s.name}`}
            inert={i !== index}
            className={`w-full flex-none bg-gradient-to-br ${THEMES[i % THEMES.length]} px-7 py-10 text-white md:px-14 md:py-14`}
          >
            <div className="mx-auto grid max-w-[1000px] items-center gap-8 md:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[11.5px] font-bold uppercase tracking-wide">
                  {s.eyebrow}
                </span>
                <h2 className="mt-4 font-display text-[28px] font-semibold leading-tight md:text-[40px]">
                  {s.slideTitle}
                </h2>
                <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-white/90">{s.slideBody}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={s.path} className="btn bg-white !text-ink hover:bg-paper">
                    View program details
                  </Link>
                  <Link href="/contact#counselling" className="btn border border-white/60 text-white hover:bg-white/10">
                    Book a counselling call
                  </Link>
                </div>
              </div>
              <ul className="hidden gap-3 rounded-md2 bg-white/10 p-6 text-[14.5px] md:grid">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-marigold">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous program"
            onClick={() => go(index - 1)}
            className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-xl text-white hover:bg-white/35 md:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next program"
            onClick={() => go(index + 1)}
            className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-xl text-white hover:bg-white/35 md:flex"
          >
            ›
          </button>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                aria-label={`Show ${s.name}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
