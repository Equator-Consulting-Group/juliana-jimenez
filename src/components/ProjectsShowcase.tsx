import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Expand, LayoutGrid, List } from "lucide-react";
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

function CreativeCard({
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
      className="editorial-frame group relative block w-full cursor-pointer overflow-hidden rounded-xl bg-[#7A0909] text-left shadow-[0_18px_36px_-18px_rgba(32,2,2,0.55)]"
      aria-label={`${UI_COPY[locale].projects.inspectPiece}: ${asset.title[locale]}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <img
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={asset.alt[locale]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle bottom vignette on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D0404]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* View count or format pill (visible when present) */}
        {asset.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#2D0404]/80 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm">
            {asset.badge}
          </span>
        )}

        {/* Hover inspect affordance */}
        <span className="absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#8F0B0B] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          <span>{UI_COPY[locale].projects.inspectPiece}</span>
        </span>
      </div>
    </button>
  );
}

function ProjectMetaBlock({
  project,
  locale,
  onOpenFirst,
  compact = false,
}: {
  project: ProjectItem;
  locale: Locale;
  onOpenFirst: () => void;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "" : "flex flex-col justify-between"}>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#AA1313]/10 px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-[#8F0B0B] uppercase">
            {project.number} · {project.role[locale]}
          </span>
        </div>

        <h3 className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-brush text-[clamp(2.8rem,5.5vw,4.3rem)] font-bold leading-[0.9] text-[#990404]">
            {project.scriptTitle}
          </span>
          <span className="font-sans-ui text-xl font-extrabold tracking-tight text-[#8F0B0B] sm:text-2xl">
            {project.client}
          </span>
        </h3>

        {project.subtitle && (
          <p className="mt-1 text-base font-medium tracking-wide text-[#7A2C2C] sm:text-lg">
            {project.subtitle}
          </p>
        )}

        <p className="font-editorial mt-5 text-[1.06rem] leading-[1.72] text-[#6B0A0A] sm:text-[1.14rem]">
          {project.summary[locale]}
        </p>

        {project.extended && (
          <p className="font-editorial mt-4 text-[1.02rem] leading-[1.72] text-[#7A2C2C]">
            {project.extended[locale]}
          </p>
        )}

        {/* Deliverable tags */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.highlights[locale].map((item) => (
            <li
              key={item}
              className="rounded-full border border-[#990404]/18 bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#6B0A0A]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Social Links + Inspect CTA */}
      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#990404]/12 pt-5">
        {project.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[#990404]/25 bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#8F0B0B] transition-all hover:border-[#AA1313] hover:bg-[#AA1313] hover:text-white"
          >
            <SocialIcon platform={link.platform} className="h-3.5 w-3.5" />
            <span>{link.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}

        <button
          type="button"
          onClick={onOpenFirst}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#AA1313] px-4 py-2 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#8F0B0B]"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>
            {UI_COPY[locale].projects.openCaseStudy} ({project.assets.length})
          </span>
        </button>
      </div>
    </div>
  );
}

function EditorialProjectSpread({
  project,
  locale,
  onOpenLightbox,
}: {
  project: ProjectItem;
  locale: Locale;
  onOpenLightbox: (project: ProjectItem, assetIndex: number) => void;
}) {
  // Bespoke gallery grid layout matching her original portfolio spreads
  const renderGallery = () => {
    if (project.id === "project-3" || project.id === "project-7") {
      // 5-piece mosaic (Project 3 Malbrough & Project 7 Guia Jota Jay)
      const isPortrait = project.id === "project-7";
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <CreativeCard
                asset={project.assets[0]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 0)}
                aspectClass={isPortrait ? "aspect-[3/4]" : "aspect-[6/5]"}
              />
            </div>
            <div className="grid gap-4 sm:col-span-5">
              <CreativeCard
                asset={project.assets[1]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 1)}
                aspectClass={isPortrait ? "aspect-[4/3]" : "aspect-[6/5]"}
              />
              <CreativeCard
                asset={project.assets[2]}
                locale={locale}
                onClick={() => onOpenLightbox(project, 2)}
                aspectClass={isPortrait ? "aspect-[4/3]" : "aspect-[6/5]"}
              />
            </div>
          </div>
          <CreativeCard
            asset={project.assets[3]}
            locale={locale}
            onClick={() => onOpenLightbox(project, 3)}
            aspectClass={isPortrait ? "aspect-[4/5]" : "aspect-[6/5]"}
          />
          <CreativeCard
            asset={project.assets[4]}
            locale={locale}
            onClick={() => onOpenLightbox(project, 4)}
            aspectClass={isPortrait ? "aspect-[4/5]" : "aspect-[6/5]"}
          />
        </div>
      );
    }

    if (project.id === "project-5") {
      // 2x2 square grid (Tregre Financial)
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {project.assets.map((asset, idx) => (
            <CreativeCard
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

    // 3-up horizontal gallery band (Projects 1, 2, 4, 6)
    const aspectClass =
      project.id === "project-1" || project.id === "project-6"
        ? "aspect-[4/5]"
        : project.id === "project-4"
          ? "aspect-square"
          : "aspect-[6/5]";

    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {project.assets.map((asset, idx) => (
          <CreativeCard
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

  if (project.layout === "split-left" || project.layout === "split-right") {
    const galleryFirst = project.layout === "split-left";
    return (
      <motion.article
        id={project.id}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="project-anchor overflow-hidden rounded-[2rem] border border-[#990404]/15 bg-white shadow-[0_24px_60px_-28px_rgba(79,6,6,0.2)]"
      >
        <div className="grid lg:grid-cols-12">
          <div
            className={`surface-crimson-deep bg-[#990404] p-5 sm:p-8 lg:col-span-7 ${
              galleryFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {renderGallery()}
          </div>
          <div
            className={`flex flex-col justify-center bg-white p-7 sm:p-10 lg:col-span-5 ${
              galleryFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <ProjectMetaBlock
              project={project}
              locale={locale}
              onOpenFirst={() => onOpenLightbox(project, 0)}
            />
          </div>
        </div>
      </motion.article>
    );
  }

  const galleryOnTop = project.layout === "top-gallery";

  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="project-anchor overflow-hidden rounded-[2rem] border border-[#990404]/15 bg-white shadow-[0_24px_60px_-28px_rgba(79,6,6,0.2)]"
    >
      <div className="flex flex-col">
        <div
          className={`bg-white p-7 sm:p-10 lg:p-12 ${
            galleryOnTop ? "order-2" : "order-1"
          }`}
        >
          <ProjectMetaBlock
            project={project}
            locale={locale}
            onOpenFirst={() => onOpenLightbox(project, 0)}
            compact
          />
        </div>
        <div
          className={`surface-crimson-deep bg-[#990404] p-5 sm:p-8 lg:p-10 ${
            galleryOnTop ? "order-1" : "order-2"
          }`}
        >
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
    <section id="projects" className="anchor-section surface-paper bg-[#FAF8F5]">
      {/* Page 3 Tribute: Full-bleed Crimson Halftone Chapter Divider ("sample · projects") */}
      <div className="surface-crimson relative overflow-hidden bg-[#AA1313] py-24 text-white sm:py-32">
        <div className="absolute inset-0 z-0">
          <HalftoneCanvas
            density={28}
            baseColor="#AA1313"
            dotColor="#8E0B0B"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="inline-flex flex-col items-center"
          >
            <div className="flex items-center gap-4 text-[clamp(1.6rem,4vw,3rem)] leading-none text-white/95">
              <span className="font-editorial font-normal">
                {copy.chapterSmall}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 rounded-full bg-white sm:h-5 sm:w-5"
              />
            </div>
            <h2 className="font-editorial italic -mt-1 text-[clamp(4.4rem,13vw,9.6rem)] font-medium leading-[0.88] tracking-tight text-white drop-shadow-[0_14px_28px_rgba(79,6,6,0.3)]">
              {copy.chapterBig}
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {copy.chapterDesc}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Interactive Filter + View Switcher Toolbar */}
      <div className="sticky top-[4.6rem] z-30 border-b border-[#990404]/12 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Category pills */}
          <div
            role="tablist"
            aria-label={locale === "en" ? "Filter projects by category" : "Filtrar proyectos por categoría"}
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold tracking-wide transition-colors sm:px-4 ${
                    active
                      ? "text-white"
                      : "text-[#6B0A0A] hover:bg-[#AA1313]/10 hover:text-[#AA1313]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#AA1313]"
                    />
                  )}
                  <span>{cat.label}</span>
                  <span
                    className={`ml-1.5 text-[10px] ${
                      active ? "text-white/80" : "text-[#8F0B0B]/60"
                    }`}
                  >
                    0{cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Mode toggle */}
          <div
            role="group"
            aria-label={locale === "en" ? "Project view layout" : "Modo de vista de proyectos"}
            className="flex items-center rounded-full border border-[#990404]/18 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("editorial")}
              aria-pressed={viewMode === "editorial"}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "editorial"
                  ? "bg-[#8F0B0B] text-white"
                  : "text-[#6B0A0A] hover:text-[#AA1313]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.viewEditorial}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "index"
                  ? "bg-[#8F0B0B] text-white"
                  : "text-[#6B0A0A] hover:text-[#AA1313]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.viewIndex}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Showcase Area */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <AnimatePresence mode="wait">
          {viewMode === "editorial" ? (
            <motion.div
              key={`editorial-${category}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-12 sm:space-y-16"
            >
              {filtered.map((project) => (
                <EditorialProjectSpread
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
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid items-start gap-10 lg:grid-cols-12"
            >
              {/* Left: Interactive Archive Table */}
              <div className="divide-y divide-[#990404]/15 border-y border-[#990404]/15 lg:col-span-7">
                {filtered.map((project) => {
                  const active = project.id === previewProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onMouseEnter={() => setHoveredIndexId(project.id)}
                      onFocus={() => setHoveredIndexId(project.id)}
                      onClick={() => onOpenLightbox(project, 0)}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-6 text-left transition-colors sm:px-6 ${
                        active ? "bg-[#AA1313] text-white" : "hover:bg-white"
                      }`}
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`text-xs font-bold tracking-widest ${
                            active ? "text-white/75" : "text-[#8F0B0B]/60"
                          }`}
                        >
                          {project.number}
                        </span>
                        <div>
                          <span className="font-editorial block text-xl font-bold sm:text-2xl">
                            {project.subtitle
                              ? `${project.client} · ${project.subtitle}`
                              : project.client}
                          </span>
                          <span
                            className={`mt-1 block text-xs font-medium ${
                              active ? "text-white/85" : "text-[#7A2C2C]"
                            }`}
                          >
                            {project.role[locale]}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          className={`hidden rounded-full px-3 py-1 text-[11px] font-bold sm:inline-block ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#AA1313]/10 text-[#8F0B0B]"
                          }`}
                        >
                          {project.assets.length} {copy.piecesCount}
                        </span>
                        <ArrowUpRight
                          className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            active ? "text-white" : "text-[#8F0B0B]"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Live Sticky Editorial Preview Card */}
              <div className="lg:sticky lg:top-36 lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-[#990404]/15 bg-white shadow-xl">
                  <div className="surface-crimson-deep bg-[#990404] p-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={previewProject.id}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-2 gap-3"
                      >
                        {previewProject.assets.slice(0, 2).map((asset) => (
                          <div
                            key={asset.id}
                            className="aspect-[4/5] overflow-hidden rounded-xl bg-[#7A0909]"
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
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="p-6">
                    <span className="font-brush text-3xl font-bold text-[#990404]">
                      {previewProject.scriptTitle}
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#580B0B]">
                      {previewProject.summary[locale]}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(previewProject, 0)}
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#AA1313] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#8F0B0B]"
                    >
                      <Expand className="h-4 w-4" />
                      <span>{copy.openCaseStudy}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
