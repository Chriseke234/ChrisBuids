"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { TechArsenal } from "@/components/ui/TechArsenal";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WhatIBuild } from "@/components/ui/WhatIBuild";
import { HowIWork } from "@/components/ui/HowIWork";
import { WhyChrisBuilds } from "@/components/ui/WhyChrisBuilds";
import { ProjectBriefForm } from "@/components/ui/ProjectBriefForm";

// Dynamically import Three.js components to keep SSR clean & performant
const HeroCanvas = dynamic(
  () => import("@/components/3d/HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

const RotatingArticleCarousel = dynamic(
  () => import("@/components/3d/RotatingArticleCarousel").then((mod) => mod.RotatingArticleCarousel),
  { ssr: false }
);

const ROTATING_WORDS = [
  "Websites",
  "AI Products",
  "SaaS Platforms",
  "Business Systems",
];

// Emil Kowalski ease-out curve for crisp, responsive UI transitions
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function HomePage() {
  const topProjects = PROJECTS.slice(0, 3);
  const [wordIndex, setWordIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="w-full space-y-24 sm:space-y-32 pb-16 overflow-x-clip">
      {/* SECTION 1: HERO (svh prevents mobile URL-bar layout shift) */}
      <section className="relative min-h-[86svh] flex items-center justify-center pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] bg-grid-pattern">
        <HeroCanvas />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-7">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF6A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39FF6A]" />
            </span>
            <span className="font-mono text-xs text-zinc-200 tracking-wide">
              Available for new product engineering
            </span>
          </div>

          {/* Headline with blur-masked rotating words */}
          <h1
            className="font-display font-semibold text-4xl sm:text-6xl lg:text-[4.25rem] tracking-[-0.035em] text-white leading-[1.08]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="block">I turn ideas into working</span>
            <span className="inline-flex justify-center relative min-w-[260px] sm:min-w-[440px] h-[1.22em] overflow-hidden align-bottom mt-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -18, filter: "blur(4px)" }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="text-[#39FF6A] whitespace-nowrap"
                >
                  {ROTATING_WORDS[wordIndex]}.
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Readable 65ch Subhead */}
          <p className="font-sans text-base sm:text-lg text-zinc-400 max-w-[60ch] mx-auto leading-relaxed">
            AI Web &amp; Digital Product Builder — helping founders go from concept to launch with modern architecture, AI integration, and interfaces people actually trust.
          </p>

          {/* Dominant CTA Pair */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3 z-20 relative">
            <MagneticButton href="#start-project" variant="whatsapp">
              <span className="flex items-center gap-2">
                <span>Start a Project</span>
                <AsteriskIcon size={14} color="#0A0A0A" />
              </span>
            </MagneticButton>

            <MagneticButton href="#top-projects" variant="outline">
              See the Work
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* SECTION 2: MARQUEE STRIP */}
      <section className="w-full">
        <MarqueeStrip />
      </section>

      {/* SECTION 3: TOP PROJECTS */}
      <section id="top-projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Top Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium text-zinc-300 hover:text-[#39FF6A] transition-colors duration-200"
          >
            <span>View all case studies</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {topProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="text-center pt-2">
          <MagneticButton href="/projects" variant="primary">
            Show More Projects
          </MagneticButton>
        </div>
      </section>

      {/* SECTION 4: WHAT I BUILD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <WhatIBuild />
      </section>

      {/* SECTION 5: HOW I WORK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HowIWork />
      </section>

      {/* SECTION 6: WHY CHRISBUILDS? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-grid-pattern-blue py-10 rounded-2xl border border-white/[0.05]">
        <WhyChrisBuilds />
      </section>

      {/* SECTION 7: ABOUT ME PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel glass-panel-hover p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" spin />
              <span>About Chris</span>
            </div>

            <blockquote className="font-display font-semibold text-2xl sm:text-3xl lg:text-[2.125rem] text-white leading-[1.2] tracking-[-0.025em]">
              &ldquo;I bridge the gap between an idea and a working product. I don&apos;t just design interfaces — I build things that are fast, functional, and built to make money for the people who hire me.&rdquo;
            </blockquote>

            <p className="font-sans text-base text-zinc-400 leading-relaxed max-w-[62ch]">
              Based in Nigeria, working with ambitious founders worldwide to ship high-converting web applications, mobile platforms, and automated AI pipelines.
            </p>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[#39FF6A] hover:text-white transition-colors duration-200"
              >
                <span>Read full bio &amp; positioning</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-7 rounded-xl bg-white/[0.02] border border-white/[0.08] text-center space-y-4">
            <div className="w-32 h-32 shrink-0 rounded-full ring-1 ring-white/15 overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.5)] relative bg-[#0A0A0A]">
              <img
                src="/chris-avatar.jpg"
                alt="Chris — AI Web & Digital Product Builder"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-semibold text-lg text-white tracking-[-0.02em]">
                Chris Eke
              </h4>
              <p className="font-mono text-xs text-zinc-400">
                AI Web &amp; Digital Product Builder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TECH ARSENAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="pb-5 border-b border-white/[0.08] space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" />
            <span>Capability Breakdown</span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
            Tech Arsenal
          </h2>
        </div>

        <TechArsenal />
      </section>

      {/* SECTION 9: FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" spin />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
            Common Questions
          </h2>
        </div>

        <FAQAccordion />
      </section>

      {/* SECTION 10: ARTICLES PREVIEW (3D CAROUSEL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" />
              <span>Insights &amp; Engineering</span>
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
              Articles &amp; Writings
            </h2>
          </div>

          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm font-sans font-medium text-zinc-300 hover:text-[#39FF6A] transition-colors duration-200"
          >
            <span>Browse all articles</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <RotatingArticleCarousel />
      </section>

      {/* SECTION 11: CONTACT PROJECT BRIEF FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <ProjectBriefForm />
      </section>
    </div>
  );
}
