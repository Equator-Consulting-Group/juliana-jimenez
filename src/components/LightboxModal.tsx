import { useEffect } from "react";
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

export function LightboxModal({
  project,
  assetIndex,
  locale,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#240303]/88 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-paper relative grid max-h-[92svh] w-full max-w-6xl overflow-y-auto rounded-[2rem] bg-[#FAF8F5] shadow-2xl lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLightbox}
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#990404]/20 bg-white text-[#8F0B0B] shadow-md transition-colors hover:bg-[#AA1313] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: Full Artwork Stage */}
            <div className="surface-crimson-deep relative flex flex-col justify-between bg-[#8F0B0B] p-5 text-white sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between pr-12 text-xs font-bold tracking-[0.2em] text-white/80 uppercase lg:pr-0">
                <span>
                  {project.number} · {project.client}
                </span>
                <span>
                  0{assetIndex + 1} / 0{project.assets.length}
                </span>
              </div>

              {/* Active Image */}
              <div className="relative my-5 flex min-h-[280px] flex-1 items-center justify-center sm:min-h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.assets[assetIndex].id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22 }}
                    className="relative flex max-h-[54svh] items-center justify-center"
                  >
                    <img
                      src={project.assets[assetIndex].src}
                      width={project.assets[assetIndex].width}
                      height={project.assets[assetIndex].height}
                      alt={project.assets[assetIndex].alt[locale]}
                      className="max-h-[54svh] w-auto rounded-xl object-contain shadow-[0_24px_48px_-14px_rgba(24,2,2,0.75)]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next arrows */}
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
                      className="absolute left-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#8F0B0B] shadow-lg transition-transform hover:scale-105"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeIndex((assetIndex + 1) % project.assets.length)
                      }
                      aria-label={copy.nextImage}
                      className="absolute right-0 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#8F0B0B] shadow-lg transition-transform hover:scale-105"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              <div className="flex items-center justify-center gap-2.5 overflow-x-auto pt-2">
                {project.assets.map((asset, i) => {
                  const selected = i === assetIndex;
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => onChangeIndex(i)}
                      aria-label={`${asset.title[locale]} (${i + 1})`}
                      className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                        selected
                          ? "scale-105 border-white opacity-100 shadow-md"
                          : "border-transparent opacity-55 hover:opacity-90"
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

            {/* Right: Editorial Case Study Panel */}
            <div className="flex flex-col justify-between bg-[#FAF8F5] p-6 text-[#580B0B] sm:p-9 lg:col-span-5 lg:overflow-y-auto">
              <div>
                <span className="font-brush text-4xl font-bold text-[#990404]">
                  {project.scriptTitle}
                </span>
                <h3 className="font-sans-ui mt-1 text-2xl font-extrabold text-[#8F0B0B]">
                  {project.client}
                </h3>
                {project.subtitle && (
                  <p className="text-sm font-semibold text-[#7A2C2C]">
                    {project.subtitle}
                  </p>
                )}

                <div className="mt-4 rounded-2xl border border-[#990404]/15 bg-white px-4 py-3">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#8F0B0B]/70 uppercase">
                    {project.assets[assetIndex].badge ?? project.role[locale]}
                  </p>
                  <p className="font-editorial mt-0.5 text-base font-bold text-[#8F0B0B]">
                    {project.assets[assetIndex].title[locale]}
                  </p>
                </div>

                <p className="font-editorial mt-5 text-base leading-relaxed text-[#580B0B]">
                  {project.summary[locale]}
                </p>
                {project.extended && (
                  <p className="font-editorial mt-3 text-sm leading-relaxed text-[#7A2C2C]">
                    {project.extended[locale]}
                  </p>
                )}

                <div className="mt-6">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#8F0B0B]/70 uppercase">
                    {locale === "en" ? "Deliverables" : "Entregables"}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.deliverables[locale].map((del) => (
                      <span
                        key={del}
                        className="rounded-full bg-[#AA1313]/10 px-3 py-1 text-xs font-semibold text-[#8F0B0B]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#990404]/15 pt-5">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#AA1313] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#8F0B0B]"
                  >
                    <SocialIcon platform={link.platform} className="h-3.5 w-3.5" />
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
