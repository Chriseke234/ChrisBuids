"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { AsteriskIcon } from "../ui/AsteriskIcon";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const primaryScreenshot =
    project.screenshots[0]?.url ||
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80";

  return (
    <article className="glass-panel glass-panel-hover group relative flex flex-col justify-between p-6 sm:p-7 active:scale-[0.99]">
      <div>
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-mono font-medium text-zinc-200 tracking-wide px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08]">
              {project.category}
            </span>
            {project.statusTag && (
              <span className="text-[11px] font-mono font-medium text-[#39FF6A] tracking-wide px-2 py-0.5 rounded-md bg-[#39FF6A]/10 border border-[#39FF6A]/20">
                {project.statusTag}
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {project.year}
          </span>
        </div>

        {/* Screenshot Frame with eased bottom fade */}
        <div className="relative w-full h-48 sm:h-52 mb-5 rounded-lg border border-white/[0.08] overflow-hidden bg-[#0A0A0A]">
          <img
            src={primaryScreenshot}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 eased-fade-bottom pointer-events-none" />
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-[11px] font-mono text-zinc-200 bg-[#0A0A0A]/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/[0.08]">
            <AsteriskIcon size={10} color="#39FF6A" />
            <span>{project.role}</span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em] mb-1 group-hover:text-[#39FF6A] transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-xs font-mono text-zinc-400 mb-3">
          {project.subtitle}
        </p>

        {/* Readable Description */}
        <p className="text-sm font-sans text-zinc-400 leading-relaxed mb-6 line-clamp-3 max-w-[65ch]">
          {project.description}
        </p>
      </div>

      {/* Footer Tags & CTA Link */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.07]"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center justify-between w-full pt-4 border-t border-white/[0.08] text-sm font-sans font-medium text-zinc-200 group-hover:text-[#39FF6A] transition-colors duration-200"
        >
          <span>View Case Study →</span>
          <AsteriskIcon
            size={14}
            color="currentColor"
            className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45"
          />
        </Link>
      </div>
    </article>
  );
};
