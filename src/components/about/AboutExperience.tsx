"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

// Emil Kowalski ease-out curve for crisp, intentional motion
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

interface ObsessionItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tag: string;
  accent: "green" | "blue";
  spanClass: string;
  icon: React.ReactNode;
}

const OBSESSIONS: ObsessionItem[] = [
  {
    id: "ai",
    index: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring how AI is changing what humans can create and accomplish.",
    tag: "Intelligence Systems",
    accent: "green",
    spanClass: "md:col-span-3",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="m4.93 4.93 2.83 2.83" />
        <path d="m16.24 16.24 2.83 2.83" />
        <path d="M2 12h4" />
        <path d="M18 12h4" />
        <path d="m4.93 19.07 2.83-2.83" />
        <path d="m16.24 7.76 2.83-2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: "product",
    index: "02",
    title: "Product Building",
    description:
      "Turning ideas, problems, and possibilities into functional digital products.",
    tag: "Zero to One",
    accent: "blue",
    spanClass: "md:col-span-3",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3-8.5 4.5v9L12 21l8.5-4.5v-9L12 3Z" />
        <path d="M12 12 20.5 7.5" />
        <path d="M12 12v9" />
        <path d="M12 12 3.5 7.5" />
      </svg>
    ),
  },
  {
    id: "anime",
    index: "03",
    title: "Anime & Animation",
    description:
      "A lifelong appreciation for imaginative worlds and incredible storytelling.",
    tag: "Visual Narrative",
    accent: "green",
    spanClass: "md:col-span-2",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="14" x="3" y="5" rx="2" />
        <path d="m10 9 5 3-5 3V9Z" />
        <path d="M7 2v3" />
        <path d="M17 2v3" />
      </svg>
    ),
  },
  {
    id: "3d-cgi",
    index: "04",
    title: "3D & CGI",
    description:
      "Fascinated by the intersection of technology, imagination, and visual reality.",
    tag: "Spatial Craft",
    accent: "blue",
    spanClass: "md:col-span-2",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" />
        <ellipse cx="12" cy="12" rx="3.5" ry="9" />
      </svg>
    ),
  },
  {
    id: "emerging",
    index: "05",
    title: "Emerging Technology",
    description:
      "Always curious about what's next and what we can do with it.",
    tag: "Future Horizon",
    accent: "green",
    spanClass: "md:col-span-2",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
];

const PERSONAL_DETAILS = [
  { label: "Name", value: "Chinazo Christopher Eke" },
  { label: "Nickname", value: "Chris" },
  { label: "Age", value: "24" },
  { label: "Education", value: "Rivers State University" },
  { label: "Occupation", value: "Product Builder & Engineer" },
  { label: "Roots", value: "Small family — grew up with my elder brother" },
  {
    label: "Interests",
    value: "AI, Technology, Anime, Animation, CGI, Product Development",
    wide: true,
  },
];

