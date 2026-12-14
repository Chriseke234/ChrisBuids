import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found | ChrisBuilds" };
  }

  return {
    title: `${project.title} | ChrisBuilds`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const desktopScreenshot =
    project.screenshots.find((s) => s.type === "desktop") || project.screenshots[0];
  const mobileScreenshot =
    project.screenshots.find((s) => s.type === "mobile") || project.screenshots[1];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
      {/* Back Link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-sans text-sm font-medium text-zinc-400 hover:text-[#39FF6A] transition-colors duration-150"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* 1. HERO SECTION */}
      <header className="space-y-7 border-b border-white/[0.08] pb-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-medium text-zinc-200 px-3 py-1 rounded-md bg-white/[0.05] border border-white/[0.08]">
              {project.category}
            </span>
            {project.statusTag && (
              <span className="text-xs font-mono font-medium text-[#39FF6A] px-2.5 py-1 rounded-md bg-[#39FF6A]/10 border border-[#39FF6A]/20">
                {project.statusTag}
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {project.year}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em]">
            {project.title}
          </h1>
          <p className="font-sans text-lg sm:text-xl text-zinc-300 max-w-[60ch] leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Hero Screenshot Frame */}
        {desktopScreenshot && (
          <div className="glass-panel p-2 sm:p-3 overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#0A0A0A]/80 border-b border-white/[0.08] rounded-t-lg text-xs font-mono text-zinc-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/75 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/75 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/75 inline-block" />
              <span className="ml-2 text-zinc-500 text-[11px] truncate">
                {project.liveUrl}
              </span>
            </div>
            <img
              src={desktopScreenshot.url}
              alt={desktopScreenshot.caption}
              className="w-full h-auto max-h-[540px] object-cover object-top"
            />
            <div className="px-3 py-2.5 bg-[#0A0A0A]/80 border-t border-white/[0.08] rounded-b-lg text-xs font-sans text-zinc-400">
              {desktopScreenshot.caption}
            </div>
          </div>
        )}

        {/* Role Note + Live CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
          <div className="glass-panel px-5 py-4 border-l-2 border-l-[#39FF6A] space-y-1 flex-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={11} color="#39FF6A" />
              <span>{project.role}</span>
            </div>
            <p className="font-sans text-sm text-zinc-300 leading-relaxed max-w-[62ch]">
              {project.roleDetail}
            </p>
          </div>

          {project.liveUrl && (
            <div className="shrink-0">
              <MagneticButton
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
              >
                <span className="flex items-center gap-2">
                  <span>Visit Live Site</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </MagneticButton>
            </div>
          )}
        </div>
      </header>

      {/* 2. WHAT IT IS (OVERVIEW) */}
      <section className="glass-panel p-7 sm:p-9 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
          <AsteriskIcon size={12} color="#39FF6A" />
          <span>What It Is</span>
        </div>
        <p className="font-sans text-base sm:text-lg text-zinc-200 leading-relaxed max-w-[68ch]">
          {project.overview}
        </p>
      </section>

      {/* 3. WHAT'S INSIDE (KEY FEATURES BREAKDOWN) */}
      {project.features && project.features.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
              <AsteriskIcon size={12} color="#39FF6A" spin />
              <span>Key Capabilities</span>
            </div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-[-0.025em]">
              What&apos;s Inside
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.features.map((feature, idx) => (
              <div
                key={feature.title}
                className="glass-panel glass-panel-hover p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <AsteriskIcon size={12} color="#39FF6A" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. PROBLEM, SOLUTION & RESULT */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* The Problem */}
          <div className="glass-panel p-7 space-y-3">
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
              01 · The Problem
            </span>
            <h3 className="font-display font-semibold text-xl text-white tracking-[-0.02em]">
              Why this needed to exist
            </h3>
            <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* The Solution */}
          <div className="glass-panel p-7 space-y-3">
            <span className="font-mono text-xs text-[#39FF6A] uppercase tracking-wider">
              02 · How It Solves It
            </span>
            <h3 className="font-display font-semibold text-xl text-white tracking-[-0.02em]">
              The experience &amp; approach
            </h3>
            <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Step-by-step flow */}
        {project.flowSteps && project.flowSteps.length > 0 && (
          <div className="space-y-5 pt-4">
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em] flex items-center gap-2">
              <AsteriskIcon size={14} color="#39FF6A" />
              <span>How It Works — Step by Step</span>
            </h3>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                project.flowSteps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
              } gap-4`}
            >
              {project.flowSteps.map((fs) => (
                <div key={fs.step} className="glass-panel p-5 space-y-2">
                  <span className="font-mono text-xl font-semibold text-[#39FF6A] tabular-nums">
                    {fs.step}
                  </span>
                  <h4 className="font-display font-semibold text-sm text-white">
                    {fs.title}
                  </h4>
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                    {fs.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* The Result */}
        <div className="glass-panel p-7 space-y-3">
          <span className="font-mono text-xs text-[#39FF6A] uppercase tracking-wider">
            03 · The Result
          </span>
          <h3 className="font-display font-semibold text-xl text-white tracking-[-0.02em]">
            What it delivers
          </h3>
          <p className="font-sans text-sm sm:text-base text-zinc-300 leading-relaxed max-w-[65ch]">
            {project.result}
          </p>
        </div>
      </section>

      {/* 5. SCREENS & PREVIEWS */}
      <section className="space-y-6 pt-6 border-t border-white/[0.08]">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-semibold text-2xl text-white tracking-[-0.025em]">
            Screens &amp; Previews
          </h2>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {project.screenshots.length} views
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {desktopScreenshot && (
            <div className="md:col-span-8 glass-panel p-3 space-y-2.5">
              <span className="block px-2 pt-1 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                Desktop View
              </span>
              <img
                src={desktopScreenshot.url}
                alt={desktopScreenshot.caption}
                loading="lazy"
                className="w-full h-auto object-cover rounded-lg border border-white/[0.08]"
              />
              <p className="font-sans text-xs text-zinc-400 px-2 pb-1">
                {desktopScreenshot.caption}
              </p>
            </div>
          )}

          {mobileScreenshot && (
            <div className="md:col-span-4 glass-panel p-3 space-y-2.5">
              <span className="block px-2 pt-1 text-[11px] font-mono text-[#39FF6A] uppercase tracking-wider">
                Mobile View
              </span>
              <img
                src={mobileScreenshot.url}
                alt={mobileScreenshot.caption}
                loading="lazy"
                className="w-full h-auto max-h-[420px] object-cover rounded-lg border border-white/[0.08] mx-auto"
              />
              <p className="font-sans text-xs text-zinc-400 px-2 pb-1">
                {mobileScreenshot.caption}
              </p>
            </div>
          )}
        </div>

        {project.screenshots[2] && (
          <div className="glass-panel p-3 space-y-2.5">
            <span className="block px-2 pt-1 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              Product Experience
            </span>
            <img
              src={project.screenshots[2].url}
              alt={project.screenshots[2].caption}
              loading="lazy"
              className="w-full h-auto max-h-[440px] object-cover rounded-lg border border-white/[0.08]"
            />
            <p className="font-sans text-xs text-zinc-400 px-2 pb-1">
              {project.screenshots[2].caption}
            </p>
          </div>
        )}
      </section>

      {/* 6. BUILT WITH (CLEAN PILL STRIP) */}
      <section className="space-y-4 pt-6 border-t border-white/[0.08]">
        <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Built With
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-300 font-mono text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
