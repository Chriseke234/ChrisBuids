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

export default function HomePage() {
  const topProjects = PROJECTS.slice(0, 3);
  const [wordIndex, setWordIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="w-full space-y-24 sm:space-y-32 pb-16 overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#27272A]/50 bg-grid-pattern">
        <HeroCanvas />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-panel">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span className="font-mono text-xs text-[#39FF6A] uppercase tracking-widest font-bold">
              Available for New Product Engineering
            </span>
          </div>

          {/* Upgraded Headline with Rotating Words */}
          <h1
            className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[1.05]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            I turn ideas into working{" "}
            <span className="inline-block relative min-w-[280px] sm:min-w-[420px] text-left align-bottom h-[1.15em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -35 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute left-0 text-[#1E3AFF] underline decoration-[#39FF6A] underline-offset-8"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Upgraded Subhead */}
          <p className="font-mono text-base sm:text-xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            AI Web &amp; Digital Product Builder — helping founders go from concept to launch with modern architecture, AI integration, and interfaces people actually trust.
          </p>

          {/* Upgraded CTA Pair */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 z-20 relative">
            <MagneticButton href="#start-project" variant="whatsapp">
              <span className="flex items-center gap-2">
                Start a Project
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

      {/* SECTION 3: TOP PROJECTS (WITH SCREENSHOT FRAMES) */}
      <section id="top-projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#27272A]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
              <AsteriskIcon size={14} color="#1E3AFF" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              Top Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
          >
            <span>View All Case Studies</span>
            <AsteriskIcon size={14} color="currentColor" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="text-center pt-4">
          <MagneticButton href="/projects" variant="primary">
            Explore All Case Studies
          </MagneticButton>
        </div>
      </section>

      {/* NEW SECTION 4: WHAT I BUILD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <WhatIBuild />
      </section>

      {/* NEW SECTION 5: HOW I WORK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HowIWork />
      </section>

      {/* NEW SECTION 6: WHY CHRISBUILDS? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-grid-pattern-blue py-8 rounded">
        <WhyChrisBuilds />
      </section>

      {/* SECTION 7: ABOUT ME PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center hover:border-[#1E3AFF] transition-colors relative overflow-hidden">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
              <AsteriskIcon size={14} color="#39FF6A" spin />
              <span>About Chris</span>
            </div>

            <blockquote className="font-display font-black text-2xl sm:text-4xl text-white leading-tight uppercase">
              &ldquo;I bridge the gap between an idea and a working product. I don&apos;t just design interfaces — I build things that are fast, functional, and built to make money for the people who hire me.&rdquo;
            </blockquote>

            <p className="font-mono text-sm text-zinc-300 leading-relaxed max-w-2xl">
              Based in Nigeria, working with ambitious founders worldwide to ship high-converting web applications, mobile platforms, and automated AI pipelines.
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
              >
                <span>Read Full Bio &amp; Positioning</span>
                <AsteriskIcon size={14} color="currentColor" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 glass-panel text-center space-y-4">
            <div className="w-36 h-36 rounded-full border-2 border-[#39FF6A] overflow-hidden shadow-[0_0_20px_rgba(57,255,106,0.3)] relative bg-[#0A0A0A]">
              <img
                src="/chris-avatar.jpg"
                alt="Chris — AI Web & Digital Product Builder"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white uppercase">Chris</h4>
              <p className="font-mono text-xs text-[#1E3AFF] uppercase">AI Web &amp; Digital Product Builder</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TECH ARSENAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="pb-4 border-b border-[#27272A]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>Capability Breakdown</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Tech Arsenal
          </h2>
        </div>

        <TechArsenal />
      </section>

      {/* SECTION 9: FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            Common Questions
          </h2>
        </div>

        <FAQAccordion />
      </section>

      {/* SECTION 10: ARTICLES PREVIEW (3D CAROUSEL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#27272A]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
              <AsteriskIcon size={14} color="#1E3AFF" />
              <span>Insights &amp; Engineering</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              Articles &amp; Writings
            </h2>
          </div>

          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
          >
            <span>Browse All Articles</span>
            <AsteriskIcon size={14} color="currentColor" />
          </Link>
        </div>

        <RotatingArticleCarousel />
      </section>

      {/* UPGRADED SECTION 11: CONTACT PROJECT BRIEF FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ProjectBriefForm />
      </section>
    </div>
  );
}
