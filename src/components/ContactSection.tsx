import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import { CONTACT_INFO, UI_COPY, type Locale } from "../data/portfolio";

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const copy = UI_COPY[locale].contact;
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);
  const [note, setNote] = useState("");

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback if clipboard API is restricted
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    }
  };

  const activeTopic = copy.topics[selectedTopicIndex] ?? copy.topics[0];
  const mailtoSubject = encodeURIComponent(
    `${activeTopic} · ${CONTACT_INFO.name}`
  );
  const mailtoBody = encodeURIComponent(
    note.trim()
      ? `${locale === "en" ? "Hi Juliana," : "Hola Juliana,"}\n\n${note.trim()}\n`
      : locale === "en"
        ? `Hi Juliana,\n\nI just saw your portfolio and would love to connect regarding ${activeTopic.toLowerCase()}.\n`
        : `Hola Juliana,\n\nAcabo de ver tu portafolio y me encantaría conversar sobre ${activeTopic.toLowerCase()}.\n`
  );
  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <section
      id="contact"
      className="anchor-section surface-crimson relative overflow-hidden bg-[#AA1313] text-white"
    >
      <div className="grid min-h-[780px] lg:grid-cols-12">
        {/* Left: Full-bleed Loyola Portrait echoing Page 11 */}
        <div className="relative min-h-[440px] overflow-hidden bg-[#2D0404] lg:col-span-5 lg:min-h-full">
          <img
            src="/images/juliana-loyola.webp"
            width={927}
            height={1400}
            alt="Juliana Jimenez standing outside Marquette Hall at Loyola University New Orleans"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D0404]/75 via-transparent to-transparent"
          />
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#2D0404]/70 px-4 py-3 text-xs font-medium text-white backdrop-blur-md">
            <span>{copy.campusCaption}</span>
          </div>
        </div>

        {/* Right: Signature Crimson Interactive Contact Studio */}
        <div className="relative flex flex-col justify-center bg-[#AA1313] px-5 py-16 sm:px-10 sm:py-20 lg:col-span-7 lg:px-14 xl:px-20">
          <div
            aria-hidden="true"
            className="halftone-subtle pointer-events-none absolute inset-0 opacity-35"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-2xl"
          >
            <p className="text-xs font-bold tracking-[0.24em] text-white/80 uppercase">
              {copy.kicker}
            </p>

            <h2 className="font-sans-ui italic mt-3 text-[clamp(2.5rem,5.5vw,4.3rem)] font-extrabold leading-[1.02] tracking-tight text-white">
              {copy.heading}
            </h2>

            <p className="font-editorial italic mt-4 text-xl font-medium text-white/95 sm:text-2xl">
              {copy.tagline}
            </p>

            <div className="font-editorial italic mt-6 space-y-4 text-base leading-relaxed text-white/90 sm:text-[1.08rem]">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
              <p className="font-semibold text-white">{copy.p3}</p>
            </div>

            {/* Direct Contact Row with One-Click Copy */}
            <div className="mt-9 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#8F0B0B]/70 px-4 py-3.5 backdrop-blur-sm">
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-white/75 uppercase">
                    <Mail className="h-3.5 w-3.5" />
                    <span>{copy.emailLabel}</span>
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 block truncate text-sm font-bold text-white underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#8F0B0B] transition-transform hover:scale-105"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#8F0B0B]/70 px-4 py-3.5 backdrop-blur-sm">
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-white/75 uppercase">
                    <Phone className="h-3.5 w-3.5" />
                    <span>{copy.phoneLabel}</span>
                  </span>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1 block truncate text-sm font-bold text-white underline-offset-4 hover:underline"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, "phone")}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#8F0B0B] transition-transform hover:scale-105"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copy.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive Collaboration Note Builder */}
            <div className="mt-7 rounded-3xl border border-white/25 bg-[#870A0A]/80 p-5 backdrop-blur-sm sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-editorial text-lg font-bold text-white">
                  {copy.composerTitle}
                </h3>
                <span className="text-xs text-white/75">
                  {copy.composerSubtitle}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {copy.topics.map((topic, idx) => {
                  const active = idx === selectedTopicIndex;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopicIndex(idx)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-white bg-white text-[#8F0B0B]"
                          : "border-white/30 bg-white/10 text-white hover:border-white/70"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-note" className="sr-only">
                  {copy.notePlaceholder}
                </label>
                <input
                  id="contact-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={copy.notePlaceholder}
                  className="w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/65 focus:border-white focus:bg-white/15 focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#8F0B0B] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{copy.sendDraft}</span>
                </a>

                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/20"
                >
                  <SocialIcon platform="linkedin" className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
