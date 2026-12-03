import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  STORY_CHAPTERS,
  UI_COPY,
  type Locale,
} from "../data/portfolio";

interface JourneySectionProps {
  locale: Locale;
  onSelectProject: (projectId: string) => void;
}

/**
 * Sticky editorial scrollytelling chapter:
 * As you read through Costa Rica, Madrid, and New Orleans,
 * the pinned visual plate shifts smoothly with the story.
 * Zero boxes, zero grid lines, zero rounded pills.
 */
export function JourneySection({ locale, onSelectProject }: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copy = UI_COPY[locale].journey;

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const currentChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  return (
    <section
      id="journey"
      className="anchor-section surface-white bg-white py-24 text-[#590A0A] sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Section Title */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.24em] text-[#990404]/70 uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(2.5rem,5.8vw,4.7rem)] leading-[1.02] tracking-tight text-[#990404]">
            <span className="font-editorial font-bold">{copy.titleMain}</span>{" "}
            <span className="font-editorial italic font-normal">
              {copy.titleItalic}
            </span>
          </h2>
        </div>

        {/* Sticky 2-Column Editorial Scrollytelling */}
        <div className="mt-16 grid items-start gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Left: Pinned Sharp Editorial Visual Stage */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="relative overflow-hidden bg-[#990404] p-6 shadow-[0_32px_64px_-32px_rgba(79,6,6,0.45)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#280404]">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <motion.img
                    key={chapter.id}
                    src={chapter.imageSrc}
                    width={chapter.imageWidth}
                    height={chapter.imageHeight}
                    alt={chapter.imageAlt[locale]}
                    initial={false}
                    animate={{
                      opacity: idx === activeIndex ? 1 : 0,
                      scale: idx === activeIndex ? 1 : 1.03,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                ))}
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 text-white">
                <span className="font-editorial italic text-base text-white/95">
                  {currentChapter.imageCaption[locale]}
                </span>
                <span className="text-xs font-bold tracking-[0.2em] text-white/70 uppercase">
                  {currentChapter.chapterNum} / III
                </span>
              </div>
            </div>
          </div>

          {/* Right: Flowing Story Chapters */}
          <div className="space-y-20 lg:col-span-7 lg:space-y-28 lg:pt-6">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const linked = PROJECTS.filter((p) =>
                chapter.projectIds.includes(p.id)
              );

              return (
                <div
                  key={chapter.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "lg:opacity-45 lg:hover:opacity-85"
                  }`}
                >
                  {/* Mobile inline image */}
                  <div className="mb-7 overflow-hidden bg-[#990404] p-4 lg:hidden">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#280404]">
                      <img
                        src={chapter.imageSrc}
                        width={chapter.imageWidth}
                        height={chapter.imageHeight}
                        alt={chapter.imageAlt[locale]}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="font-editorial italic mt-3 text-sm text-white/90">
                      {chapter.imageCaption[locale]}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-4">
                    <span className="font-editorial italic text-2xl text-[#990404]/55">
                      {chapter.chapterNum}.
                    </span>
                    <span className="text-xs font-bold tracking-[0.22em] text-[#990404] uppercase">
                      {chapter.place} · {chapter.sublabel[locale]}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.1] text-[#8F0B0B]">
                    {chapter.headline[locale]}
                  </h3>

                  <p className="font-editorial mt-5 max-w-2xl text-lg leading-[1.8] text-[#590A0A] sm:text-[1.18rem]">
                    {chapter.body[locale]}
                  </p>

                  {/* Simple editorial text links to projects born in this chapter */}
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#990404]/65 uppercase">
                      {copy.jumpToWork}:
                    </span>
                    {linked.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj.id)}
                        className="editorial-link cursor-pointer gap-1 text-sm font-bold text-[#990404]"
                      >
                        <span>{proj.shortLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
