import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import { UI_COPY, type Locale, type ProjectItem } from "../data/portfolio";

interface LightboxModalProps {
  project: ProjectItem | null;
  assetIndex: number;
  locale: Locale;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Sharp-edged museum gallery inspector (zero bubbly SaaS dialog chrome).
 */
export function LightboxModal({
  project,
  assetIndex,
  locale,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((assetIndex + 1) % project.assets.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex(
          (assetIndex - 1 + project.assets.length) % project.assets.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, assetIndex, onClose, onChangeIndex]);

  const copy = UI_COPY[locale].projects;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.client} gallery inspector`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#200303]/90 p-3 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-paper relative grid max-h-[92svh] w-full max-w-6xl overflow-y-auto bg-[#FAF8F5] shadow-2xl lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Sharp close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLightbox}
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-white text-[#8F0B0B] transition-colors hover:bg-[#AA1313] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: Full Crimson Gallery Mat */}
            <div className="surface-crimson-deep relative flex flex-col justify-between bg-[#8F0B0B] p-6 text-white sm:p-10 lg:col-span-7">
              <div className="flex items-center justify-between pr-12 text-xs font-bold tracking-[0.2em] text-white/80 uppercase lg:pr-0">
                <span>
                  {project.roman} · {project.client}
                </span>
                <span>
                  0{assetIndex + 1} / 0{project.assets.length}
                </span>
              </div>

              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null || project.assets.length <= 1) {
                    return;
                  }
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(delta) > 40) {
                    if (delta < 0) {
                      onChangeIndex((assetIndex + 1) % project.assets.length);
                    } else {
                      onChangeIndex(
                        (assetIndex - 1 + project.assets.length) %
                          project.assets.length
                      );
                    }
                  }
                }}
                className="relative my-6 flex min-h-[280px] flex-1 items-center justify-center sm:min-h-[430px]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.assets[assetIndex].id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="relative flex max-h-[56svh] items-center justify-center"
                  >
                    <img
                      src={project.assets[assetIndex].src}
                      width={project.assets[assetIndex].width}
                      height={project.assets[assetIndex].height}
                      alt={project.assets[assetIndex].alt[locale]}
                      className="max-h-[56svh] w-auto object-contain shadow-[0_24px_48px_-14px_rgba(24,2,2,0.75)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {project.assets.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeIndex(
                          (assetIndex - 1 + project.assets.length) %
                            project.assets.length
                        )
                      }
                      aria-label={copy.prevImage}
                      className="absolute left-0 inline-flex h-11 w-11 cursor-pointer items-center justify-center bg-white/95 text-[#8F0B0B] transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeIndex((assetIndex + 1) % project.assets.length)
                      }
                      aria-label={copy.nextImage}
                      className="absolute right-0 inline-flex h-11 w-11 cursor-pointer items-center justify-center bg-white/95 text-[#8F0B0B] transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Crisp thumbnail strip */}
              <div className="flex items-center justify-center gap-3 overflow-x-auto pt-2">
                {project.assets.map((asset, i) => {
                  const selected = i === assetIndex;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => onChangeIndex(i)}
                      aria-label={`${asset.title[locale]} (${i + 1})`}
                      className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden transition-all ${
                        selected
                          ? "opacity-100 ring-2 ring-white"
                          : "opacity-45 hover:opacity-85"
                      }`}
                    >
                      <img
                        src={asset.src}
                        width={asset.width}
                        height={asset.height}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Pure Editorial Monograph Panel */}
            <div className="flex flex-col justify-between bg-[#FAF8F5] p-7 text-[#590A0A] sm:p-10 lg:col-span-5 lg:overflow-y-auto">
              <div>
                <span className="font-brush text-4xl font-bold text-[#990404]">
                  {project.scriptTitle}
                </span>
                <h3 className="font-sans-ui mt-1 text-2xl font-extrabold text-[#8F0B0B]">
                  {project.client}
                </h3>
                {project.subtitle && (
                  <p className="text-sm font-semibold text-[#7E2B2B]">
                    {project.subtitle}
                  </p>
                )}

                <div className="mt-6">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#990404]/70 uppercase">
                    {project.assets[assetIndex].badge ?? project.role[locale]}
                  </p>
                  <p className="font-editorial italic mt-1 text-xl font-semibold text-[#8F0B0B]">
                    {project.assets[assetIndex].title[locale]}
                  </p>
                </div>

                <p className="font-editorial mt-5 text-base leading-[1.78] text-[#590A0A]">
                  {project.summary[locale]}
                </p>
                {project.extended && (
                  <p className="font-editorial mt-3 text-sm leading-[1.78] text-[#7E2B2B]">
                    {project.extended[locale]}
                  </p>
                )}

                <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-[#990404]/75 uppercase">
                  {project.deliverables[locale].join("  ·  ")}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex items-center gap-2 text-sm font-bold tracking-wide text-[#990404]"
                  >
                    <SocialIcon platform={link.platform} className="h-4 w-4" />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
