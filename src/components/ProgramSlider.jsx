"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Full-width home page slider for the featured programs. Autoplays, pauses on
// hover/focus, supports arrows, dots and swipe, and does not autoplay for people
// who prefer reduced motion. Off-screen slides are inert so keyboard focus stays
// on the visible slide.
const THEMES = ["from-coral-dark to-coral", "from-leaf to-ink"];

export default function ProgramSlider({ slides, coach }) {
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
        {slides.map((s, i) => (
          <div
            key={s.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${s.name}`}
            inert={i !== index}
            className={`w-full flex-none bg-gradient-to-br ${THEMES[i % THEMES.length]} px-6 pb-16 pt-10 text-white md:min-h-[560px] md:px-16 md:pb-20 md:pt-14`}
          >
            <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-14">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[11.5px] font-bold uppercase tracking-wide">
                    {s.eyebrow}
                  </span>
                  <span className="inline-block rounded-full bg-marigold px-3 py-1 text-[11.5px] font-bold uppercase tracking-wide text-ink">
                    {s.status}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-[32px] font-semibold leading-[1.1] md:text-[52px]">
                  {s.slideTitle}
                </h2>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-white/90 md:text-[17px]">
                  {s.description}
                </p>
                <ul className="mt-6 grid gap-2.5 text-[15px] md:text-[15.5px]">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 text-marigold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={s.path} className="btn bg-white !text-ink hover:bg-paper">
                    View program details
                  </Link>
                  <Link href="/contact#counselling" className="btn border border-white/60 text-white hover:bg-white/10">
                    Book a counselling call
                  </Link>
                </div>
              </div>

              {coach && (
                <div className="flex flex-col items-center text-center">
                  <div className="rounded-lg2 bg-white/15 p-2.5">
                    <Image
                      src={coach.photo}
                      alt={`${coach.name}, ${coach.role}`}
                      width={528}
                      height={528}
                      sizes="(min-width: 768px) 360px, 240px"
                      priority={i === 0}
                      className="h-[240px] w-[240px] rounded-[20px] object-cover md:h-[360px] md:w-[360px]"
                    />
                  </div>
                  <div className="mt-4 font-display text-lg font-semibold">{coach.name}</div>
                  <div className="text-sm text-white/80">{coach.role}</div>
                  <div className="mt-3 max-w-[34ch] rounded-md2 bg-white/10 px-4 py-3 text-[13.5px] text-white/90">
                    <strong className="block text-white">{s.facts[0].label}</strong>
                    {s.facts[0].body}
                  </div>
                </div>
              )}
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
            className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-2xl text-white hover:bg-white/35 md:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next program"
            onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-2xl text-white hover:bg-white/35 md:flex"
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
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
