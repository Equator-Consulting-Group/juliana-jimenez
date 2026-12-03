import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import { CONTACT_INFO, UI_COPY, type Locale } from "../data/portfolio";

interface ContactSectionProps {
  locale: Locale;
}

/**
 * Pure Page 11 Epilogue: Full-bleed Loyola portrait paired with
 * signature #AA1313 crimson canvas. Zero SaaS form boxes, zero pills.
 */
export function ContactSection({ locale }: ContactSectionProps) {
  const copy = UI_COPY[locale].contact;
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    }
  };

  return (
    <section
      id="contact"
      className="anchor-section surface-crimson relative overflow-hidden bg-[#AA1313] text-white"
    >
      <div className="grid min-h-[760px] lg:grid-cols-12">
        {/* Left: Uncluttered full-bleed Loyola portrait */}
        <div className="relative min-h-[460px] overflow-hidden bg-[#280404] lg:col-span-5 lg:min-h-full">
          <img
            src="/images/juliana-loyola.webp"
            width={927}
            height={1400}
            alt="Juliana Jimenez standing outside Marquette Hall at Loyola University New Orleans"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Right: Pure Crimson Editorial Epilogue */}
        <div className="relative flex flex-col justify-center bg-[#AA1313] px-6 py-16 sm:px-12 sm:py-24 lg:col-span-7 lg:px-16 xl:px-24">
          <div
            aria-hidden="true"
            className="halftone-subtle pointer-events-none absolute inset-0 opacity-30"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="relative z-10 max-w-xl"
          >
            <h2 className="font-sans-ui italic text-[clamp(2.8rem,6vw,4.8rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              {copy.heading}
            </h2>

            <p className="font-editorial italic mt-6 text-2xl font-medium text-white/95 sm:text-[1.65rem]">
              {copy.tagline}
            </p>

            <div className="font-editorial italic mt-7 space-y-5 text-lg leading-[1.72] text-white/92 sm:text-[1.16rem]">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
              <p className="font-semibold text-white">{copy.p3}</p>
            </div>

            {/* Direct Editorial Contact Typography (zero boxed cards) */}
            <div className="mt-12 space-y-7">
              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-white/75 uppercase">
                  {copy.emailLabel}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="editorial-link text-xl font-semibold tracking-tight text-white sm:text-2xl"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-white/70 uppercase transition-colors hover:text-white"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{copy.copiedHint}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.copyHint}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold tracking-[0.2em] text-white/75 uppercase">
                  {copy.phoneLabel}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="editorial-link text-xl font-semibold tracking-tight text-white sm:text-2xl"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, "phone")}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-white/70 uppercase transition-colors hover:text-white"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{copy.copiedHint}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copy.copyHint}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-2.5 text-lg font-bold tracking-wide text-white"
                >
                  <SocialIcon platform="linkedin" className="h-5 w-5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
