import { UI_COPY, type Locale } from "../data/portfolio";

interface FooterProps {
  locale: Locale;
}

/**
 * Seamless deep-oxblood colophon. Zero divider lines.
 * Includes the whisper-quiet official ECG credit linking to equatorcg.com.
 */
export function Footer({ locale }: FooterProps) {
  const nav = UI_COPY[locale].nav;
  const copy = UI_COPY[locale].footer;

  return (
    <footer className="surface-crimson-night bg-[#280404] text-[#FAF4F2]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <a
              href="#top"
              className="font-editorial text-2xl font-bold tracking-tight text-white"
            >
              Juliana <span className="italic font-normal">Jimenez</span>
            </a>
            <p className="mt-1.5 text-xs tracking-[0.14em] text-white/55 uppercase">
              {copy.tagline} · 2026
            </p>
          </div>

          <nav
            aria-label={
              locale === "en" ? "Footer navigation" : "Navegación de pie de página"
            }
            className="flex flex-wrap items-center gap-7 text-xs font-semibold tracking-[0.14em] text-white/70 uppercase"
          >
            <a href="#about" className="transition-colors hover:text-white">
              {nav.about}
            </a>
            <a href="#journey" className="transition-colors hover:text-white">
              {nav.journey}
            </a>
            <a href="#projects" className="transition-colors hover:text-white">
              {nav.projects}
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              {nav.contact}
            </a>
          </nav>

          {/* Ultra-discreet official ECG credit */}
          <a
            href="https://equatorcg.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.craftedBy} Equator Consulting Group (ECG)`}
            className="group inline-flex items-center gap-2 text-[10px] tracking-[0.14em] text-white/40 transition-opacity duration-300 hover:text-white/85"
          >
            <span>{copy.craftedBy}</span>
            <img
              src="/brand/ecg-logo-una-tinta-crema.svg"
              width={92}
              height={22}
              alt="Equator Consulting Group"
              loading="lazy"
              className="h-3.5 w-auto opacity-45 transition-opacity duration-300 group-hover:opacity-90"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