export const AboutExperience: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeObsession, setActiveObsession] = useState<string | null>(null);

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  return (
    <div className="w-full overflow-x-clip">
      {/* ================================================================
          SECTION A: INTRODUCTION / HERO
         ================================================================ */}
      <section className="relative border-b border-white/[0.08] bg-grid-pattern">
        {/* Subtle animated geometric wireframe motif (creative + tech) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-8%] w-[420px] h-[420px] sm:w-[520px] sm:h-[520px] opacity-30"
        >
          <svg
            viewBox="0 0 400 400"
            fill="none"
            className={`w-full h-full ${prefersReducedMotion ? "" : "animate-spin-slow"}`}
          >
            <circle cx="200" cy="200" r="175" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="128" stroke="rgba(30,58,255,0.22)" strokeWidth="1" />
            <circle cx="200" cy="200" r="78" stroke="rgba(57,255,106,0.2)" strokeDasharray="2 6" />
            <line x1="200" y1="15" x2="200" y2="385" stroke="rgba(255,255,255,0.05)" />
            <line x1="15" y1="200" x2="385" y2="200" stroke="rgba(255,255,255,0.05)" />
            <circle cx="200" cy="72" r="3.5" fill="#39FF6A" />
            <circle cx="328" cy="200" r="3.5" fill="#1E3AFF" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Intro Copy */}
            <motion.div
              {...reveal(0)}
              className="lg:col-span-8 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel">
                <AsteriskIcon size={12} color="#39FF6A" spin />
                <span className="font-mono text-xs text-zinc-300 tracking-wide">
                  00 · Personal Journal &amp; Identity
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.035em]">
                Hey, I&apos;m Christopher.
                <span className="block text-zinc-400 mt-1">
                  But you can call me <span className="text-[#39FF6A]">Chris</span>.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-xl text-zinc-300 leading-relaxed max-w-[56ch]">
                Product builder. Engineer. Curious mind. Professional overthinker of ideas that probably need to exist.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-zinc-500">
                <span className="inline-flex items-center gap-2 text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39FF6A]" />
                  Based in Nigeria
                </span>
                <span aria-hidden="true">/</span>
                <span>Rivers State University</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">Age 24</span>
              </div>
            </motion.div>

            {/* Existing Profile Photograph — Editorial Colophon Plate */}
            <motion.div
              {...reveal(0.1)}
              className="lg:col-span-4 flex justify-start lg:justify-end"
            >
              <figure className="glass-panel p-4 w-full max-w-[300px] space-y-3.5">
                <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden border border-white/[0.08] bg-[#0A0A0A]">
                  <img
                    src="/chris-avatar.jpg"
                    alt="Chinazo Christopher Eke (Chris)"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 eased-fade-bottom pointer-events-none opacity-65" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-200">
                    <span>CHRISBUILDS</span>
                    <span className="text-[#39FF6A] tabular-nums">FIG. 01</span>
                  </div>
                </div>
                <figcaption className="flex items-center justify-between px-1 text-xs font-mono text-zinc-400">
                  <span>Chinazo Christopher Eke</span>
                  <span className="text-zinc-500">NG</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION B: MY STORY (EDITORIAL LAYOUT)
         ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-b border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky Editorial Margin / Chapter Index */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
                <AsteriskIcon size={12} color="#39FF6A" />
                <span>My Story</span>
              </div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-[-0.025em] leading-snug">
                Curiosity first. Execution always.
              </h2>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-[34ch]">
                A note on who I am beyond the stack, the code, and the shipped products.
              </p>

              <div className="hidden lg:flex flex-col gap-2.5 pt-4 border-t border-white/[0.08] font-mono text-xs text-zinc-500">
                <span className="text-zinc-300">01 · The Curiosity</span>
                <span>02 · Beyond Code</span>
                <span>03 · The Mindset</span>
              </div>
            </div>
          </aside>

          {/* Editorial Narrative Column */}
          <article className="lg:col-span-8 space-y-10 max-w-[64ch]">
            {/* Lead Paragraph */}
            <motion.p
              {...reveal(0)}
              className="font-display font-medium text-xl sm:text-2xl text-white leading-[1.45] tracking-[-0.015em]"
            >
              I&apos;m a 24-year-old product builder, engineer, and curious mind with an unhealthy fascination for technology, creativity, and the possibilities of what we can build.
            </motion.p>

            {/* Chapter 01 */}
            <motion.div {...reveal(0.05)} className="space-y-5 font-sans text-base sm:text-[1.0625rem] text-zinc-300 leading-[1.75]">
              <p>
                My name is <span className="text-white font-medium">Chinazo Christopher Eke</span>, and I studied at{" "}
                <span className="text-white font-medium">Rivers State University</span>. Growing up in a small family alongside my elder brother, I&apos;ve always been fascinated by how things work, how ideas come to life, and how technology can be used to solve real problems.
              </p>

              <p>
                I&apos;m deeply in love with technology, especially{" "}
                <span className="text-white font-medium">artificial intelligence</span> and the incredible pace at which the digital world continues to evolve. There&apos;s something fascinating about watching an idea that once seemed impossible become something people can actually use. And honestly, I love being part of that process.
              </p>
            </motion.div>

            {/* Editorial Pull-Quote Beat */}
            <motion.blockquote
              {...reveal(0.08)}
              className="pl-5 sm:pl-6 border-l-2 border-[#39FF6A] py-1"
            >
              <p className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em] leading-snug">
                &ldquo;But there&apos;s another side of me that goes beyond code, software, and product development.&rdquo;
              </p>
            </motion.blockquote>

            {/* Chapter 02 */}
            <motion.div {...reveal(0.1)} className="space-y-5 font-sans text-base sm:text-[1.0625rem] text-zinc-300 leading-[1.75]">
              <p>
                I&apos;m a massive <span className="text-white font-medium">animation enthusiast</span>. Anime, 3D animation, CGI, futuristic visuals, motion graphics, and pretty much anything that pushes the boundaries of visual storytelling have always caught my attention.
              </p>

              <p>
                I love building things. I love experimenting, exploring unfamiliar technologies, taking things apart, figuring out how they work, and finding better ways to bring ideas to life.
              </p>

              <p>
                I&apos;m not someone who believes in having everything figured out. I&apos;m still learning, still experimenting, still making mistakes, and still discovering what I&apos;m capable of.
              </p>
            </motion.div>

            {/* Chapter 03 — ChrisBuilds Beat */}
            <motion.div
              {...reveal(0.12)}
              className="glass-panel p-6 sm:p-8 space-y-4"
            >
              <p className="font-mono text-xs text-[#39FF6A] uppercase tracking-wider">
                Why ChrisBuilds Exists
              </p>
              <p className="font-display font-semibold text-lg sm:text-xl text-white tracking-[-0.02em]">
                ChrisBuilds is an extension of that mindset.
              </p>
              <p className="font-sans text-base text-zinc-300 leading-relaxed">
                It&apos;s where my curiosity meets execution. A space where I turn ideas into digital experiences, build useful products, explore emerging technologies, and challenge myself to create things that matter.
              </p>
              <p className="font-sans text-sm text-zinc-400 pt-2 border-t border-white/[0.08]">
                There&apos;s still so much to explore, so much to learn, and so much to build.{" "}
                <span className="text-white font-medium">And I&apos;m just getting started.</span>
              </p>
            </motion.div>
          </article>
        </div>
      </section>

      {/* ================================================================
          SECTION C: THINGS I'M OBSESSED WITH (5 INTERACTIVE CARDS)
         ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-b border-white/[0.08] space-y-12">
        <motion.div
          {...reveal(0)}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" spin />
              <span>Obsessions &amp; Rabbit Holes</span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Things I&apos;m Obsessed With
            </h2>
          </div>
          <p className="font-sans text-sm text-zinc-400 max-w-[40ch] leading-relaxed">
            The five intersections that fuel how I think, design, and build.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {OBSESSIONS.map((item, idx) => {
            const isSelected = activeObsession === item.id;
            const accentHex = item.accent === "green" ? "#39FF6A" : "#1E3AFF";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() =>
                  setActiveObsession(isSelected ? null : item.id)
                }
                {...reveal(idx * 0.05)}
                className={`${item.spanClass} text-left glass-panel glass-panel-hover p-6 sm:p-7 flex flex-col justify-between gap-6 relative overflow-hidden group cursor-pointer active:scale-[0.98] ${
                  isSelected ? "border-[#39FF6A]/50 bg-white/[0.04]" : ""
                }`}
              >
                {/* Top row: index + icon */}
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06]">
                      {item.tag}
                    </span>
                  </div>

                  <div
                    className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.03] transition-colors duration-200"
                    style={{ color: isSelected ? "#39FF6A" : accentHex }}
                  >
                    {item.icon}
                  </div>
                </div>

                {/* Title & description */}
                <div className="space-y-2">
                  <h3 className="font-display font-semibold text-xl text-white tracking-[-0.02em] group-hover:text-[#39FF6A] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-[46ch]">
                    {item.description}
                  </p>
                </div>

                {/* Subtle bottom hairline indicator */}
                <div className="w-full h-px bg-white/[0.06] relative overflow-hidden">
                  <div
                    className={`h-full transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] origin-left ${
                      isSelected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    style={{ backgroundColor: accentHex }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ================================================================
          SECTION D: HOW I THINK ("I'm wired to explore.")
         ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-b border-white/[0.08]">
        <motion.div
          {...reveal(0)}
          className="relative rounded-2xl border border-white/[0.09] bg-[#0D0D10] bg-grid-pattern-blue p-8 sm:p-14 lg:p-16 overflow-hidden"
        >
          {/* Blueprint corner markers */}
          <span aria-hidden="true" className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#39FF6A]/60" />
          <span aria-hidden="true" className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#39FF6A]/60" />
          <span aria-hidden="true" className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#39FF6A]/60" />
          <span aria-hidden="true" className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#39FF6A]/60" />

          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" />
              <span>How I Think</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-[-0.03em] leading-[1.1]">
              I&apos;m wired to explore.
            </h2>

            <p className="font-sans text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-[54ch]">
              I don&apos;t always need to know how something works before becoming interested in it. Sometimes, curiosity comes first, and figuring things out becomes the adventure.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          SECTION E: PERSONAL DETAILS (EDITORIAL COLOPHON — NOT A RÉSUMÉ)
         ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 border-b border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div {...reveal(0)} className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" />
              <span>Field Notes</span>
            </div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-[-0.025em]">
              The Quick Profile
            </h2>
            <p className="font-sans text-sm text-zinc-400 leading-relaxed max-w-[34ch]">
              Not a résumé — just the essentials of who&apos;s behind the screen.
            </p>
          </motion.div>

          <motion.dl
            {...reveal(0.06)}
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {PERSONAL_DETAILS.map((detail) => (
              <div
                key={detail.label}
                className={`glass-panel p-5 space-y-1.5 ${
                  detail.wide ? "sm:col-span-2" : ""
                }`}
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {detail.label}
                </dt>
                <dd className="font-display font-medium text-base text-white tabular-nums">
                  {detail.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ================================================================
          SECTION F: CLOSING STATEMENT + COMPACT CONTACT STRIP
         ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <motion.div
          {...reveal(0)}
          className="glass-panel p-8 sm:p-14 text-center space-y-8 relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" spin />
            <span>What&apos;s Next</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.25rem] text-white tracking-[-0.03em] leading-[1.1] max-w-3xl mx-auto">
            Still curious. Still building.{" "}
            <span className="text-[#39FF6A]">Just getting started.</span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <MagneticButton href="/projects" variant="whatsapp">
              <span className="flex items-center gap-2">
                <span>Explore My Projects</span>
                <span aria-hidden="true">→</span>
              </span>
            </MagneticButton>

            <Link
              href="/#start-project"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white/[0.03] text-zinc-200 border border-white/[0.12] font-sans text-sm font-medium hover:bg-white/[0.07] hover:border-white/[0.24] hover:text-white active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150"
            >
              Start a Conversation
            </Link>
          </div>

          {/* Compact, understated contact strip */}
          <div className="pt-8 mt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-sans text-zinc-400">
            <a
              href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#39FF6A] transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              href="mailto:ekechristopher56@gmail.com"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>ekechristopher56@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/christopher-eke-70373027b"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#39FF6A] transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="https://instagram.com/chri_sbuilds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-150"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@chri_sbuilds</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
