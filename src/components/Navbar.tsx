import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { UI_COPY, type Locale } from "../data/portfolio";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

const SECTION_IDS = ["about", "journey", "projects", "contact"] as const;

/**
 * Flat, full-bleed architectural editorial navbar.
 * Zero rounded pills, zero decorative border lines.
 */
export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 72);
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
    { href: "#about", id: "about", label: copy.about },
    { href: "#journey", id: "journey", label: copy.journey },
    { href: "#projects", id: "projects", label: copy.projects },
    { href: "#contact", id: "contact", label: copy.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "surface-paper bg-[#FAF8F5]/95 shadow-[0_10px_30px_-20px_rgba(79,6,6,0.22)] backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      {/* Subtle 2px reading progress bar at the very top edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`h-[2px] origin-left ${
          scrolled ? "bg-[#AA1313]" : "bg-white/85"
        }`}
      />

      <nav
        aria-label={locale === "en" ? "Primary navigation" : "Navegación principal"}
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14"
      >
        {/* Editorial wordmark */}
        <a
          href="#top"
          className={`flex items-baseline gap-1.5 transition-colors ${
            scrolled ? "text-[#990404]" : "text-white"
          }`}
        >
          <span className="font-editorial text-xl font-bold tracking-tight sm:text-[1.35rem]">
            Juliana
          </span>
          <span className="font-editorial italic text-xl font-normal sm:text-[1.35rem]">
            Jimenez
          </span>
        </a>

        {/* Clean typographic navigation links (no pills, no icons) */}
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`relative py-1 text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                    scrolled
                      ? isActive
                        ? "text-[#AA1313]"
                        : "text-[#590A0A]/80 hover:text-[#AA1313]"
                      : isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] ${
                        scrolled ? "bg-[#AA1313]" : "bg-white"
                      }`}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Minimalist typographic EN / ES switch + mobile menu button */}
        <div className="flex items-center gap-5">
          <div
            role="group"
            aria-label={locale === "en" ? "Language switcher" : "Selector de idioma"}
            className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer pb-0.5 transition-all ${
                locale === "en"
                  ? scrolled
                    ? "text-[#AA1313] underline underline-offset-4 decoration-2"
                    : "text-white underline underline-offset-4 decoration-2"
                  : scrolled
                    ? "text-[#590A0A]/45 hover:text-[#590A0A]"
                    : "text-white/55 hover:text-white"
              }`}
            >
              EN
            </button>
            <span
              aria-hidden="true"
              className={scrolled ? "text-[#590A0A]/30" : "text-white/35"}
            >
              /
            </span>
            <button
              type="button"
              onClick={() => onLocaleChange("es")}
              aria-pressed={locale === "es"}
              className={`cursor-pointer pb-0.5 transition-all ${
                locale === "es"
                  ? scrolled
                    ? "text-[#AA1313] underline underline-offset-4 decoration-2"
                    : "text-white underline underline-offset-4 decoration-2"
                  : scrolled
                    ? "text-[#590A0A]/45 hover:text-[#590A0A]"
                    : "text-white/55 hover:text-white"
              }`}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors md:hidden ${
              scrolled ? "text-[#8F0B0B]" : "text-white"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Flat full-bleed mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="surface-paper overflow-hidden bg-[#FAF8F5] shadow-xl md:hidden"
          >
            <ul className="flex flex-col px-6 py-6">
              {links.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-editorial block py-3 text-2xl font-medium text-[#8F0B0B] transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
