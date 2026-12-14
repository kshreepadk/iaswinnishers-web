"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Full-width home page slider for the featured programs, in soft tones.
// Autoplays, pauses on hover/focus, supports arrows, dots and swipe, and does
// not autoplay for people who prefer reduced motion. Off-screen slides are
// inert so keyboard focus stays on the visible slide.
const THEMES = [
  // soft peach
  { bg: "from-[#FFF3EA] to-[#FDDFCF]", tag: "bg-[#FF5A36]/15 text-[#B93A1C]", tick: "text-coral-dark" },
  // soft sage
  { bg: "from-[#F0F8F2] to-[#D6EBDD]", tag: "bg-leaf/15 text-leaf", tick: "text-leaf" },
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
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 8000);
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
      className="relative w-full overflow-hidden"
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
        {slides.map((s, i) => {
          const t = THEMES[i % THEMES.length];
          return (
            <div
              key={s.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${s.name}`}
              inert={i !== index}
              className={`w-full flex-none bg-gradient-to-br ${t.bg} px-6 pb-16 pt-10 text-ink md:min-h-[520px] md:px-16 md:pb-20 md:pt-14`}
            >
              <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
                <div>
                  <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold ${t.tag}`}>
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
                    {s.openTag}
                  </span>
                  <h2 className="mt-5 font-display text-[32px] font-semibold leading-[1.1] md:text-[50px]">
                    {s.slideTitle}
                  </h2>
                  <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-2 md:text-[17px]">
                    {s.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={s.path} className="btn btn-primary">
                      View program details
                    </Link>
                    <Link href="/contact#counselling" className="btn border border-ink/20 bg-white/60 text-ink hover:bg-white">
                      Book a counselling call
                    </Link>
                  </div>
                </div>

                <div className="rounded-lg2 bg-white/80 p-7 shadow-soft md:p-8">
                  <h3 className="font-display text-lg font-semibold">What you get</h3>
                  <ul className="mt-4 grid gap-3 text-[15px] text-ink-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span aria-hidden="true" className={`mt-0.5 font-bold ${t.tick}`}>✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-4 text-[14px] text-ink-2">
                    <strong className="text-ink">{s.facts[0].label}: </strong>
                    {s.facts[0].body}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous program"
            onClick={() => go(index - 1)}
            className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-2xl text-ink shadow-tight hover:bg-white md:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next program"
            onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-2xl text-ink shadow-tight hover:bg-white md:flex"
          >
            ›
          </button>
          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                aria-label={`Show ${s.name}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-ink/70" : "w-2.5 bg-ink/25"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
