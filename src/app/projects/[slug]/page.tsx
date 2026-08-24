import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { StatCounter } from "@/components/ui/StatCounter";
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Back Button */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-[#39FF6A] transition-colors"
        >
          ← Back to Projects
        </Link>
      </div>

      {/* Hero Header */}
      <div className="space-y-6 border-b border-[#27272A] pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-mono font-bold text-[#1E3AFF] uppercase tracking-widest px-3 py-1 bg-[#1E3AFF]/10 border border-[#1E3AFF]/30">
            {project.category}
          </span>
          <span className="text-xs font-mono text-zinc-500 font-bold">YEAR: {project.year}</span>
        </div>

        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          {project.title}
        </h1>
        <p className="font-display text-xl sm:text-2xl text-[#39FF6A] uppercase font-bold">
          {project.subtitle}
        </p>

        <p className="font-mono text-base text-zinc-300 leading-relaxed max-w-3xl">
          {project.description}
        </p>

        {/* Live Site CTA if present */}
        {project.liveUrl && (
          <div className="pt-4">
            <MagneticButton href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="whatsapp">
              <span className="flex items-center gap-2">
                Visit Live Platform
                <AsteriskIcon size={14} color="#0A0A0A" />
              </span>
            </MagneticButton>
          </div>
        )}
      </div>

      {/* Impact Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-8 border border-[#27272A] bg-[#0A0A0A]">
        {project.stats.map((st) => (
          <StatCounter key={st.label} value={st.value} label={st.label} />
        ))}
      </div>

      {/* Breakdown: Challenge / Solution / Result */}
      <div className="space-y-12">
        {/* Challenge */}
        <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#1E3AFF] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>01. The Challenge</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">The Problem Context</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.challenge}</p>
        </div>

        {/* Solution */}
        <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#39FF6A] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>02. The Architecture &amp; Solution</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">How We Built It</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.solution}</p>
        </div>

        {/* Result */}
        <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#1E3AFF] transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>03. The Measurable Result</span>
          </div>
          <h3 className="font-display font-black text-2xl text-white uppercase">Business Outcome</h3>
          <p className="font-mono text-sm text-zinc-300 leading-relaxed">{project.result}</p>
        </div>
      </div>

      {/* Tech Stack Used */}
      <div className="space-y-6 pt-6 border-t border-[#27272A]">
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
          Tech Stack Employed
        </h3>
        <div className="flex flex-wrap gap-3">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-[#0A0A0A] border border-[#27272A] text-[#39FF6A] font-mono text-xs font-bold uppercase tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
