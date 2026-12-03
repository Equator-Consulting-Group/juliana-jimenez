import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { HalftoneCanvas } from "./HalftoneCanvas";
import { UI_COPY, type Locale } from "../data/portfolio";

interface HeroProps {
  locale: Locale;
  onQuickJumpProject: (projectId: string) => void;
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
      "font-calligraphy font-normal text-[1.46em] -mx-[0.07em] translate-y-[0.1em]",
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

const HERO_PREVIEW_CARDS = [
  {
    projectId: "project-1",
    src: "/images/p1-abre-aguas-1.webp",
    width: 726,
    height: 909,
    tag: "01 · Abre Aguas",
    alt: "Olbia Abre Aguas 2026 campaign preview",
    baseRotate: -8,
  },
  {
    projectId: "project-2",
    src: "/images/p2-sigma-2.webp",
    width: 848,
    height: 714,
    tag: "02 · Sigma Wealth",
    alt: "Sigma Wealth Advisors iceberg campaign preview",
    baseRotate: 1,
  },
  {
    projectId: "project-7",
    src: "/images/p7-jotajay-cdmx.webp",
    width: 352,
    height: 474,
    tag: "07 · Guia Jota Jay",
    alt: "Guia Jota Jay CDMX guide 264.6K views preview",
    baseRotate: 9,
  },
];

export function Hero({ locale, onQuickJumpProject }: HeroProps) {
  const [dotsPaused, setDotsPaused] = useState(false);
  const copy = UI_COPY[locale].hero;

  return (
    <section
      id="top"
      className="surface-crimson relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#AA1313] text-white"
    >
      {/* Living halftone print canvas */}
      <div className="absolute inset-0 z-0">
        <HalftoneCanvas
          paused={dotsPaused}
          density={28}
          baseColor="#AA1313"
          dotColor="#8D0B0B"
        />
        {/* Subtle radial depth vignette for razor-sharp white legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_12%,rgba(110,6,6,0.42)_100%)]"
        />
      </div>

      {/* Top spacer for floating navbar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4 text-xs font-medium tracking-[0.2em] text-white/85 uppercase"
        >
          <span>{copy.eyebrow}</span>
          <span className="hidden sm:inline">{copy.edition}</span>
        </motion.div>
      </div>

      {/* Centerpiece: Exact mixed-type editorial masthead */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="relative flex flex-col items-center">
          {/* Floating calligraphic "creative" */}
          <motion.span
            initial={{ opacity: 0, y: 16, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            aria-hidden="true"
            className="font-calligraphy pointer-events-none -mb-3 -translate-x-10 text-[clamp(2.4rem,6vw,4.6rem)] leading-none text-white/95 drop-shadow-[0_6px_18px_rgba(79,6,6,0.35)] select-none sm:-mb-6 sm:-translate-x-16"
          >
            creative
          </motion.span>

          {/* Main H1 with screen-reader accessible phrase + interactive glyphs */}
          <h1
            aria-label="Creative Portfolio by Juliana Jimenez 2026"
            className="relative flex items-baseline justify-center text-[clamp(4.1rem,15vw,11.6rem)] leading-[0.86] text-white drop-shadow-[0_14px_34px_rgba(75,5,5,0.34)] select-none"
          >
            {WORDMARK_GLYPHS.map((g, idx) => (
              <motion.span
                key={`${g.char}-${idx}`}
                initial={{ opacity: 0, y: 36, rotate: g.rotate * 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{
                  y: -10,
                  rotate: g.rotate * 2.2,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 420, damping: 16 },
                }}
                transition={{
                  duration: 0.65,
                  delay: g.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block cursor-default will-change-transform ${g.className}`}
              >
                {g.char}
              </motion.span>
            ))}
          </h1>

          {/* Signature bottom row echoing Page 1: "by Juliana Jimenez" + "2026" */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-3 flex w-full items-baseline justify-between gap-6 px-1 sm:mt-4"
          >
            <span className="font-editorial italic text-[clamp(1.15rem,2.6vw,2rem)] tracking-tight text-white/95">
              {copy.byline}
            </span>
            <span className="font-sans-ui text-[clamp(1.2rem,2.7vw,2.1rem)] font-extrabold tracking-tight text-white">
              {copy.year}
            </span>
          </motion.div>
        </div>

        {/* Subcopy + CTAs + Interactive floating preview fan */}
        <div className="mt-10 grid w-full max-w-5xl items-center gap-10 lg:mt-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <p className="font-editorial mx-auto max-w-xl text-lg leading-relaxed text-white/92 sm:text-xl lg:mx-0">
              {copy.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold tracking-wide text-[#8F0B0B] shadow-[0_14px_30px_-10px_rgba(45,4,4,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FAF8F5]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
              >
                <span>{copy.ctaSecondary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Interactive tactile 3-card fan preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65 }}
            className="hidden items-center justify-center lg:col-span-5 lg:flex"
          >
            <div className="relative flex h-44 w-full max-w-[360px] items-center justify-center">
              {HERO_PREVIEW_CARDS.map((card, i) => {
                const offsetX = (i - 1) * 96;
                return (
                  <motion.button
                    key={card.projectId}
                    type="button"
                    onClick={() => onQuickJumpProject(card.projectId)}
                    initial={{ rotate: card.baseRotate, x: offsetX }}
                    whileHover={{
                      y: -18,
                      scale: 1.12,
                      rotate: 0,
                      zIndex: 30,
                      transition: { type: "spring", stiffness: 360, damping: 22 },
                    }}
                    className="group absolute w-28 cursor-pointer overflow-hidden rounded-2xl border-2 border-white/85 bg-[#FAF8F5] shadow-[0_22px_40px_-14px_rgba(45,4,4,0.65)]"
                    style={{ zIndex: i === 1 ? 20 : 10 }}
                    aria-label={`Jump to ${card.tag}`}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={card.src}
                        width={card.width}
                        height={card.height}
                        alt={card.alt}
                        fetchPriority="high"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="block truncate bg-white px-2 py-1 text-center text-[10px] font-bold tracking-tight text-[#8F0B0B]">
                      {card.tag}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip: Motion control (WCAG 2.2.2) + Scroll cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pb-6 sm:px-6 sm:pb-8">
        <button
          type="button"
          onClick={() => setDotsPaused((p) => !p)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-[#7A0909]/65 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-sm transition-colors hover:border-white hover:bg-[#7A0909]"
        >
          {dotsPaused ? (
            <>
              <Play className="h-3 w-3" />
              <span>{copy.playMotion}</span>
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" />
              <span>{copy.pauseMotion}</span>
            </>
          )}
        </button>

        <a
          href="#about"
          className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/85 uppercase transition-colors hover:text-white"
        >
          <span>{copy.scrollCue}</span>
          <span
            aria-hidden="true"
            className="inline-block h-5 w-[1px] bg-white/60 transition-transform duration-300 group-hover:scale-y-125"
          />
        </a>
      </div>
    </section>
  );
}
