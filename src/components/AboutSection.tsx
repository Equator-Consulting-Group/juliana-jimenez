import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "motion/react";
import {
  ABOUT_PILLARS,
  IMPACT_STATS,
  UI_COPY,
  type ImpactStat,
  type Locale,
} from "../data/portfolio";

interface AboutSectionProps {
  locale: Locale;
}

function AnimatedStat({ stat, locale }: { stat: ImpactStat; locale: Locale }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(stat.numericTarget);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(stat.numericTarget);
      return;
    }
    const duration = 950;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.max(1, Math.round(eased * stat.numericTarget)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.numericTarget);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, stat.numericTarget]);

  return (
    <div
      ref={ref}
      className="flex flex-col justify-between border-t border-white/20 pt-5"
    >
      <p className="font-editorial text-[clamp(2.4rem,4.5vw,3.8rem)] font-bold leading-none tracking-tight text-white tabular-nums">
        {stat.prefix ?? ""}
        {display}
        {stat.suffix ?? ""}
      </p>
      <div className="mt-3">
        <p className="text-sm font-bold tracking-wide text-white uppercase">
          {stat.label[locale]}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-white/80">
          {stat.context[locale]}
        </p>
      </div>
    </div>
  );
}

export function AboutSection({ locale }: AboutSectionProps) {
  const [activePillarId, setActivePillarId] = useState(ABOUT_PILLARS[0].id);
  const spreadRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [16, -6]);

  const copy = UI_COPY[locale].about;
  const activePillar =
    ABOUT_PILLARS.find((p) => p.id === activePillarId) ?? ABOUT_PILLARS[0];

  return (
    <section
      id="about"
      className="anchor-section surface-paper relative overflow-hidden bg-[#FAF8F5] text-[#580B0B]"
    >
      {/* Editorial magazine spread echoing Page 2 */}
      <div ref={spreadRef} className="relative overflow-hidden">
        {/* Soft atmospheric campus photo from her PDF background */}
        <img
          src="/images/about-backdrop.webp"
          width={1600}
          height={1059}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-multiply select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5]/72 to-[#FAF8F5]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 sm:px-6 sm:pt-28">
          {/* Kicker + Iconic "about me" header */}
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.24em] text-[#8F0B0B]/75 uppercase">
              {copy.kicker}
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className="mt-3 text-[clamp(3.2rem,8.5vw,6.4rem)] leading-[0.95] tracking-tight text-[#990404]"
            >
              <span className="font-editorial font-bold">{copy.headingMain}</span>{" "}
              <span className="font-editorial italic font-normal">
                {copy.headingItalic}
              </span>
            </motion.h2>
          </div>

          {/* 3-Column Magazine Spread: Left Story | Cutout Portrait | Right Story */}
          <div className="mt-12 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6 pb-4 lg:col-span-4 lg:pb-16"
            >
              <p className="font-editorial text-[1.08rem] leading-[1.72] text-[#7A0B0B] sm:text-[1.15rem]">
                {copy.leftP1}
              </p>
              <p className="font-editorial text-[1.08rem] leading-[1.72] text-[#7A0B0B] sm:text-[1.15rem]">
                {copy.leftP2}
              </p>
            </motion.div>

            {/* Centerpiece transparent cutout portrait anchored seamlessly flush to bottom edge */}
            <div className="relative flex justify-center overflow-hidden lg:col-span-4">
              {/* Subtle editorial crimson halo behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 h-64 w-64 rounded-full bg-[#AA1313]/[0.07] blur-2xl sm:h-80 sm:w-80"
              />
              <motion.div
                style={{ y: portraitY }}
                className="relative z-10 -mb-6 w-full max-w-[350px] sm:max-w-[400px]"
              >
                <img
                  src="/images/juliana-cutout.webp"
                  width={1002}
                  height={1318}
                  alt="Portrait of Juliana Jimenez wearing a cream linen blazer"
                  loading="lazy"
                  className="mx-auto block h-auto w-full object-contain"
                />
              </motion.div>
            </div>

            {/* Right column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 pb-10 lg:col-span-4 lg:pb-16 lg:text-right"
            >
              <p className="font-editorial text-[1.08rem] leading-[1.72] text-[#7A0B0B] sm:text-[1.15rem]">
                {copy.rightP1}
              </p>
              <p className="font-editorial text-[1.08rem] leading-[1.72] text-[#7A0B0B] sm:text-[1.15rem]">
                {copy.rightP2}
              </p>
              <p className="font-editorial italic text-[1.08rem] leading-[1.72] text-[#990404] sm:text-[1.15rem]">
                {copy.rightP3}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive 3-Lens Perspective Explorer */}
      <div className="relative z-20 border-t border-[#990404]/12 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.22em] text-[#8F0B0B]/70 uppercase">
                {copy.pillarsLabel}
              </p>
              <div
                role="tablist"
                aria-label="Juliana's core creative lenses"
                className="mt-4 flex flex-col gap-2.5"
              >
                {ABOUT_PILLARS.map((pillar) => {
                  const selected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`group flex cursor-pointer items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                        selected
                          ? "border-[#AA1313] bg-[#AA1313] text-white shadow-[0_14px_30px_-14px_rgba(170,19,19,0.55)]"
                          : "border-[#990404]/15 bg-[#FAF8F5] text-[#580B0B] hover:border-[#AA1313]/45 hover:bg-white"
                      }`}
                    >
                      <div>
                        <span
                          className={`block text-[11px] font-bold tracking-[0.18em] uppercase ${
                            selected ? "text-white/80" : "text-[#8F0B0B]/70"
                          }`}
                        >
                          {pillar.tag[locale]}
                        </span>
                        <span className="font-editorial mt-1 block text-lg font-semibold">
                          {pillar.title[locale]}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full transition-transform ${
                          selected
                            ? "scale-110 bg-white"
                            : "bg-[#AA1313]/30 group-hover:bg-[#AA1313]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="halftone-paper relative min-h-[230px] overflow-hidden rounded-3xl border border-[#990404]/15 bg-[#FAF8F5] p-7 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activePillar.id}-${locale}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                  >
                    <span className="inline-block rounded-full bg-[#AA1313]/10 px-3.5 py-1 text-xs font-bold tracking-[0.16em] text-[#8F0B0B] uppercase">
                      {activePillar.tag[locale]}
                    </span>
                    <h3 className="font-editorial mt-4 text-2xl font-bold text-[#8F0B0B] sm:text-3xl">
                      {activePillar.title[locale]}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#580B0B] sm:text-lg">
                      {activePillar.body[locale]}
                    </p>
                    <p className="mt-6 border-t border-[#990404]/15 pt-4 text-xs font-bold tracking-[0.16em] text-[#8F0B0B] uppercase">
                      {activePillar.evidence[locale]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Crimson Impact Ledger */}
      <div className="surface-crimson-deep relative bg-[#8F0B0B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <AnimatedStat key={stat.value} stat={stat} locale={locale} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
