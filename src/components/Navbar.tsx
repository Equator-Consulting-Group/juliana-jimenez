import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { UI_COPY, type Locale } from "../data/portfolio";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

const SECTION_IDS = ["about", "passport", "projects", "contact"] as const;

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const copy = UI_COPY[locale].nav;
  const links = [
    { href: "#about", id: "about", num: "01", label: copy.about },
    { href: "#passport", id: "passport", num: "02", label: copy.passport },
    { href: "#projects", id: "projects", num: "03", label: copy.projects },
    { href: "#contact", id: "contact", num: "04", label: copy.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Hairline scroll progress thread */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[3px] origin-left bg-[#FFFFFF] mix-blend-normal"
      />

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <nav
          aria-label={locale === "en" ? "Primary navigation" : "Navegación principal"}
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "surface-paper border-[#990404]/15 bg-[#FAF8F5]/95 shadow-[0_14px_40px_-14px_rgba(79,6,6,0.22)] backdrop-blur-md"
              : "border-white/25 bg-[#7E0B0B]/55 text-white backdrop-blur-md"
          }`}
        >
          {/* Brand wordmark anchor */}
          <a
            href="#top"
            className={`group flex items-baseline gap-1.5 rounded-full px-1 py-0.5 transition-colors ${
              scrolled ? "text-[#8F0B0B]" : "text-white"
            }`}
          >
            <span className="font-editorial text-lg font-bold tracking-tight sm:text-xl">
              Juliana
            </span>
            <span className="font-editorial text-lg italic font-normal sm:text-xl">
              Jimenez
            </span>
            <span
              className={`ml-1 hidden text-[10px] font-semibold tracking-[0.2em] uppercase sm:inline-block ${
                scrolled ? "text-[#8F0B0B]/65" : "text-white/75"
              }`}
            >
              · 26
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      scrolled
                        ? isActive
                          ? "text-white"
                          : "text-[#580B0B] hover:text-[#AA1313]"
                        : isActive
                          ? "text-[#8F0B0B]"
                          : "text-white/90 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          scrolled ? "bg-[#AA1313]" : "bg-white"
                        }`}
                      />
                    )}
                    <span className="text-[10px] font-semibold tracking-wider opacity-70">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right controls: EN / ES toggle + mobile button */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={locale === "en" ? "Language switcher" : "Selector de idioma"}
              className={`relative flex items-center rounded-full border p-0.5 text-xs font-semibold ${
                scrolled
                  ? "border-[#990404]/20 bg-[#990404]/5 text-[#8F0B0B]"
                  : "border-white/30 bg-white/10 text-white"
              }`}
            >
              {(["en", "es"] as const).map((lang) => {
                const active = locale === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onLocaleChange(lang)}
                    aria-pressed={active}
                    className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors ${
                      active
                        ? scrolled
                          ? "text-white"
                          : "text-[#8F0B0B]"
                        : scrolled
                          ? "text-[#8F0B0B]/75 hover:text-[#8F0B0B]"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="locale-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          scrolled ? "bg-[#AA1313]" : "bg-white"
                        }`}
                      />
                    )}
                    {lang}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors md:hidden ${
                scrolled
                  ? "border-[#990404]/20 bg-[#990404]/5 text-[#8F0B0B]"
                  : "border-white/30 bg-white/10 text-white"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="surface-paper mt-2 overflow-hidden rounded-3xl border border-[#990404]/15 bg-[#FAF8F5] p-4 shadow-2xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {links.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-[#580B0B] transition-colors hover:bg-[#AA1313]/10 hover:text-[#AA1313]"
                    >
                      <span className="font-editorial text-lg">{item.label}</span>
                      <span className="text-xs font-semibold tracking-widest text-[#8F0B0B]/60">
                        {item.num}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
