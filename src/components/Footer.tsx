import { UI_COPY, type Locale } from "../data/portfolio";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const nav = UI_COPY[locale].nav;
  const copy = UI_COPY[locale].footer;

  return (
    <footer className="surface-crimson-night border-t border-white/10 bg-[#2D0404] text-[#FAF4F2]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
          <div>
            <a
              href="#top"
              className="font-editorial text-xl font-bold tracking-tight text-white"
            >
              Juliana <span className="italic font-normal">Jimenez</span>
            </a>
            <p className="mt-1 text-xs text-white/65">{copy.tagline}</p>
          </div>

          <nav
            aria-label={locale === "en" ? "Footer navigation" : "Navegación de pie de página"}
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-white/75"
          >
            <a href="#about" className="transition-colors hover:text-white">
              {nav.about}
            </a>
            <a href="#passport" className="transition-colors hover:text-white">
              {nav.passport}
            </a>
            <a href="#projects" className="transition-colors hover:text-white">
              {nav.projects}
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              {nav.contact}
            </a>
          </nav>
        </div>

        {/* Bottom colophon with whisper-quiet official ECG credit */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[11px] text-white/50">
            © 2026 Juliana Jimenez.
          </p>

          <a
            href="https://equatorcg.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.craftedBy} Equator Consulting Group (ECG)`}
            className="group inline-flex items-center gap-2 text-[10px] tracking-[0.12em] text-white/45 transition-opacity duration-300 hover:text-white/90"
          >
            <span>{copy.craftedBy}</span>
            <img
              src="/brand/ecg-logo-una-tinta-crema.svg"
              width={92}
              height={22}
              alt="Equator Consulting Group"
              loading="lazy"
              className="h-3.5 w-auto opacity-55 transition-opacity duration-300 group-hover:opacity-95"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
