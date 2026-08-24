"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/data/projects";
import { AsteriskIcon } from "../ui/AsteriskIcon";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative bg-[#0A0A0A] border border-[#27272A] hover:border-[#1E3AFF] transition-all duration-300 flex flex-col justify-between p-6 sm:p-8">
      {/* Top Bar */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold text-[#1E3AFF] tracking-widest uppercase">
            {project.category}
          </span>
          <span className="text-xs font-mono text-zinc-500">{project.year}</span>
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
          <span>View Case Study</span>
          <AsteriskIcon size={16} color="currentColor" className="group-hover:rotate-45 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
