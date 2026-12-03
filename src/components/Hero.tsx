import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { HalftoneCanvas } from "./HalftoneCanvas";
import { UI_COPY, type Locale } from "../data/portfolio";

interface HeroProps {
  locale: Locale;
}

interface GlyphConfig {
  char: string;
  className: string;
  delay: number;
  rotate: number;
}

const WORDMARK_GLYPHS: GlyphConfig[] = [
  {
    char: "P",
    className: "font-editorial font-bold text-[1.12em] tracking-[-0.04em]",
    delay: 0.05,
    rotate: -2,
  },
  {
    char: "o",
    className: "font-sans-ui font-extrabold text-[0.82em] translate-y-[0.06em]",
    delay: 0.1,
    rotate: 2,
  },
  {
    char: "R",
    className: "font-sans-ui font-extrabold text-[1.06em] tracking-[-0.03em]",
    delay: 0.15,
    rotate: -1,
  },
  {
    char: "t",
    className: "font-sans-ui font-bold text-[0.94em] tracking-[-0.04em]",
    delay: 0.2,
    rotate: 1,
  },
  {
    char: "f",
    className:
      "font-calligraphy font-normal text-[1.48em] -mx-[0.07em] translate-y-[0.11em]",
    delay: 0.26,
    rotate: -3,
  },
  {
    char: "o",
    className: "font-sans-ui font-bold text-[0.82em] translate-y-[0.06em]",
    delay: 0.31,
    rotate: 2,
  },
  {
    char: "l",
    className: "font-sans-ui font-bold text-[0.96em] tracking-[-0.03em]",
    delay: 0.35,
    rotate: -1,
  },
  {
    char: "i",
    className: "font-sans-ui font-bold text-[0.96em] tracking-[-0.02em]",
    delay: 0.39,
    rotate: 1,
  },
  {
    char: "o",
    className: "font-editorial italic font-semibold text-[0.94em] translate-y-[0.05em]",
    delay: 0.43,
    rotate: 3,
  },
];

/**
 * Pure full-bleed crimson monograph cover.
 * No rounded pills, no decorative lines, pure typography + interactive halftone ink.
 */
export function Hero({ locale }: HeroProps) {
  const [dotsPaused, setDotsPaused] = useState(false);
  const copy = UI_COPY[locale].hero;

  return (
    <section
      id="top"
      className="surface-crimson relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#AA1313] text-white"
    >
      {/* Interactive silkscreen halftone canvas */}
      <div className="absolute inset-0 z-0">
        <HalftoneCanvas
          paused={dotsPaused}
          density={28}
          baseColor="#AA1313"
          dotColor="#8D0B0B"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_14%,rgba(105,5,5,0.4)_100%)]"
        />
      </div>

      {/* Top breathing room for flat header */}
      <div className="h-20" aria-hidden="true" />

      {/* Centerpiece: Exact mixed-type cover masthead */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-8">
        <div className="relative flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 18, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            aria-hidden="true"
            className="font-calligraphy pointer-events-none -mb-3 -translate-x-10 text-[clamp(2.6rem,6.5vw,5.2rem)] leading-none text-white/95 drop-shadow-[0_8px_20px_rgba(79,6,6,0.3)] select-none sm:-mb-7 sm:-translate-x-20"
          >
            creative
          </motion.span>

          <h1
            aria-label="Creative Portfolio by Juliana Jimenez 2026"
            className="relative flex items-baseline justify-center text-[clamp(4.2rem,16vw,13.4rem)] leading-[0.86] text-white drop-shadow-[0_18px_36px_rgba(75,5,5,0.34)] select-none"
          >
            {WORDMARK_GLYPHS.map((g, idx) => (
              <motion.span
                key={`${g.char}-${idx}`}
                initial={{ opacity: 0, y: 38, rotate: g.rotate * 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{
                  y: -12,
                  rotate: g.rotate * 2.2,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 420, damping: 16 },
                }}
                transition={{
                  duration: 0.7,
                  delay: g.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block cursor-default will-change-transform ${g.className}`}
              >
                {g.char}
              </motion.span>
            ))}
          </h1>

          {/* Signature bottom pair: "by Juliana Jimenez" + "2026" */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-4 flex w-full items-baseline justify-between gap-6 px-1 sm:mt-5"
          >
            <span className="font-editorial italic text-[clamp(1.2rem,2.7vw,2.15rem)] tracking-tight text-white/95">
              {copy.byline}
            </span>
            <span className="font-sans-ui text-[clamp(1.25rem,2.8vw,2.2rem)] font-extrabold tracking-tight text-white">
              {copy.year}
            </span>
          </motion.div>
        </div>

        {/* Single calm editorial sentence */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          className="font-editorial italic mt-12 text-center text-lg tracking-wide text-white/88 sm:mt-16 sm:text-xl"
        >
          {copy.subtitle}
        </motion.p>
      </div>

      {/* Bottom edge: understated motion toggle + story entry cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pb-7 sm:px-10 lg:px-14">
        <button
          type="button"
          onClick={() => setDotsPaused((p) => !p)}
          className="cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-white/65 uppercase transition-colors hover:text-white"
        >
          {dotsPaused ? copy.playMotion : copy.pauseMotion}
        </button>

        <a
          href="#about"
          className="editorial-link inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/90 uppercase"
        >
          <span>{copy.scrollCue}</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
