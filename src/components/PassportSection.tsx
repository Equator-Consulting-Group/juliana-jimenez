import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  PASSPORT_CITIES,
  PROJECTS,
  UI_COPY,
  type Locale,
} from "../data/portfolio";

interface PassportSectionProps {
  locale: Locale;
  onSelectProject: (projectId: string) => void;
}

export function PassportSection({ locale, onSelectProject }: PassportSectionProps) {
  const [activeCityId, setActiveCityId] = useState<string>(PASSPORT_CITIES[0].id);
  const copy = UI_COPY[locale].passport;
  const activeCity =
    PASSPORT_CITIES.find((c) => c.id === activeCityId) ?? PASSPORT_CITIES[0];

  const linkedProjects = PROJECTS.filter((p) =>
    activeCity.projectIds.includes(p.id)
  );

  return (
    <section
      id="passport"
      className="anchor-section surface-white relative border-b border-[#990404]/12 bg-white py-20 text-[#580B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.24em] text-[#8F0B0B]/70 uppercase">
              {copy.kicker}
            </p>
            <h2 className="mt-3 text-[clamp(2.3rem,5.4vw,4.2rem)] leading-[1.02] tracking-tight text-[#8F0B0B]">
              <span className="font-editorial font-bold">{copy.titleLead}</span>{" "}
              <span className="font-editorial italic font-normal">
                {copy.titleItalic}
              </span>
            </h2>
          </div>
          <p className="font-editorial text-base leading-relaxed text-[#7A2C2C] sm:text-lg lg:col-span-5 lg:text-right">
            {copy.subtitle}
          </p>
        </div>

        {/* Interactive Route Map + Stamp Selector + Live Editorial Dispatch */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Route Canvas */}
          <div className="halftone-paper relative overflow-hidden rounded-3xl border border-[#990404]/15 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.2em] text-[#8F0B0B]/70 uppercase">
              <span>SJO · MSY · MAD</span>
              <span>{activeCity.coordinates}</span>
            </div>

            {/* Editorial coordinate SVG arc */}
            <div className="relative my-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#990404]/12 bg-white/80">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                {/* Latitude / longitude grid hairlines */}
                {[20, 40, 60, 80].map((pos) => (
                  <g key={pos} stroke="#990404" strokeOpacity="0.08" strokeWidth="0.35">
                    <line x1="0" y1={pos} x2="100" y2={pos} />
                    <line x1={pos} y1="0" x2={pos} y2="100" />
                  </g>
                ))}
                {/* Flight arc SJO -> MSY -> MAD */}
                <path
                  d="M 23 70 Q 28 48 43 42"
                  fill="none"
                  stroke="#AA1313"
                  strokeWidth="0.7"
                  strokeDasharray="1.8 1.6"
                  strokeOpacity="0.7"
                />
                <path
                  d="M 43 42 Q 62 20 80 30"
                  fill="none"
                  stroke="#AA1313"
                  strokeWidth="0.7"
                  strokeDasharray="1.8 1.6"
                  strokeOpacity="0.7"
                />
                <path
                  d="M 23 70 Q 56 64 80 30"
                  fill="none"
                  stroke="#CA7E7E"
                  strokeWidth="0.5"
                  strokeDasharray="1.2 2"
                  strokeOpacity="0.65"
                />
              </svg>

              {/* Interactive City Pins */}
              {PASSPORT_CITIES.map((stop) => {
                const isSelected = stop.id === activeCity.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveCityId(stop.id)}
                    style={{ left: `${stop.mapX}%`, top: `${stop.mapY}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:z-30"
                    aria-pressed={isSelected}
                  >
                    <span className="relative flex flex-col items-center">
                      {isSelected && (
                        <motion.span
                          layoutId="city-pulse"
                          className="absolute -inset-2.5 rounded-full border-2 border-[#AA1313]/40 bg-[#AA1313]/10"
                          transition={{ type: "spring", stiffness: 320, damping: 24 }}
                        />
                      )}
                      <span
                        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-extrabold tracking-tight shadow-md transition-transform group-hover:scale-110 sm:h-11 sm:w-11 ${
                          isSelected
                            ? "border-white bg-[#AA1313] text-white"
                            : "border-[#AA1313] bg-white text-[#8F0B0B]"
                        }`}
                      >
                        {stop.code}
                      </span>
                      <span
                        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide shadow-sm ${
                          isSelected
                            ? "bg-[#8F0B0B] text-white"
                            : "bg-white/95 text-[#580B0B]"
                        }`}
                      >
                        {stop.city}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tactile Passport Stamp Selector Row */}
            <div className="grid grid-cols-3 gap-2.5">
              {PASSPORT_CITIES.map((stop) => {
                const isSelected = stop.id === activeCity.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveCityId(stop.id)}
                    className={`cursor-pointer rounded-2xl border px-3 py-3 text-left transition-all ${
                      isSelected
                        ? "border-[#AA1313] bg-[#AA1313] text-white shadow-md"
                        : "border-[#990404]/15 bg-white text-[#580B0B] hover:border-[#AA1313]/50"
                    }`}
                  >
                    <span
                      className={`block text-[10px] font-bold tracking-[0.2em] uppercase ${
                        isSelected ? "text-white/80" : "text-[#8F0B0B]/65"
                      }`}
                    >
                      {stop.code}
                    </span>
                    <span className="font-editorial mt-0.5 block text-base font-bold">
                      {stop.city}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial City Dispatch Card */}
          <div className="surface-crimson relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#AA1313] p-7 text-white shadow-[0_24px_50px_-22px_rgba(143,11,11,0.5)] sm:p-9 lg:col-span-5">
            <div
              aria-hidden="true"
              className="halftone-subtle pointer-events-none absolute inset-0 opacity-45"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCity.id}-${locale}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="relative z-10 flex h-full flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-white/95 uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{activeCity.country[locale]}</span>
                  </div>

                  <h3 className="font-editorial mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {activeCity.city}
                  </h3>
                  <p className="font-editorial italic mt-1 text-lg text-white/85">
                    {activeCity.chapter[locale]}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-white/90 sm:text-base">
                    {activeCity.story[locale]}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/20 pt-5">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-white/75 uppercase">
                    {copy.linkedProjects}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj.id)}
                        className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#8F0B0B] transition-transform hover:-translate-y-0.5"
                      >
                        <span>
                          {proj.number} · {proj.shortLabel}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
