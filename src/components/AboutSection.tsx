import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import {
  IMPACT_STATS,
  UI_COPY,
  type ImpactStat,
  type Locale,
} from "../data/portfolio";

interface AboutSectionProps {
  locale: Locale;
}

function EditorialStat({ stat, locale }: { stat: ImpactStat; locale: Locale }) {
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
    const duration = 900;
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
    <div ref={ref} className="flex flex-col">
      <p className="font-editorial text-[clamp(2.8rem,5vw,4.6rem)] font-bold leading-none tracking-tight text-white tabular-nums">
        {stat.prefix ?? ""}
        {display}
        {stat.suffix ?? ""}
      </p>
      <p className="mt-3 text-sm font-bold tracking-[0.12em] text-white uppercase">
        {stat.label[locale]}
      </p>
      <p className="font-editorial italic mt-1 text-sm text-white/80">
        {stat.context[locale]}
      </p>
    </div>
  );
}

/**
 * Act II Prologue: Unboxed magazine spread echoing Page 2,
 * flowing directly into an unboxed deep-crimson impact band.
 */
export function AboutSection({ locale }: AboutSectionProps) {
  const spreadRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [20, -4]);

  const copy = UI_COPY[locale].about;

  return (
    <section
      id="about"
      className="anchor-section surface-paper relative overflow-hidden bg-[#FAF8F5] text-[#590A0A]"
    >
      {/* Editorial magazine spread */}
      <div ref={spreadRef} className="relative overflow-hidden">
        <img
          src="images/about-backdrop.webp"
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

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 pt-24 sm:px-10 sm:pt-32 lg:px-14">
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className="text-[clamp(3.6rem,9vw,7rem)] leading-[0.94] tracking-tight text-[#990404]"
            >
              <span className="font-editorial font-bold">{copy.headingMain}</span>{" "}
              <span className="font-editorial italic font-normal">
                {copy.headingItalic}
              </span>
            </motion.h2>
          </div>

          <div className="mt-12 grid items-end gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            {/* Left narrative column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65 }}
              className="order-1 space-y-5 lg:col-span-4 lg:space-y-6 lg:pb-20"
            >
              <p className="font-editorial text-[1.08rem] leading-[1.78] text-[#7A0B0B] sm:text-[1.18rem]">
                {copy.leftP1}
              </p>
              <p className="font-editorial text-[1.08rem] leading-[1.78] text-[#7A0B0B] sm:text-[1.18rem]">
                {copy.leftP2}
              </p>
            </motion.div>

            {/* Centerpiece cutout portrait: anchored flush to crimson band on BOTH mobile and desktop */}
            <div className="order-3 relative flex justify-center overflow-hidden pt-4 lg:order-2 lg:col-span-4 lg:pt-0">
              <motion.div
                style={{ y: portraitY }}
                className="relative z-10 -mb-6 w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[420px]"
              >
                <img
                  src="images/juliana-cutout.webp"
                  width={1002}
                  height={1318}
                  alt="Portrait of Juliana Jimenez wearing a cream linen blazer"
                  loading="lazy"
                  className="mx-auto block h-auto w-full object-contain"
                />
              </motion.div>
            </div>

            {/* Right narrative column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="order-2 space-y-5 lg:order-3 lg:col-span-4 lg:space-y-6 lg:pb-20 lg:text-right"
            >
              <p className="font-editorial text-[1.08rem] leading-[1.78] text-[#7A0B0B] sm:text-[1.18rem]">
                {copy.rightP1}
              </p>
              <p className="font-editorial text-[1.08rem] leading-[1.78] text-[#7A0B0B] sm:text-[1.18rem]">
                {copy.rightP2}
              </p>
              <p className="font-editorial italic text-[1.08rem] leading-[1.78] text-[#990404] sm:text-[1.18rem]">
                {copy.rightP3}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Unboxed Deep-Crimson Numbers Rhythm (zero borders, zero cards) */}
      <div className="surface-crimson-deep bg-[#990404] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {IMPACT_STATS.map((stat) => (
              <EditorialStat key={stat.value} stat={stat} locale={locale} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
