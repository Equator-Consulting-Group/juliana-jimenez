import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HalftoneCanvas } from "./HalftoneCanvas";
import { SocialIcon } from "./SocialIcons";
import {
  PROJECTS,
  UI_COPY,
  type CreativeAsset,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";

interface ProjectsShowcaseProps {
  locale: Locale;
  onOpenLightbox: (project: ProjectItem, assetIndex: number) => void;
}

type ViewMode = "editorial" | "index";

/**
 * Sharp, museum-grade gallery plate (zero rounded pills, zero borders).
 */
function GalleryPlate({
  asset,
  locale,
  onClick,
  aspectClass = "aspect-[4/5]",
}: {
  asset: CreativeAsset;
  locale: Locale;
  onClick: () => void;
  aspectClass?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="gallery-plate group relative block w-full cursor-pointer overflow-hidden bg-[#7A0909] text-left"
      aria-label={`${UI_COPY[locale].projects.inspectPiece}: ${asset.title[locale]}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={asset.alt[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Subtle editorial caption scrim on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240303]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {asset.badge && (
          <span className="absolute top-3 left-3 bg-[#240303]/80 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
            {asset.badge}
          </span>
        )}

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="font-editorial italic text-sm text-white">
            {asset.title[locale]}
          </span>
          <span className="shrink-0 text-[10px] font-bold tracking-[0.2em] text-white/90 uppercase">
            {UI_COPY[locale].projects.inspectPiece}
          </span>
        </div>
      </div>
    </button>
  );
}

function EditorialMeta({
  project,
  locale,
  onOpenFirst,
  wide = false,
}: {
  project: ProjectItem;
  locale: Locale;
  onOpenFirst: () => void;
  wide?: boolean;
}) {
  return (
    <div
      className={
        wide
          ? "grid items-end gap-8 lg:grid-cols-12 lg:gap-12"
          : "flex flex-col justify-center"
      }
    >
      {/* Left title block */}
      <div className={wide ? "lg:col-span-5" : ""}>
        <p className="font-editorial italic text-sm text-[#990404]/75 sm:text-base">
          {project.narrativeBridge[locale]}
        </p>

        <h3 className="mt-4">
          <span className="font-brush block text-[clamp(3.2rem,6vw,5.2rem)] font-bold leading-[0.86] text-[#990404]">
            {project.scriptTitle}
          </span>
          <span className="font-sans-ui mt-2 block text-2xl font-extrabold tracking-tight text-[#8F0B0B] sm:text-3xl">
            {project.client}
          </span>
          {project.subtitle && (
            <span className="mt-1 block text-base font-medium tracking-wide text-[#7E2B2B] sm:text-lg">
              {project.subtitle}
            </span>
          )}
        </h3>
      </div>

      {/* Right prose & clean typographic links */}
      <div className={wide ? "lg:col-span-7" : "mt-7"}>
        <p className="font-editorial text-[1.12rem] leading-[1.78] text-[#680909] sm:text-[1.2rem]">
          {project.summary[locale]}
        </p>

        {project.extended && (
          <p className="font-editorial mt-4 text-[1.06rem] leading-[1.78] text-[#7E2B2B]">
            {project.extended[locale]}
          </p>
        )}

        {/* Understated editorial highlights in plain italic prose */}
        <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-[#990404]/75 uppercase">
          {project.highlights[locale].join("  ·  ")}
        </p>

        {/* Clean underlined editorial links (zero pills) */}
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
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

          <button
            type="button"
            onClick={onOpenFirst}
            className="editorial-link cursor-pointer gap-1.5 text-sm font-bold tracking-wide text-[#590A0A]"
          >
            <span>
              {UI_COPY[locale].projects.openCaseStudy} ({project.assets.length})
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function FullBleedProjectChapter({
  project,
  locale,
  onOpenLightbox,
}: {
  project: ProjectItem;
  locale: Locale;
  onOpenLightbox: (project: ProjectItem, assetIndex: number) => void;
}) {
  const renderGallery = () => {
    if (project.id === "project-3" || project.id === "project-7") {
      const isPortrait = project.id === "project-7";
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <GalleryPlate
                asset={project.assets[0]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 0)}
                aspectClass={isPortrait ? "aspect-[3/4]" : "aspect-[6/5]"}
              />
            </div>
            <div className="grid gap-4 sm:col-span-5">
              <GalleryPlate
                asset={project.assets[1]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 1)}
                aspectClass={isPortrait ? "aspect-[4/3]" : "aspect-[6/5]"}
              />
              <GalleryPlate
                asset={project.assets[2]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 2)}
                aspectClass={isPortrait ? "aspect-[4/3]" : "aspect-[6/5]"}
              />
            </div>
          </div>
          <GalleryPlate
            asset={project.assets[3]}
            locale={locale}
            onClick={() => onOpenLightbox(project, 3)}
            aspectClass={isPortrait ? "aspect-[4/5]" : "aspect-[6/5]"}
          />
          <GalleryPlate
            asset={project.assets[4]}
            locale={locale}
            onClick={() => onOpenLightbox(project, 4)}
            aspectClass={isPortrait ? "aspect-[4/5]" : "aspect-[6/5]"}
          />
        </div>
      );
    }

    if (project.id === "project-5") {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {project.assets.map((asset, idx) => (
            <GalleryPlate
              key={asset.id}
              asset={asset}
              locale={locale}
              onClick={() => onOpenLightbox(project, idx)}
              aspectClass="aspect-square"
            />
          ))}
        </div>
      );
    }

    const aspectClass =
      project.id === "project-1" || project.id === "project-6"
        ? "aspect-[4/5]"
        : project.id === "project-4"
          ? "aspect-square"
          : "aspect-[6/5]";

    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {project.assets.map((asset, idx) => (
          <GalleryPlate
            key={asset.id}
            asset={asset}
            locale={locale}
            onClick={() => onOpenLightbox(project, idx)}
            aspectClass={aspectClass}
          />
        ))}
      </div>
    );
  };

  /* Full-bleed split spreads (Projects 3, 5, 7) echoing her PDF splits */
  if (project.layout === "split-left" || project.layout === "split-right") {
    const galleryFirst = project.layout === "split-left";
    return (
      <motion.article
        id={project.id}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65 }}
        className="project-anchor w-full"
      >
        <div className="grid lg:grid-cols-12">
          <div
            className={`surface-crimson-deep bg-[#990404] px-6 py-12 sm:px-10 sm:py-16 lg:col-span-7 lg:px-14 ${
              galleryFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {renderGallery()}
          </div>
          <div
            className={`surface-white flex flex-col justify-center bg-white px-6 py-14 sm:px-10 sm:py-20 lg:col-span-5 lg:px-14 xl:px-16 ${
              galleryFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <EditorialMeta
              project={project}
              locale={locale}
              onOpenFirst={() => onOpenLightbox(project, 0)}
            />
          </div>
        </div>
      </motion.article>
    );
  }

  /* Full-bleed horizontal alternating bands (Projects 1, 2, 4, 6) */
  const galleryOnTop = project.layout === "top-gallery";

  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65 }}
      className="project-anchor flex w-full flex-col"
    >
      <div
        className={`surface-white bg-white ${
          galleryOnTop ? "order-2" : "order-1"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
          <EditorialMeta
            project={project}
            locale={locale}
            onOpenFirst={() => onOpenLightbox(project, 0)}
            wide
          />
        </div>
      </div>

      <div
        className={`surface-crimson-deep bg-[#990404] ${
          galleryOnTop ? "order-1" : "order-2"
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
          {renderGallery()}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsShowcase({
  locale,
  onOpenLightbox,
}: ProjectsShowcaseProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("editorial");
  const [hoveredIndexId, setHoveredIndexId] = useState<string>(PROJECTS[0].id);

  const copy = UI_COPY[locale].projects;

  const filtered =
    category === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const previewProject =
    filtered.find((p) => p.id === hoveredIndexId) ?? filtered[0] ?? PROJECTS[0];

  const categories: { id: ProjectCategory; label: string; count: number }[] = [
    { id: "all", label: copy.filterAll, count: PROJECTS.length },
    {
      id: "brand",
      label: copy.filterBrand,
      count: PROJECTS.filter((p) => p.category === "brand").length,
    },
    {
      id: "finance",
      label: copy.filterFinance,
      count: PROJECTS.filter((p) => p.category === "finance").length,
    },
    {
      id: "video",
      label: copy.filterVideo,
      count: PROJECTS.filter((p) => p.category === "video").length,
    },
  ];

  return (
    <section id="projects" className="anchor-section surface-white bg-white">
      {/* Page 3 Tribute: Full-bleed Crimson Halftone Chapter Interlude */}
      <div className="surface-crimson relative overflow-hidden bg-[#AA1313] py-28 text-white sm:py-36">
        <div className="absolute inset-0 z-0">
          <HalftoneCanvas
            density={28}
            baseColor="#AA1313"
            dotColor="#8E0B0B"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="inline-flex flex-col items-center"
          >
            <div className="flex items-center gap-4 text-[clamp(1.7rem,4vw,3.1rem)] leading-none text-white/95">
              <span className="font-editorial font-normal">
                {copy.chapterSmall}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 rounded-full bg-white sm:h-5 sm:w-5"
              />
            </div>
            <h2 className="font-editorial italic -mt-1 text-[clamp(4.6rem,14vw,10.5rem)] font-medium leading-[0.88] tracking-tight text-white drop-shadow-[0_14px_28px_rgba(79,6,6,0.3)]">
              {copy.chapterBig}
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Flat, borderless sticky typographic filter strip (single sleek row on mobile) */}
      <div className="sticky top-16 z-30 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 sm:px-10 sm:py-4 lg:px-14">
          <div
            role="tablist"
            aria-label={
              locale === "en"
                ? "Filter projects by category"
                : "Filtrar proyectos por categoría"
            }
            className="no-scrollbar flex min-w-0 items-center gap-x-5 overflow-x-auto whitespace-nowrap sm:gap-x-7"
          >
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative shrink-0 cursor-pointer py-1 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors sm:text-xs ${
                    active
                      ? "text-[#AA1313]"
                      : "text-[#590A0A]/60 hover:text-[#AA1313]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="ml-1.5 text-[10px] opacity-65">
                    0{cat.count}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="filter-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#AA1313]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Simple typographic view switcher */}
          <div
            role="group"
            aria-label={
              locale === "en" ? "Project view layout" : "Modo de vista de proyectos"
            }
            className="flex shrink-0 items-center gap-3.5 text-[11px] font-bold tracking-[0.15em] uppercase sm:gap-5 sm:text-xs"
          >
            <button
              type="button"
              onClick={() => setViewMode("editorial")}
              aria-pressed={viewMode === "editorial"}
              className={`cursor-pointer pb-0.5 transition-colors ${
                viewMode === "editorial"
                  ? "text-[#AA1313] underline underline-offset-4 decoration-2"
                  : "text-[#590A0A]/50 hover:text-[#AA1313]"
              }`}
            >
              {copy.viewEditorial}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={`cursor-pointer pb-0.5 transition-colors ${
                viewMode === "index"
                  ? "text-[#AA1313] underline underline-offset-4 decoration-2"
                  : "text-[#590A0A]/50 hover:text-[#AA1313]"
              }`}
            >
              {copy.viewIndex}
            </button>
          </div>
        </div>
      </div>

      {/* Showcase body */}
      <AnimatePresence mode="wait">
        {viewMode === "editorial" ? (
          <motion.div
            key={`editorial-${category}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project) => (
              <FullBleedProjectChapter
                key={project.id}
                project={project}
                locale={locale}
                onOpenLightbox={onOpenLightbox}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`index-${category}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-[1380px] px-6 py-16 sm:px-10 sm:py-24 lg:px-14"
          >
            <div className="grid items-start gap-12 lg:grid-cols-12">
              {/* Left: Clean tonal alternating index rows (zero border lines) */}
              <div className="lg:col-span-7">
                {filtered.map((project, idx) => {
                  const active = project.id === previewProject.id;
                  const altBg = idx % 2 === 1 ? "bg-[#FAF8F5]" : "bg-white";
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onMouseEnter={() => setHoveredIndexId(project.id)}
                      onFocus={() => setHoveredIndexId(project.id)}
                      onClick={() => onOpenLightbox(project, 0)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-7 text-left transition-colors ${
                        active ? "bg-[#AA1313] text-white" : `${altBg} text-[#590A0A] hover:bg-[#F3EFE8]`
                      }`}
                    >
                      <div className="flex items-baseline gap-5 sm:gap-7">
                        <span
                          className={`font-editorial italic text-lg ${
                            active ? "text-white/75" : "text-[#990404]/55"
                          }`}
                        >
                          {project.roman}.
                        </span>
                        <div>
                          <span className="font-editorial block text-2xl font-bold sm:text-3xl">
                            {project.subtitle
                              ? `${project.client} · ${project.subtitle}`
                              : project.client}
                          </span>
                          <span
                            className={`mt-1 block text-xs font-medium tracking-wide ${
                              active ? "text-white/85" : "text-[#7E2B2B]"
                            }`}
                          >
                            {project.role[locale]}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase">
                        <span className="hidden sm:inline">
                          {project.assets.length} {copy.piecesCount}
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Sharp pinned artwork preview */}
              <div className="lg:sticky lg:top-36 lg:col-span-5">
                <div className="surface-crimson-deep bg-[#990404] p-6 text-white">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewProject.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="grid grid-cols-2 gap-3">
                        {previewProject.assets.slice(0, 2).map((asset) => (
                          <div
                            key={asset.id}
                            className="aspect-[4/5] overflow-hidden bg-[#7A0909]"
                          >
                            <img
                              src={asset.src}
                              width={asset.width}
                              height={asset.height}
                              alt={asset.alt[locale]}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      <p className="font-brush mt-5 text-4xl font-bold text-white">
                        {previewProject.scriptTitle}
                      </p>
                      <p className="font-editorial mt-2 text-sm leading-relaxed text-white/90">
                        {previewProject.summary[locale]}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(previewProject, 0)}
                        className="editorial-link mt-5 cursor-pointer gap-1.5 text-xs font-bold tracking-[0.18em] text-white uppercase"
                      >
                        <span>{copy.openCaseStudy}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
