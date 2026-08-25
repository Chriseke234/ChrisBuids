import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, ProjectScreenshot } from "@/data/projects";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const desktopScreenshot = project.screenshots.find((s) => s.type === "desktop") || project.screenshots[0];
  const mobileScreenshot = project.screenshots.find((s) => s.type === "mobile") || project.screenshots[1];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Back Link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-[#39FF6A] transition-colors"
        >
          ← Back to Projects
        </Link>
      </div>

      {/* 1. HERO SECTION */}
      <div className="space-y-8 border-b border-[#27272A] pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono font-bold text-[#1E3AFF] uppercase tracking-widest px-3 py-1 bg-[#1E3AFF]/10 border border-[#1E3AFF]/30">
            {project.category}
          </span>
          <span className="text-xs font-mono text-zinc-500 font-bold">YEAR: {project.year}</span>
        </div>

        <div>
          <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight mb-2">
            {project.title}
          </h1>
          <p className="font-display text-xl sm:text-2xl text-[#39FF6A] uppercase font-bold">
            {project.subtitle}
          </p>
        </div>

        {/* Hero Screenshot Frame */}
        {desktopScreenshot && (
          <div className="glass-panel p-2 sm:p-4 rounded border border-[#27272A] relative overflow-hidden group">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#0A0A0A] border-b border-[#27272A] text-xs font-mono text-zinc-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
              <span className="ml-2 text-zinc-500 text-[10px] truncate">{project.liveUrl}</span>
            </div>
            <img
              src={desktopScreenshot.url}
              alt={desktopScreenshot.caption}
              className="w-full h-auto max-h-[520px] object-cover rounded-b"
            />
            <div className="p-3 bg-[#0A0A0A]/90 border-t border-[#27272A] text-xs font-mono text-zinc-400">
              {desktopScreenshot.caption}
            </div>
          </div>
        )}

        {/* My Role Callout */}
        <div className="glass-panel p-6 border-l-4 border-l-[#39FF6A] border-[#27272A] space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest font-bold">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>My Role: {project.role}</span>
          </div>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">
            {project.roleDetail}
          </p>
        </div>

        {/* Live Site CTA */}
        {project.liveUrl && (
          <div className="pt-2">
            <MagneticButton href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="whatsapp">
              <span className="flex items-center gap-2">
                Visit Live Deployment
                <AsteriskIcon size={14} color="#0A0A0A" />
              </span>
            </MagneticButton>
          </div>
        )}
      </div>

      {/* 2. OVERVIEW SECTION */}
      <div className="glass-panel p-8 border border-[#27272A] space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest font-bold">
          <AsteriskIcon size={14} color="#1E3AFF" />
          <span>Product Overview</span>
        </div>
        <p className="font-mono text-base text-zinc-200 leading-relaxed">
          {project.overview}
        </p>
      </div>

      {/* 3. PROBLEM & SOLUTION & OUTCOME */}
      <div className="space-y-12">
        {/* The Problem */}
        <div className="glass-panel p-8 border border-[#27272A] space-y-4 hover:border-[#1E3AFF] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest font-bold">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>01. The Problem</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">Gap &amp; Inefficiency Addressed</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.challenge}</p>
        </div>

        {/* The Solution */}
        <div className="glass-panel p-8 border border-[#27272A] space-y-4 hover:border-[#39FF6A] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest font-bold">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>02. The Solution</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">Feature-Level Architecture</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.solution}</p>
        </div>

        {/* Visual Flow Sequence (if present) */}
        {project.flowSteps && project.flowSteps.length > 0 && (
          <div className="space-y-6">
            <h4 className="font-display font-black text-xl text-white uppercase flex items-center gap-2">
              <AsteriskIcon size={16} color="#39FF6A" />
              <span>Visual System Flow Sequence</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {project.flowSteps.map((fs) => (
                <div key={fs.step} className="glass-panel p-5 border border-[#27272A] space-y-2">
                  <span className="font-display font-black text-2xl text-[#1E3AFF]">{fs.step}</span>
                  <h5 className="font-display font-bold text-sm text-white uppercase">{fs.title}</h5>
                  <p className="font-mono text-[11px] text-zinc-400 leading-snug">{fs.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Qualitative Outcome */}
        <div className="glass-panel p-8 border border-[#27272A] space-y-4 hover:border-[#1E3AFF] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest font-bold">
            <AsteriskIcon size={14} color="#39FF6A" />
            <span>03. Product Outcome</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">Qualitative Result</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.result}</p>
        </div>
      </div>

      {/* 4. PRODUCT SCREENSHOT GALLERY (Minimum 3 Screenshots + Side-by-Side Responsive View) */}
      <div className="space-y-8 pt-6 border-t border-[#27272A]">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-black text-2xl text-white uppercase tracking-wider">
            Product Visuals &amp; Responsive Layouts
          </h3>
          <span className="font-mono text-xs text-[#39FF6A] font-bold">
            {project.screenshots.length} SCREENSHOTS
          </span>
        </div>

        {/* Desktop + Mobile Side-by-Side Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Desktop view */}
          {desktopScreenshot && (
            <div className="md:col-span-8 glass-panel p-3 border border-[#27272A] space-y-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0A0A0A] text-[10px] font-mono text-zinc-400">
                <span className="text-[#1E3AFF] font-bold">DESKTOP INTERFACE</span>
              </div>
              <img
                src={desktopScreenshot.url}
                alt={desktopScreenshot.caption}
                className="w-full h-auto object-cover rounded border border-[#27272A]"
              />
              <p className="font-mono text-xs text-zinc-400 px-2 pb-1">{desktopScreenshot.caption}</p>
            </div>
          )}

          {/* Mobile view side-by-side */}
          {mobileScreenshot && (
            <div className="md:col-span-4 glass-panel p-3 border border-[#27272A] space-y-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0A0A0A] text-[10px] font-mono text-zinc-400">
                <span className="text-[#39FF6A] font-bold">MOBILE VIEW</span>
              </div>
              <img
                src={mobileScreenshot.url}
                alt={mobileScreenshot.caption}
                className="w-full h-auto max-h-[440px] object-cover rounded border border-[#27272A] mx-auto"
              />
              <p className="font-mono text-xs text-zinc-400 px-2 pb-1">{mobileScreenshot.caption}</p>
            </div>
          )}
        </div>

        {/* Flow screenshot (3rd screenshot) */}
        {project.screenshots[2] && (
          <div className="glass-panel p-3 border border-[#27272A] space-y-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0A0A0A] text-[10px] font-mono text-zinc-400">
              <span className="text-[#1E3AFF] font-bold">SYSTEM WORKFLOW VIEW</span>
            </div>
            <img
              src={project.screenshots[2].url}
              alt={project.screenshots[2].caption}
              className="w-full h-auto max-h-[460px] object-cover rounded border border-[#27272A]"
            />
            <p className="font-mono text-xs text-zinc-400 px-2 pb-1">{project.screenshots[2].caption}</p>
          </div>
        )}
      </div>

      {/* 5. TECH STACK USED */}
      <div className="space-y-6 pt-6 border-t border-[#27272A]">
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
          Tech Stack Employed
        </h3>
        <div className="flex flex-wrap gap-3">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 glass-panel border border-[#27272A] text-[#39FF6A] font-mono text-xs font-bold uppercase tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
