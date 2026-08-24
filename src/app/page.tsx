"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { TechArsenal } from "@/components/ui/TechArsenal";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { StatCounter } from "@/components/ui/StatCounter";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

// Dynamically import Three.js components to keep SSR clean & performant
const HeroCanvas = dynamic(
  () => import("@/components/3d/HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

const RotatingArticleCarousel = dynamic(
  () => import("@/components/3d/RotatingArticleCarousel").then((mod) => mod.RotatingArticleCarousel),
  { ssr: false }
);

export default function HomePage() {
  const topProjects = PROJECTS.slice(0, 3);

  return (
    <div className="w-full space-y-24 sm:space-y-32 pb-16 overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#27272A]/50">
        <HeroCanvas />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#27272A] bg-[#0A0A0A]/80 backdrop-blur-md">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span className="font-mono text-xs text-[#39FF6A] uppercase tracking-widest font-bold">
              Available for New Projects
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[1.05]">
            It&apos;s Chris — <span className="text-[#1E3AFF]">AI Web</span> &amp; Digital Product Builder.
          </h1>

          {/* Subtitle */}
          <p className="font-mono text-base sm:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Turning founders&apos; ideas into scalable, conversion-focused products with high-impact digital experiences and automated AI systems.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <MagneticButton
              href="https://wa.me/2349053896589?text=Hi%20Chris,%20I'm%20interested%20in%20building%20a%20project%20with%20you!"
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
            >
              <span className="flex items-center gap-2">
                Start a Project
                <AsteriskIcon size={14} color="#0A0A0A" />
              </span>
            </MagneticButton>

            <MagneticButton href="/projects" variant="outline">
              Explore Projects
            </MagneticButton>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-16 border-t border-[#27272A]/50 text-left">
            <StatCounter value="2,400+" label="Suppliers Onboarded" />
            <StatCounter value="100k+" label="SQL Queries Run" />
            <StatCounter value="28%" label="Fuel Efficiency" />
            <StatCounter value="99.9%" label="System Uptime" />
          </div>
        </div>
      </section>

      {/* SECTION 2: MARQUEE STRIP */}
      <section className="w-full">
        <MarqueeStrip />
      </section>

      {/* SECTION 3: TOP PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#27272A]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
              <AsteriskIcon size={14} color="#1E3AFF" />
              <span>Selected Engineering</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
              Top Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
          >
            <span>View All Projects</span>
            <AsteriskIcon size={14} color="currentColor" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="text-center pt-6">
          <MagneticButton href="/projects" variant="primary">
            Show More Projects
          </MagneticButton>
        </div>
      </section>

      {/* SECTION 4: ABOUT ME PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#27272A] bg-[#0A0A0A] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center hover:border-[#1E3AFF] transition-colors relative overflow-hidden">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
              <AsteriskIcon size={14} color="#39FF6A" spin />
              <span>About Chris</span>
            </div>

            <blockquote className="font-display font-black text-2xl sm:text-4xl text-white leading-tight uppercase">
              &ldquo;I bridge the gap between an idea and a working product. I don&apos;t just design interfaces — I build things that are fast, functional, and built to make money for the people who hire me.&rdquo;
            </blockquote>

            <p className="font-mono text-sm text-zinc-400 leading-relaxed max-w-2xl">
              Based in Nigeria, working with ambitious founders worldwide to ship high-converting web applications, mobile platforms, and automated AI pipelines.
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
              >
                <span>Read Full Bio &amp; Story</span>
                <AsteriskIcon size={14} color="currentColor" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 border border-[#27272A] bg-[#0A0A0A] text-center space-y-4">
            <div className="w-32 h-32 rounded-full border-2 border-[#39FF6A] bg-[#1E3AFF]/20 flex items-center justify-center text-4xl font-display font-black text-white shadow-[0_0_20px_rgba(57,255,106,0.3)]">
              CB
            </div>
            <div>
              <h4 className="font-display font-bold text-lg text-white uppercase">Chris</h4>
              <p className="font-mono text-xs text-[#1E3AFF] uppercase">Full-Stack &amp; AI Builder</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TECH ARSENAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="pb-4 border-b border-[#27272A]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>Capability Breakdown</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
            Tech Arsenal
          </h2>
        </div>

        <TechArsenal />
      </section>

      {/* SECTION 6: FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
            Common Questions
          </h2>
        </div>

        <FAQAccordion />
      </section>

      {/* SECTION 7: ARTICLES PREVIEW (3D CAROUSEL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#27272A]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
              <AsteriskIcon size={14} color="#1E3AFF" />
              <span>Insights &amp; Engineering</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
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
    </div>
  );
}
