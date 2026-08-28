"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { AsteriskIcon } from "../ui/AsteriskIcon";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const primaryScreenshot = project.screenshots[0]?.url || "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80";

  return (
    <div className="glass-panel glass-panel-hover group relative flex flex-col justify-between p-6 sm:p-8 border border-[#27272A] hover:border-[#1E3AFF]">
      <div>
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#1E3AFF] tracking-widest uppercase px-2.5 py-1 bg-[#1E3AFF]/10 border border-[#1E3AFF]/30">
              {project.category}
            </span>
            {project.statusTag && (
              <span className="text-[10px] font-mono font-bold text-[#39FF6A] uppercase tracking-wider px-2 py-0.5 bg-[#39FF6A]/10 border border-[#39FF6A]/30">
                {project.statusTag}
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-zinc-500">{project.year}</span>
        </div>

        {/* Screenshot Frame */}
        <div className="relative w-full h-48 sm:h-56 mb-6 rounded border border-[#27272A] overflow-hidden group-hover:border-[#39FF6A] transition-colors bg-[#0A0A0A]">
          <img
            src={primaryScreenshot}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[10px] font-mono text-[#39FF6A] bg-[#0A0A0A]/90 px-2.5 py-1 border border-[#27272A]">
            <AsteriskIcon size={10} color="#39FF6A" />
            <span>{project.role}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2 group-hover:text-[#39FF6A] transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-mono text-zinc-400 mb-4 uppercase tracking-wider font-semibold">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-sm font-mono text-zinc-300 leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Footer Tags & CTA Link */}
      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2.5 py-1 bg-[#1E3AFF]/10 text-[#39FF6A] border border-[#1E3AFF]/30 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center justify-between w-full pt-4 border-t border-[#27272A] text-xs font-display font-bold uppercase tracking-wider text-white group-hover:text-[#39FF6A] transition-colors"
        >
          <span>View Case Study →</span>
          <AsteriskIcon size={16} color="currentColor" className="group-hover:rotate-45 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
